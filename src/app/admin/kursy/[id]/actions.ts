'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function addLesson(formData: FormData) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    // Admin check
    const { data: profile } = await supabase.from('users').select('role').eq('id', user?.id).single()
    if (profile?.role !== 'admin') {
        return { error: 'Unauthorized' }
    }

    const courseId = formData.get('course_id') as string
    const title = formData.get('title') as string
    const description = formData.get('description') as string
    const videoId = formData.get('video_id') as string // Cloudflare Stream ID
    const order = formData.get('order') ? parseInt(formData.get('order') as string) : 0

    const { error } = await supabase
        .from('lessons')
        .insert([{ course_id: courseId, title, description, video_id: videoId, order }])

    if (error) {
        return { error: error.message }
    }

    revalidatePath(`/admin/kursy/${courseId}`)
    return { success: true }
}

export async function deleteLesson(id: string, courseId: string) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    // Admin check
    const { data: profile } = await supabase.from('users').select('role').eq('id', user?.id).single()
    if (profile?.role !== 'admin') {
        return { error: 'Unauthorized' }
    }

    const { error } = await supabase.from('lessons').delete().eq('id', id)

    if (error) {
        return { error: error.message }
    }

    revalidatePath(`/admin/kursy/${courseId}`)
    return { success: true }
}
