import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createClient } from '@/utils/supabase/server'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: '2026-02-25.clover',
})

export async function POST(request: Request) {
    try {
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const { courseId } = await request.json()

        // Fetch course details
        const { data: course } = await supabase.from('courses').select('*').eq('id', courseId).single()

        if (!course) {
            return NextResponse.json({ error: 'Course not found' }, { status: 404 })
        }

        // Check if user already owns it
        const { data: hasAccess } = await supabase
            .from('user_courses')
            .select('*')
            .eq('user_id', user.id)
            .eq('course_id', courseId)
            .single()

        if (hasAccess) {
            return NextResponse.json({ error: 'User already owns this course' }, { status: 400 })
        }

        const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || request.headers.get('origin') || 'http://localhost:3000'

        // Create Stripe checkout session
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card', 'blik'],
            line_items: [
                {
                    price_data: {
                        currency: 'pln',
                        product_data: {
                            name: course.title,
                            description: course.description,
                            images: course.thumbnail_url ? [course.thumbnail_url] : [],
                        },
                        unit_amount: course.price, // Cena w groszach
                    },
                    quantity: 1,
                },
            ],
            mode: 'payment',
            success_url: `${baseUrl}/panel?success=true&session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${baseUrl}/kursy-online/${courseId}?canceled=true`,
            metadata: {
                courseId: course.id,
                userId: user.id,
            },
            customer_email: user.email,
        })

        return NextResponse.json({ url: session.url })
    } catch (err: unknown) {
        console.error('Stripe checkout error:', err)
        const message = err instanceof Error ? err.message : 'Unknown error'
        return NextResponse.json({ error: message }, { status: 500 })
    }
}
