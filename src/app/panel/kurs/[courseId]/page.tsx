import { createClient } from '@/utils/supabase/server'
import Link from 'next/link'
import { ArrowLeftIcon, PlayIcon, LockClosedIcon } from '@heroicons/react/24/outline'
import { redirect } from 'next/navigation'

export default async function UserCourseOverviewPage({ params }: { params: Promise<{ courseId: string }> }) {
    const resolvedParams = await params;
    const courseId = resolvedParams.courseId;
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect(`/logowanie?returnTo=/panel/kurs/${courseId}`)
    }

    // Verify access
    const { data: hasAccess } = await supabase
        .from('user_courses')
        .select('*')
        .eq('user_id', user.id)
        .eq('course_id', courseId)
        .single()

    if (!hasAccess) {
        return (
            <div className="p-8 max-w-4xl mx-auto flex flex-col items-center">
                <LockClosedIcon className="w-16 h-16 text-red-500 mb-4" />
                <h1 className="text-2xl font-bold mb-2">Brak Dostępu</h1>
                <p className="text-gray-600 mb-6">Nie masz wykupionego dostępu do tego kursu.</p>
                <Link href="/kursy-online" className="bg-lwro-600 text-white px-4 py-2 rounded-md hover:bg-lwro-700 transition">
                    Kup dostęp
                </Link>
            </div>
        )
    }

    // Fetch course info and lessons
    const { data: course } = await supabase.from('courses').select('*').eq('id', courseId).single()
    const { data: lessons } = await supabase.from('lessons').select('*').eq('course_id', courseId).order('order', { ascending: true })

    return (
        <div className="p-8 max-w-5xl mx-auto">
            <Link href="/panel" className="inline-flex items-center text-gray-500 hover:text-gray-800 mb-6">
                <ArrowLeftIcon className="w-5 h-5 mr-2" /> Wróć do mojej listy
            </Link>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">{course?.title}</h1>
                <p className="text-gray-600 text-lg">{course?.description}</p>
            </div>

            <h2 className="text-2xl font-semibold mb-6">Lista Lekcji</h2>

            {(!lessons || lessons.length === 0) ? (
                <div className="bg-white p-6 rounded-xl border border-gray-100">
                    <p className="text-gray-500">Ten kurs nie posiada jeszcze lekcji wideo.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {lessons.map((lesson, index) => (
                        <Link
                            key={lesson.id}
                            href={`/panel/kurs/${courseId}/lekcja/${lesson.id}`}
                            className="block bg-white rounded-xl shadow-sm border border-gray-100 hover:border-lwro-300 hover:shadow-md transition p-4 flex items-center group"
                        >
                            <div className="bg-lwro-100 text-lwro-700 w-12 h-12 rounded-full flex items-center justify-center font-bold mr-6 group-hover:bg-lwro-600 group-hover:text-white transition-colors flex-shrink-0">
                                {index + 1}
                            </div>
                            <div className="flex-1">
                                <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-lwro-600 transition-colors">{lesson.title}</h3>
                                {lesson.description && <p className="text-sm text-gray-500 line-clamp-1">{lesson.description}</p>}
                            </div>
                            <div className="text-lwro-600 opacity-50 group-hover:opacity-100 transition-opacity ml-4">
                                <PlayIcon className="w-8 h-8" />
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    )
}
