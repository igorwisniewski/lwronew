'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function addCourse(formData: FormData) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    
    // Admin check
    const { data: profile } = await supabase.from('users').select('role').eq('id', user?.id).single()
    if (profile?.role !== 'admin') {
        return { error: 'Unauthorized' }
    }

    const title = formData.get('title') as string
    const description = formData.get('description') as string
    const price = formData.get('price') ? parseInt(formData.get('price') as string) : 0
    const thumbnailFile = formData.get('thumbnail') as File
    
    let thumbnailUrl = ''

    if (thumbnailFile && thumbnailFile.size > 0) {
        const fileExt = thumbnailFile.name.split('.').pop()
        const fileName = `course-new-${Math.random()}.${fileExt}`
        const filePath = `${fileName}`

        const { error: uploadError } = await supabase.storage
            .from('thumbnails')
            .upload(filePath, thumbnailFile)

        if (!uploadError) {
            const { data: { publicUrl } } = supabase.storage
                .from('thumbnails')
                .getPublicUrl(filePath)
            thumbnailUrl = publicUrl
        }
    }

    const { error } = await supabase
        .from('courses')
        .insert([{ title, description, price, thumbnail_url: thumbnailUrl }])

    if (error) {
        return { error: error.message }
    }

    revalidatePath('/admin/kursy')
    return { success: true }
}

export async function deleteCourse(id: string) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    // Admin check
    const { data: profile } = await supabase.from('users').select('role').eq('id', user?.id).single()
    if (profile?.role !== 'admin') {
        return { error: 'Unauthorized' }
    }

    const { error } = await supabase.from('courses').delete().eq('id', id)

    if (error) {
        return { error: error.message }
    }

    revalidatePath('/admin/kursy')
    return { success: true }
}
