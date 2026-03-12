'use client'

import { useEffect, useState } from 'react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/solid'
import Link from "next/link";
import { createClient } from '@/utils/supabase/client';
import { useRouter } from 'next/navigation';
import { User } from '@supabase/supabase-js';

export default function NavDefault() {
    const [isOpen, setIsOpen] = useState(false)
    const [user, setUser] = useState<User | null>(null)
    const [isAdmin, setIsAdmin] = useState(false)
    const router = useRouter()
    const supabase = createClient()

    useEffect(() => {
        const checkUser = async () => {
            const { data: { user } } = await supabase.auth.getUser()
            setUser(user)
            if (user) {
                // Check if user is admin - simple check from user metadata
                setIsAdmin(user.user_metadata?.role === 'admin')
                
                // Optional: Fetch actual role from DB if metadata is not used
                const { data: profile } = await supabase
                    .from('profiles')
                    .select('role')
                    .eq('id', user.id)
                    .single()
                if (profile?.role === 'admin') setIsAdmin(true)
            }
        }
        checkUser()

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user || null)
            setIsAdmin(session?.user?.user_metadata?.role === 'admin')
        })

        return () => subscription.unsubscribe()
    }, [supabase])

    const handleLogout = async () => {
        await supabase.auth.signOut()
        router.push('/logowanie')
        router.refresh()
    }

    return (
        <>
            <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 w-[95%] md:w-[90%] bg-white/90 backdrop-blur-md shadow-lg rounded-full px-6 py-4 z-50">
                <div className="flex justify-between items-center">
                    <h1 className="text-xl font-bold whitespace-nowrap">
                        <Link href="/"><span className="text-lwro-500">L</span>WRO</Link>
                    </h1>

                    <ul className="hidden xl:flex flex-1 justify-center space-x-6 text-sm font-medium">
                        <li><Link href="/aboutUs" className="transition hover:text-lwro-500">O nas</Link></li>
                        <li><Link href="/course" className="transition hover:text-lwro-500">Kursy</Link></li>
                        <li><Link href="/kursy-online" className="transition text-lwro-600 font-bold hover:text-lwro-700">Kursy Online</Link></li>
                        {user && (
                            <li><Link href="/panel" className="transition hover:text-lwro-500">Mój Panel</Link></li>
                        )}
                        {isAdmin && (
                            <li><Link href="/admin" className="transition text-red-600 hover:text-red-700">Admin</Link></li>
                        )}
                        <li><Link href="/faq" className="transition hover:text-lwro-500">FAQ</Link></li>
                        <li><Link href="/contact" className="transition hover:text-lwro-500">Kontakt</Link></li>
                    </ul>

                    <div className="hidden md:flex items-center space-x-4">
                        {user ? (
                            <button
                                onClick={handleLogout}
                                className="text-sm font-medium text-gray-600 hover:text-gray-900"
                            >
                                Wyloguj
                            </button>
                        ) : (
                            <Link
                                href="/logowanie"
                                className="text-sm font-medium text-gray-600 hover:text-gray-900"
                            >
                                Zaloguj
                            </Link>
                        )}
                        <Link
                            href="/contact"
                            className="bg-lwro-600 text-white text-sm font-bold px-5 py-2 rounded-full shadow hover:bg-neutral-800 transition"
                        >
                            Umów się teraz
                        </Link>
                    </div>

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden ml-4 focus:outline-none"
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <XMarkIcon className="w-7 h-7" /> : <Bars3Icon className="w-7 h-7" />}
                    </button>
                </div>
            </nav>

            <div
                className={`
                    fixed top-[80px] left-1/2 transform -translate-x-1/2 w-[90%] 
                    bg-white/95 backdrop-blur-md rounded-xl shadow-lg z-40 
                    origin-top transition-all duration-300 ease-in-out
                    ${isOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0 pointer-events-none'}
                `}
                style={{ transformOrigin: 'top' }}
            >
                <ul className="flex flex-col items-center space-y-4 p-6 text-base font-medium">
                    <li><Link href="/aboutUs" onClick={() => setIsOpen(false)} className="hover:text-lwro-500">O nas</Link></li>
                    <li><Link href="/course" onClick={() => setIsOpen(false)} className="hover:text-lwro-500">Kursy</Link></li>
                    <li><Link href="/kursy-online" onClick={() => setIsOpen(false)} className="text-lwro-600 font-bold hover:text-lwro-700">Kursy Online</Link></li>
                    {user && (
                        <li><Link href="/panel" onClick={() => setIsOpen(false)} className="hover:text-lwro-500">Mój Panel</Link></li>
                    )}
                    {isAdmin && (
                        <li><Link href="/admin" onClick={() => setIsOpen(false)} className="text-red-600">Admin</Link></li>
                    )}
                    <li><Link href="/faq" onClick={() => setIsOpen(false)} className="hover:text-lwro-500">FAQ</Link></li>
                    <li><Link href="/contact" onClick={() => setIsOpen(false)} className="hover:text-lwro-500">Kontakt</Link></li>
                    <li className="pt-4 border-t w-full text-center">
                        {user ? (
                            <button onClick={() => { handleLogout(); setIsOpen(false); }} className="text-gray-600 font-bold">Wyloguj się</button>
                        ) : (
                            <Link href="/logowanie" onClick={() => setIsOpen(false)} className="text-lwro-600 font-bold">Zaloguj się</Link>
                        )}
                    </li>
                </ul>
            </div>
        </>
    )
}
