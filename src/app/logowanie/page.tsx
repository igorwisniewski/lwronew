'use client'

import { useState } from 'react'
import { login, signup } from './actions'
import NavDefault from "@/comps/nav";
import Footer from "@/comps/footer";
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const [isLogin, setIsLogin] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState<string | null>(null)
    const router = useRouter()

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setLoading(true)
        setError(null)
        setMessage(null)

        const formData = new FormData(e.currentTarget)

        if (isLogin) {
            const res = await login(formData)
            if (res?.error) {
                setError(res.error)
            } else {
                router.push('/panel')
                router.refresh()
            }
        } else {
            const res = await signup(formData)
            if (res?.error) {
                setError(res.error)
            } else {
                setMessage('Sprawdź skrzynkę e-mail, aby potwierdzić konto (jeśli wymagane) lub zaloguj się.')
                setIsLogin(true)
            }
        }
        setLoading(false)
    }

    return (
        <main className="min-h-screen bg-gray-50 flex flex-col">
            <NavDefault />

            <div className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 mt-10">
                <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg">
                    <div>
                        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                            {isLogin ? 'Zaloguj się' : 'Zarejestruj się'}
                        </h2>
                        <p className="mt-2 text-center text-sm text-gray-600">
                            {isLogin ? 'Dołącz do swoich kursów wideo' : 'Załóż konto, aby uzyskać dostęp do kursów'}
                        </p>
                    </div>

                    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                        {error && (
                            <div className="bg-red-50 text-red-500 p-3 rounded text-sm text-center">
                                {error}
                            </div>
                        )}
                        {message && (
                            <div className="bg-green-50 text-green-600 p-3 rounded text-sm text-center">
                                {message}
                            </div>
                        )}

                        <div className="rounded-md shadow-sm -space-y-px">
                            <div>
                                <label htmlFor="email-address" className="sr-only">
                                    Adres e-mail
                                </label>
                                <input
                                    id="email-address"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-lwro-500 focus:border-lwro-500 focus:z-10 sm:text-sm"
                                    placeholder="Adres e-mail"
                                />
                            </div>
                            <div>
                                <label htmlFor="password" className="sr-only">
                                    Hasło
                                </label>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    required
                                    className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-lwro-500 focus:border-lwro-500 focus:z-10 sm:text-sm"
                                    placeholder="Hasło"
                                />
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-lwro-600 hover:bg-lwro-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-lwro-500 disabled:opacity-50"
                            >
                                {loading ? 'Przetwarzanie...' : (isLogin ? 'Zaloguj się' : 'Zarejestruj się')}
                            </button>
                        </div>
                    </form>

                    <div className="text-center mt-4">
                        <button
                            type="button"
                            onClick={() => setIsLogin(!isLogin)}
                            className="text-sm text-lwro-600 hover:text-lwro-500 font-medium"
                        >
                            {isLogin ? 'Nie masz konta? Zarejestruj się' : 'Masz już konto? Zaloguj się'}
                        </button>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    )
}
