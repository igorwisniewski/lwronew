'use client'

import { useEffect, useState, use } from 'react'
import { createClient } from '@/utils/supabase/client'
import NavDefault from "@/comps/nav";
import Footer from "@/comps/footer";
import Link from 'next/link';
import { LockClosedIcon, CheckCircleIcon, PlayCircleIcon } from '@heroicons/react/24/solid';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import gsap from 'gsap';
import { useRef } from 'react';
import { User } from '@supabase/supabase-js';

interface Course {
    id: string;
    title: string;
    description: string;
    price: number;
    thumbnail_url?: string;
}

interface Lesson {
    id: string;
    title: string;
    description?: string;
    video_id: string;
    order: number;
}

export default function CourseDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = use(params);
    const courseId = resolvedParams.id;
    const [course, setCourse] = useState<Course | null>(null)
    const [lessons, setLessons] = useState<Lesson[]>([])
    const [loading, setLoading] = useState(true)
    const [user, setUser] = useState<User | null>(null)
    const [hasAccess, setHasAccess] = useState(false)
    const [checkoutLoading, setCheckoutLoading] = useState(false)
    
    const headerRef = useRef(null)
    const contentRef = useRef(null)
    const sidebarRef = useRef(null)

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true)
            const supabase = createClient()

            try {
                // 1. Fetch Course Data (Public)
                const { data: courseData, error: courseError } = await supabase
                    .from('courses')
                    .select('*')
                    .eq('id', courseId)
                    .single()
                
                if (courseError) console.error('Course fetch error:', courseError)
                if (courseData) setCourse(courseData)

                // 2. Fetch Lessons Data (Publicly listed curriculum)
                const { data: lessonsData, error: lessonsError } = await supabase
                    .from('lessons')
                    .select('id, title, order') // Only fetch safe curriculum info
                    .eq('course_id', courseId)
                    .order('order', { ascending: true })
                
                if (lessonsError) console.error('Lessons fetch error:', lessonsError)
                if (lessonsData) setLessons(lessonsData as Lesson[])

                // 3. Check User and Access
                const { data: { user: currentUser } } = await supabase.auth.getUser()
                if (currentUser) {
                    setUser(currentUser)

                    const { data: access } = await supabase
                        .from('user_courses')
                        .select('*')
                        .eq('user_id', currentUser.id)
                        .eq('course_id', courseId)
                        .single()

                    if (access) setHasAccess(true)
                }
            } catch (err) {
                console.error('Data fetching failed:', err)
            } finally {
                setLoading(false)
            }
        }
        fetchData()
    }, [courseId])

    useEffect(() => {
        if (!loading && course) {
            gsap.fromTo(headerRef.current, 
                { autoAlpha: 0, x: -30 }, 
                { autoAlpha: 1, x: 0, duration: 1, ease: 'power3.out' }
            )
            gsap.fromTo(contentRef.current, 
                { autoAlpha: 0, y: 30 }, 
                { autoAlpha: 1, y: 0, duration: 0.8, delay: 0.3, ease: 'power3.out' }
            )
            gsap.fromTo(sidebarRef.current, 
                { autoAlpha: 0, x: 30 }, 
                { autoAlpha: 1, x: 0, duration: 1, delay: 0.2, ease: 'power3.out' }
            )
        }
    }, [loading, course])

    const handleCheckout = async () => {
        if (!user) return
        setCheckoutLoading(true)
        try {
            const res = await fetch('/api/checkout', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ courseId })
            })
            const data = await res.json()
            if (data.url) {
                window.location.href = data.url
            } else {
                alert(data.error || 'Wystąpił błąd podczas płatności')
                setCheckoutLoading(false)
            }
        } catch {
            alert('Wystąpił błąd połączenia')
            setCheckoutLoading(false)
        }
    }

    if (loading) {
        return (
            <main className="min-h-screen flex flex-col">
                <NavDefault />
                <div className="flex-grow flex items-center justify-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-lwro-600"></div>
                </div>
            </main>
        )
    }

    if (!course) {
        return (
            <main className="min-h-screen flex flex-col">
                <NavDefault />
                <div className="flex-grow flex items-center justify-center pt-20">
                    <h1 className="text-2xl font-bold">Nie znaleziono kursu.</h1>
                </div>
            </main>
        )
    }

    return (
        <main className="min-h-screen  flex flex-col">
            <NavDefault />

            <section className="flex-grow pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
                <Link href="/kursy-online" className="inline-flex items-center text-gray-500 hover:text-lwro-600 mb-8 transition-colors">
                    <ArrowLeftIcon className="w-5 h-5 mr-2" /> Wróć do listy kursów
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-10">
                        <div ref={headerRef} className="opacity-0">
                            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">{course.title}</h1>
                            <p className="text-xl text-gray-600 leading-relaxed whitespace-pre-wrap">{course.description}</p>
                        </div>

                        <div ref={contentRef} className="opacity-0">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Program kursu ({lessons.length} lekcji)</h2>
                            <div className="space-y-4">
                                {lessons.map((lesson, index) => (
                                    <div key={lesson.id} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center group">
                                        <div className="xtext-gray-500 w-10 h-10 rounded-full flex items-center justify-center font-bold mr-5">
                                            {index + 1}
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-lg font-semibold text-gray-900">{lesson.title}</h3>
                                        </div>
                                        <div>
                                            {hasAccess ? (
                                                <PlayCircleIcon className="w-8 h-8 text-lwro-600" />
                                            ) : (
                                                <LockClosedIcon className="w-6 h-6 text-gray-400" />
                                            )}
                                        </div>
                                    </div>
                                ))}
                                {lessons.length === 0 && (
                                    <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl text-amber-800 text-sm">
                                        <p className="font-semibold mb-1">Brak lekcji do wyświetlenia</p>
                                        <p>Program kursu jest w trakcie przygotowywania lub lekcje nie są widoczne dla gości. Jeśli jesteś administratorem, sprawdź uprawnienia (RLS) w bazie danych.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Checkout */}
                    <div className="lg:col-span-1" ref={sidebarRef}>
                        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden sticky top-32 opacity-0">
                            <div
                                className="h-48 bg-gray-200 bg-cover bg-center flex items-center justify-center"
                                style={{ backgroundImage: course.thumbnail_url ? `url(${course.thumbnail_url})` : 'none' }}
                            >
                                {!course.thumbnail_url && <PlayCircleIcon className="w-16 h-16 text-gray-400" />}
                            </div>

                            <div className="p-8">
                                <div className="text-3xl font-extrabold text-gray-900 mb-6 text-center">
                                    {course.price > 0 ? `${(course.price / 100).toFixed(2)} zł` : 'Darmowy'}
                                </div>

                                <ul className="space-y-4 mb-8">
                                    <li className="flex items-start">
                                        <CheckCircleIcon className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                                        <span className="text-gray-700">Dostęp do wszystkich materiałów wideo</span>
                                    </li>
                                    <li className="flex items-start">
                                        <CheckCircleIcon className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                                        <span className="text-gray-700">Oglądasz na dowolnym urządzeniu</span>
                                    </li>
                                    <li className="flex items-start">
                                        <CheckCircleIcon className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                                        <span className="text-gray-700">Uczysz się we własnym tempie</span>
                                    </li>
                                </ul>

                                {hasAccess ? (
                                    <Link href={`/panel/kurs/${course.id}`} className="block w-full text-center bg-green-600 text-white font-bold py-4 rounded-xl hover:bg-green-700 transition shadow-md">
                                        Przejdź do kursu
                                    </Link>
                                ) : user ? (
                                    <button
                                        onClick={handleCheckout}
                                        disabled={checkoutLoading || course.price === 0}
                                        className="w-full bg-lwro-600 text-white font-bold py-4 rounded-xl hover:bg-lwro-700 transition shadow-md disabled:opacity-50"
                                    >
                                        {checkoutLoading ? 'Przekierowanie...' : (course.price > 0 ? 'Kup dostęp' : 'Odbierz kurs')}
                                    </button>
                                ) : (
                                    <Link
                                        href={`/logowanie?redirect=/kursy-online/${course.id}`}
                                        className="block w-full text-center bg-gray-900 text-white font-bold py-4 rounded-xl hover:bg-gray-800 transition shadow-md"
                                    >
                                        Zaloguj się, aby kupić
                                    </Link>
                                )}

                                <p className="text-center text-xs text-gray-500 mt-4">
                                    Płatności obsługiwane i zabezpieczone przez Stripe
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    )
}
