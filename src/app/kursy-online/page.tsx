'use client'

import { useEffect, useRef, useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import NavDefault from "@/comps/nav";
import Footer from "@/comps/footer";
import Link from 'next/link';
import { PlayCircleIcon } from '@heroicons/react/24/solid';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import gsap from 'gsap';

interface Course {
    id: string;
    title: string;
    description: string;
    price: number;
    thumbnail_url?: string;
    created_at: string;
}

export default function CoursesLandingPage() {
    const [courses, setCourses] = useState<Course[]>([])
    const [loading, setLoading] = useState(true)
    const headerRef = useRef(null)
    const cardsRef = useRef<(HTMLDivElement | null)[]>([])

    const [loadingCheckout, setLoadingCheckout] = useState<string | null>(null)

    useEffect(() => {
        const fetchCourses = async () => {
            const supabase = createClient()
            const { data } = await supabase.from('courses').select('*').order('created_at', { ascending: false })
            if (data) setCourses(data)
            setLoading(false)
        }
        fetchCourses()
    }, [])

    const handlePurchase = async (courseId: string) => {
        const supabase = createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            window.location.href = `/logowanie?returnTo=/kursy-online`
            return
        }

        setLoadingCheckout(courseId)
        try {
            const response = await fetch('/api/checkout', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ courseId }),
            })

            const data = await response.json()
            if (data.url) {
                window.location.href = data.url
            } else {
                alert('Błąd płatności: ' + (data.error || 'Spróbuj ponownie później.'))
            }
        } catch (err) {
            console.error('Checkout error:', err)
        } finally {
            setLoadingCheckout(null)
        }
    }

    useEffect(() => {
        if (!loading) {
            // GSAP Animations
            gsap.fromTo(headerRef.current,
                { autoAlpha: 0, y: 50 },
                { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out' }
            )

            if (cardsRef.current.length > 0) {
                gsap.fromTo(cardsRef.current,
                    { autoAlpha: 0, y: 50 },
                    { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out', delay: 0.3 }
                )
            }
        }
    }, [loading])

    return (
        <main className="min-h-screen bg-gray-50 flex flex-col">
            <NavDefault />

            <section className="flex-grow pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
                <div ref={headerRef} className="text-center mb-16 opacity-0">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
                        Podnieś swoje umiejętności z <span className="text-lwro-600">naszymi kursami online</span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Ucz się teorii, poznawaj tajniki płynnej jazdy i przygotuj się do egzaminu w domowym zaciszu, w swoim własnym tempie.
                    </p>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-lwro-600"></div>
                    </div>
                ) : courses.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
                        <h3 className="text-2xl font-medium text-gray-700">Wkrótce pojawią się nowe kursy!</h3>
                        <p className="mt-2 text-gray-500">Pracujemy nad najlepszymi materiałami wideo dla Ciebie.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {courses.map((course, i) => (
                            <div
                                key={course.id}
                                className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group border border-gray-100 opacity-0 relative"
                                ref={el => { cardsRef.current[i] = el }}
                            >
                                <div
                                    className="h-56 bg-gray-200 bg-cover bg-center flex items-center justify-center relative overflow-hidden"
                                    style={{ backgroundImage: course.thumbnail_url ? `url(${course.thumbnail_url})` : 'none' }}
                                >
                                    <div className="absolute inset-0 bg-black bg-opacity-30 group-hover:bg-opacity-10 transition-colors duration-300"></div>
                                    <PlayCircleIcon className="w-16 h-16 text-white opacity-80 z-10 transform scale-90 group-hover:scale-100 transition-transform duration-300" />
                                </div>

                                <div className="p-8 flex-1 flex flex-col">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{course.title}</h3>
                                    <p className="text-gray-600 mb-6 flex-1 line-clamp-3 leading-relaxed text-sm">{course.description}</p>

                                    <div className="flex flex-col space-y-4 pt-4 border-t border-gray-100">
                                        <div className="flex items-center justify-between">
                                            <span className="text-2xl font-extrabold text-lwro-600">
                                                {course.price > 0 ? `${(course.price / 100).toFixed(2)} zł` : 'Za darmo'}
                                            </span>
                                            <Link
                                                href={`/kursy-online/${course.id}`}
                                                className="inline-flex items-center text-sm font-semibold text-gray-500 hover:text-lwro-600 transition-colors group/link"
                                            >
                                                Szczegóły
                                                <ArrowRightIcon className="w-4 h-4 ml-1 transform group-hover/link:translate-x-1 transition-transform" />
                                            </Link>
                                        </div>
                                        
                                        <button
                                            onClick={() => handlePurchase(course.id)}
                                            disabled={loadingCheckout === course.id}
                                            className="w-full bg-lwro-600 text-white font-bold py-3 rounded-xl shadow-lg hover:bg-neutral-800 transition-all duration-300 flex items-center justify-center disabled:opacity-50"
                                        >
                                            {loadingCheckout === course.id ? (
                                                <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                                            ) : null}
                                            {loadingCheckout === course.id ? 'Przetwarzanie...' : 'Kup teraz'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            <Footer />
        </main>
    )
}
