import { NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'

export async function POST() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    // Admin check
    const { data: profile } = await supabase.from('users').select('role').eq('id', user?.id).single()
    if (profile?.role !== 'admin') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    try {
        const response = await fetch(
            `https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/stream/direct_upload`,
            {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${process.env.CLOUDFLARE_API_TOKEN}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    maxDurationSeconds: 3600,
                    // Allowing any origin for simple direct upload from browser
                    allowedOrigins: [process.env.NEXT_PUBLIC_APP_URL || 'localhost:3001'],
                }),
            }
        )

        const data = await response.json()

        if (!data.success) {
            console.error('Cloudflare Error:', data.errors)
            return NextResponse.json({ error: 'Failed to get upload URL' }, { status: 500 })
        }

        return NextResponse.json({
            uploadURL: data.result.uploadURL,
            uid: data.result.uid,
        })
    } catch (error) {
        console.error('Upload URL Error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
