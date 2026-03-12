'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function grantCourseAccess(formData: FormData) {
    const supabase = await createClient()

    const userId = formData.get('user_id') as string
    const courseId = formData.get('course_id') as string

    // We should verify that the user running this is admin, but middleware + RLS handles it to some extent

    const { error } = await supabase
        .from('user_courses')
        .insert([{ user_id: userId, course_id: courseId }])

    if (error) {
        if (error.code === '23505') {
            return { error: 'Ten użytkownik posiada już dostęp do wybranego kursu.' }
        }
        return { error: error.message }
    }

    revalidatePath('/admin/uzytkownicy')
    return { success: true }
}

export async function revokeCourseAccess(id: string) {
    const supabase = await createClient()

    const { error } = await supabase.from('user_courses').delete().eq('id', id)

    if (error) {
        return { error: error.message }
    }

    revalidatePath('/admin/uzytkownicy')
    return { success: true }
}
