import Link from "next/link";
import { BookOpenIcon, HomeIcon, ArrowRightOnRectangleIcon, ShieldCheckIcon } from "@heroicons/react/24/outline";
import { logout } from "@/app/auth/actions";
import { createClient } from "@/utils/supabase/server";

export default async function PanelLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    const { data: profile } = await supabase.from('users').select('role').eq('id', user?.id).single();
    const isAdmin = profile?.role === 'admin';

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
            {/* Sidebar */}
            <aside className="w-full md:w-64 bg-white shadow-md flex flex-col border-r border-gray-200">
                <div className="p-6">
                    <h2 className="text-2xl font-bold text-lwro-600">Twój Panel</h2>
                </div>
                <nav className="flex-1 px-4 space-y-2 mt-4">
                    <Link href="/panel" className="flex items-center space-x-2 p-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                        <BookOpenIcon className="w-5 h-5 text-lwro-600" />
                        <span className="font-medium">Moje Kursy</span>
                    </Link>
                    {isAdmin && (
                        <Link href="/admin" className="flex items-center space-x-2 p-3 text-lwro-700 bg-lwro-50 hover:bg-lwro-100 rounded-lg transition-colors border border-lwro-100">
                            <ShieldCheckIcon className="w-5 h-5" />
                            <span className="font-bold">Panel Administratora</span>
                        </Link>
                    )}
                </nav>
                <div className="p-4 border-t space-y-2">
                    <Link href="/" className="flex items-center space-x-2 p-3 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                        <HomeIcon className="w-5 h-5" />
                        <span>Wróć do strony</span>
                    </Link>
                    <form action={logout}>
                        <button type="submit" className="w-full flex items-center space-x-2 p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                            <ArrowRightOnRectangleIcon className="w-5 h-5" />
                            <span>Wyloguj się</span>
                        </button>
                    </form>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
                {children}
            </main>
        </div>
    )
}
