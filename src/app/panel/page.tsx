'use client'

import { createClient } from '@/utils/supabase/client'
import Link from 'next/link'
import { PlayCircleIcon } from '@heroicons/react/24/solid'
import { useEffect, useRef, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import gsap from 'gsap'

interface UserCourse {
    course_id: string;
    courses: {
        id: string;
        title: string;
        description: string;
        thumbnail_url: string | null;
    } | null;
}

export default function PanelPage() {
    return (
        <Suspense fallback={<div>Ładowanie panelu...</div>}>
            <PanelContent />
        </Suspense>
    )
}

function PanelContent() {
    const searchParams = useSearchParams()
    const sessionId = searchParams.get('session_id')
    const [userCourses, setUserCourses] = useState<UserCourse[] | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchData = async () => {
            const supabase = createClient()
            const { data: { user } } = await supabase.auth.getUser()

            if (user) {
                // FALLBACK: Jeśli wracamy ze Stripe, najpierw potwierdzamy płatność
                if (sessionId) {
                    await fetch('/api/confirm-payment', {
                        method: 'POST',
                        body: JSON.stringify({ sessionId }),
                        headers: { 'Content-Type': 'application/json' }
                    })
                }

                const { data } = await supabase
                    .from('user_courses')
                    .select(`
                        course_id,
                        courses (
                            id,
                            title,
                            description,
                            thumbnail_url
                        )
                    `)
                    .eq('user_id', user.id)
                
                setUserCourses(data as unknown as UserCourse[])
            }
            setLoading(false)
        }
        fetchData()
    }, [sessionId])

    if (loading) {
        return (
            <div className="flex justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-lwro-600"></div>
            </div>
        )
    }

    return <UserCoursesList userCourses={userCourses} />
}

function UserCoursesList({ userCourses }: { userCourses: UserCourse[] | null }) {
    const cardsRef = useRef<(HTMLDivElement | null)[]>([])

    useEffect(() => {
        if (userCourses && userCourses.length > 0) {
            gsap.fromTo(cardsRef.current,
                { autoAlpha: 0, y: 30, scale: 0.95 },
                { autoAlpha: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' }
            )
        }
    }, [userCourses])

    return (
        <div className="p-8 max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold mb-8 text-gray-900">Moje Kursy</h1>

            {(!userCourses || userCourses.length === 0) ? (
                <div className="bg-white p-12 rounded-xl text-center shadow-sm border border-gray-100">
                    <h3 className="text-xl font-medium text-gray-700 mb-4">Nie posiadasz jeszcze żadnych kursów.</h3>
                    <Link href="/kursy-online" className="inline-block bg-lwro-600 text-white px-6 py-3 rounded-md hover:bg-lwro-700 transition">
                        Zobacz ofertę kursów
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {userCourses.map((uc, i) => {
                        const course = uc.courses
                        if (!course) return null
                        return (
                            <div
                                key={course.id}
                                ref={el => { cardsRef.current[i] = el }}
                                className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col hover:shadow-lg transition-shadow border border-gray-100 opacity-0"
                            >
                                <div
                                    className="h-48 bg-gray-200 bg-cover bg-center flex items-center justify-center relative"
                                    style={{ backgroundImage: course.thumbnail_url ? `url(${course.thumbnail_url})` : 'none' }}
                                >
                                    {!course.thumbnail_url && (
                                        <span className="text-gray-400 font-medium">Brak miniaturki</span>
                                    )}
                                    <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                                        <PlayCircleIcon className="w-16 h-16 text-white opacity-80" />
                                    </div>
                                </div>
                                <div className="p-6 flex-1 flex flex-col">
                                    <h3 className="text-lg font-bold text-gray-900 mb-2">{course.title}</h3>
                                    <p className="text-sm text-gray-600 mb-4 flex-1 line-clamp-3">{course.description}</p>
                                    <Link
                                        href={`/panel/kurs/${course.id}`}
                                        className="block w-full text-center bg-lwro-600 text-white px-4 py-2 rounded-md hover:bg-lwro-700 transition font-medium"
                                    >
                                        Obejrzyj Kurs
                                    </Link>
                                </div>
                            </div>
                        )
                    })}
                </div>
            )}
        </div>
    )
}
