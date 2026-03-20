import { createClient } from '@/utils/supabase/server'
import Link from 'next/link'
import { ArrowLeftIcon, LockClosedIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline'
import { redirect } from 'next/navigation'

export default async function LessonVideoPlayerPage({ params }: { params: Promise<{ courseId: string, lessonId: string }> }) {
    const resolvedParams = await params;
    const { courseId, lessonId } = resolvedParams;
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect(`/logowanie?returnTo=/panel/kurs/${courseId}/lekcja/${lessonId}`)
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
            <div className="p-8 max-w-4xl mx-auto flex flex-col items-center mt-20">
                <LockClosedIcon className="w-16 h-16 text-red-500 mb-4" />
                <h1 className="text-2xl font-bold mb-2">Brak Dostępu</h1>
                <p className="text-gray-600">Proszę wykupić dostęp do kursu, aby obejrzeć tę lekcję.</p>
            </div>
        )
    }

    // Fetch lesson details
    const { data: lesson } = await supabase.from('lessons').select('*').eq('id', lessonId).single()
    const { data: course } = await supabase.from('courses').select('title').eq('id', courseId).single()

    if (!lesson) {
        return (
            <div className="p-8 max-w-4xl mx-auto flex flex-col items-center mt-20">
                <ExclamationTriangleIcon className="w-16 h-16 text-yellow-500 mb-4" />
                <h1 className="text-2xl font-bold mb-2">Lekcja nie istnieje</h1>
            </div>
        )
    }

    return (
        <div className="min-h-screen text-gray-900 flex flex-col">
            {/* Top Bar */}
            <div className=" p-4 flex items-center">
                <Link href={`/panel/kurs/${courseId}`} className="flex items-center text-gray-990 hover:text-white transition">
                    <ArrowLeftIcon className="w-5 h-5 mr-3" />
                    <span>Wróć do kursu: <strong className="ml-1">{course?.title}</strong></span>
                </Link>
                <div className="flex-1 text-center font-bold text-lg hidden md:block">
                    {lesson.title}
                </div>
                <div className="w-32"></div> {/* Spacer to keep title centered */}
            </div>

            {/* Video Player Container */}
            <div className="flex-1 flex flex-col md:flex-row max-w-screen-2xl mx-auto w-full">
                {/* Main Player */}
                <div className="flex-1 p-4 md:p-8 flex flex-col">
                    <div className="bg-black aspect-video w-full rounded-xl overflow-hidden shadow-2xl relative border border-gray-800">
                        {/* Cloudflare Stream Video Player Iframe. 
                Using standard videodelivery.net iframe which prevents easy downloading. */}
                        {lesson.video_id ? (
                            <iframe
                                src={`https://iframe.videodelivery.net/${lesson.video_id}?autoplay=false&muted=false&preload=auto${lesson.thumbnail_url ? `&poster=${encodeURIComponent(lesson.thumbnail_url)}` : ''}`}
                                className="w-full h-full border-none absolute top-0 left-0"
                                allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
                                allowFullScreen={true}
                                title={lesson.title}
                            ></iframe>
                        ) : (
                            <div className="flex items-center justify-center h-full text-gray-500 text-sm">
                                Brak przypisanego wideo w tej lekcji.
                            </div>
                        )}
                    </div>

                    <div className="mt-8">
                        <h1 className="text-3xl font-bold mb-4">{lesson.title}</h1>
                        <div className="text-gray-900  p-6 rounded-xl prose prose-invert max-w-none">
                            <p>{lesson.description || 'Brak opisu dla tej lekcji.'}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
