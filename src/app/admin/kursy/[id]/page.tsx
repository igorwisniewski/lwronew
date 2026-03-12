import { createClient } from '@/utils/supabase/server'
import { deleteLesson } from './actions'
import Link from 'next/link'
import { TrashIcon, ArrowLeftIcon } from '@heroicons/react/24/outline'
import AddLessonForm from '@/comps/admin/AddLessonForm'
import ThumbnailUpload from '@/comps/admin/ThumbnailUpload'

export default async function AdminCourseDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = await params;
    const courseId = resolvedParams.id;
    const supabase = await createClient()

    const { data: course } = await supabase.from('courses').select('*').eq('id', courseId).single()
    const { data: lessons } = await supabase.from('lessons').select('*').eq('course_id', courseId).order('order', { ascending: true })

    if (!course) {
        return <div>Nie znaleziono kursu.</div>
    }

    return (
        <div>
            <div className="flex items-center mb-8">
                <Link href="/admin/kursy" className="text-gray-500 hover:text-gray-800 mr-4">
                    <ArrowLeftIcon className="w-6 h-6" />
                </Link>
                <h1 className="text-3xl font-bold">Lekcje w kursie: {course.title}</h1>
            </div>

            {/* Add Lesson Form (Client Component) */}
            <AddLessonForm courseId={course.id} />

            {/* Lessons List */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kolejność</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Lekcja</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cloudflare Stream</th>
                            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Akcje</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {lessons?.map((lesson) => (
                            <tr key={lesson.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {lesson.order}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">{lesson.title}</div>
                                    <div className="text-sm text-gray-500 truncate max-w-xs">{lesson.description}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex flex-col space-y-2">
                                        <div className="text-xs font-mono bg-gray-50 p-1 rounded border overflow-hidden truncate w-32" title={lesson.video_id}>
                                            ID: {lesson.video_id}
                                        </div>
                                        <ThumbnailUpload 
                                            targetId={lesson.id} 
                                            type="lesson"
                                            currentThumbnailUrl={lesson.thumbnail_url} 
                                        />
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <form action={async () => {
                                        'use server'
                                        await deleteLesson(lesson.id, course.id)
                                    }}>
                                        <button type="submit" className="text-red-600 hover:text-red-900 flex justify-end items-center w-full">
                                            <TrashIcon className="w-4 h-4 mr-1" /> Usuń
                                        </button>
                                    </form>
                                </td>
                            </tr>
                        ))}
                        {(!lessons || lessons.length === 0) && (
                            <tr>
                                <td colSpan={4} className="px-6 py-4 text-center text-sm text-gray-500">
                                    Brak lekcji. Wgraj wideo powyżej, aby dodać pierwszą lekcję.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
