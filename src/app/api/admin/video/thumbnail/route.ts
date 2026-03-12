import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'

export async function POST(request: NextRequest) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    // Admin check
    const { data: profile } = await supabase.from('users').select('role').eq('id', user?.id).single()
    if (profile?.role !== 'admin') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    try {
        const formData = await request.formData()
        const targetId = formData.get('targetId') as string
        const type = formData.get('type') as 'lesson' | 'course'
        const file = formData.get('file') as File

        if (!targetId || !file || !type) {
            return NextResponse.json({ error: 'Missing targetId, type or file' }, { status: 400 })
        }

        const supabase = await createClient()

        // 1. Upload to Supabase Storage
        const fileExt = file.name.split('.').pop()
        const fileName = `${type}-${targetId}-${Math.random()}.${fileExt}`
        const filePath = `${fileName}`

        const { error: uploadError } = await supabase.storage
            .from('thumbnails')
            .upload(filePath, file)

        if (uploadError) {
            console.error('Supabase Storage Error:', uploadError)
            return NextResponse.json({ error: 'Failed to upload to storage' }, { status: 500 })
        }

        // 2. Get Public URL
        const { data: { publicUrl } } = supabase.storage
            .from('thumbnails')
            .getPublicUrl(filePath)

        // 3. Update correct table
        const table = type === 'course' ? 'courses' : 'lessons'
        const { error: updateError } = await supabase
            .from(table)
            .update({ thumbnail_url: publicUrl })
            .eq('id', targetId)

        if (updateError) {
            console.error('Database Update Error:', updateError)
            return NextResponse.json({ error: 'Failed to update database' }, { status: 500 })
        }

        return NextResponse.json({ success: true, url: publicUrl })
    } catch (error) {
        console.error('Thumbnail Upload Error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
