import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createAdminClient } from '@/utils/supabase/admin'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: '2026-02-25.clover',
})

export async function POST(req: Request) {
    try {
        const { sessionId } = await req.json()
        if (!sessionId) return NextResponse.json({ error: 'Missing session ID' }, { status: 400 })

        // 1. Weryfikujemy sesję w Stripe
        const session = await stripe.checkout.sessions.retrieve(sessionId)
        
        if (session.payment_status === 'paid') {
            const courseId = session.metadata?.courseId
            const userId = session.metadata?.userId
            
            if (courseId && userId) {
                const supabase = createAdminClient()
                
                // 2. Dodajemy dostęp (jeśli jeszcze go nie ma)
                const { error: dbError } = await supabase
                    .from('user_courses')
                    .insert([{ user_id: userId, course_id: courseId }])

                if (dbError && dbError.code !== '23505') {
                    return NextResponse.json({ error: 'Database error' }, { status: 500 })
                }
                
                return NextResponse.json({ success: true, message: 'Access granted via fallback' })
            }
        }

        return NextResponse.json({ error: 'Payment not confirmed' }, { status: 400 })
    } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Unknown error'
        return NextResponse.json({ error: message }, { status: 500 })
    }
}
