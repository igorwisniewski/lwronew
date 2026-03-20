import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createAdminClient } from '@/utils/supabase/admin'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: '2026-02-25.clover',
})

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!

export async function POST(req: Request) {
    console.log('--- Stripe Webhook received ---')
    const body = await req.text()
    const signature = req.headers.get('stripe-signature') as string

    let event: Stripe.Event

    try {
        event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
        console.log(`Event type: ${event.type}`)
    } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Unknown error'
        console.error(`Webhook Error: ${message}`)
        return NextResponse.json({ error: `Webhook Error: ${message}` }, { status: 400 })
    }

    // Obsługa udanej płatności Checkout
    if (event.type === 'checkout.session.completed') {
        const session = event.data.object as Stripe.Checkout.Session
        const courseId = session.metadata?.courseId
        const userId = session.metadata?.userId
        const email = session.customer_email || session.metadata?.userEmail

        if (courseId && userId && email) {
            const supabase = createAdminClient()

            // 1. Dodajemy dostęp użytkownikowi do kursu
            console.log(`Assigning course ${courseId} to user ${userId}...`)
            const { error: dbError } = await supabase
                .from('user_courses')
                .insert([{ user_id: userId, course_id: courseId }])

            if (dbError) {
                if (dbError.code === '23505') {
                    console.log('User already has access to this course.')
                } else {
                    console.error('Error assigning course to user:', dbError)
                }
            } else {
                console.log('Successfully assigned course in database.')
            }

            // 2. Pobieramy dane kursu do maila
            const { data: course } = await supabase
                .from('courses')
                .select('title')
                .eq('id', courseId)
                .single()

            // 3. Wysyłamy e-mail potwierdzający
            if (course) {
                const { sendPurchaseEmail } = await import('@/utils/resend')
                await sendPurchaseEmail({
                    email,
                    courseTitle: course.title,
                })
                console.log(`Success: Access granted and email sent to ${email} for course ${course.title}`)
            }
        }
    }

    return NextResponse.json({ received: true })
}
