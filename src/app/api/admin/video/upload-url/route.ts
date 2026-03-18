import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'

// OPTIONS - wymagane dla TUS preflight CORS
export async function OPTIONS() {
    return new NextResponse(null, {
        status: 204,
        headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'POST, GET, HEAD, PATCH, OPTIONS',
            'Access-Control-Allow-Headers': 'Authorization, Content-Type, Tus-Resumable, Upload-Length, Upload-Metadata, Upload-Offset, X-Requested-With',
            'Access-Control-Expose-Headers': 'Location, Upload-Offset, Tus-Resumable, Upload-Length',
            'Access-Control-Max-Age': '86400',
        },
    })
}

export async function POST(req: NextRequest) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    // Admin check
    const { data: profile } = await supabase.from('users').select('role').eq('id', user?.id).single()
    if (profile?.role !== 'admin') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    try {
        // Pobierz TUS nagłówki z requestu klienta
        const uploadLength = req.headers.get('Upload-Length')
        const uploadMetadata = req.headers.get('Upload-Metadata') || ''
        const tusResumable = req.headers.get('Tus-Resumable') || '1.0.0'

        if (!uploadLength) {
            return NextResponse.json({ error: 'Brak Upload-Length header' }, { status: 400 })
        }

        // Forward do Cloudflare Stream z tokenem (token NIE jest widoczny dla klienta)
        const cfResponse = await fetch(
            `https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/stream?direct_user=true`,
            {
                method: 'POST',
                headers: {
                    'Authorization': `bearer ${process.env.CLOUDFLARE_API_TOKEN}`,
                    'Tus-Resumable': tusResumable,
                    'Upload-Length': uploadLength,
                    'Upload-Metadata': uploadMetadata,
                },
            }
        )

        if (!cfResponse.ok) {
            const errorText = await cfResponse.text()
            console.error('Cloudflare TUS Error:', cfResponse.status, errorText)
            return NextResponse.json({ error: `Cloudflare error: ${cfResponse.status}` }, { status: 500 })
        }

        // Cloudflare zwraca Location header z TUS upload URL
        const location = cfResponse.headers.get('Location')
        const streamMediaId = cfResponse.headers.get('stream-media-id')

        console.log('Cloudflare TUS Location:', location, 'Media ID:', streamMediaId)

        if (!location) {
            return NextResponse.json({ error: 'Brak Location header od Cloudflare' }, { status: 500 })
        }

        // Zwróć Location header zgodnie z protokołem TUS (tus-js-client tego oczekuje)
        return new NextResponse(null, {
            status: 201,
            headers: {
                'Location': location,
                'Tus-Resumable': '1.0.0',
                'stream-media-id': streamMediaId || '',
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Expose-Headers': 'Location, stream-media-id, Tus-Resumable',
            },
        })
    } catch (error) {
        console.error('Upload Proxy Error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
