import Link from "next/link";
import { BookOpenIcon, UsersIcon, HomeIcon, ArrowRightOnRectangleIcon, CreditCardIcon } from "@heroicons/react/24/outline";
import { logout } from "@/app/auth/actions";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row">
            {/* Sidebar */}
            <aside className="w-full md:w-64 bg-white shadow-md flex flex-col">
                <div className="p-6">
                    <h2 className="text-2xl font-bold text-lwro-600">Admin Panel</h2>
                </div>
                <nav className="flex-1 px-4 space-y-2">
                    <Link href="/admin" className="flex items-center space-x-2 p-3 text-gray-700 hover:bg-gray-50 rounded-lg">
                        <HomeIcon className="w-5 h-5" />
                        <span>Dashboard</span>
                    </Link>
                    <Link href="/admin/kursy" className="flex items-center space-x-2 p-3 text-gray-700 hover:bg-gray-50 rounded-lg">
                        <BookOpenIcon className="w-5 h-5" />
                        <span>Zarządzaj Kursami</span>
                    </Link>
                    <Link href="/admin/zamowienia" className="flex items-center space-x-2 p-3 text-gray-700 hover:bg-gray-50 rounded-lg">
                        <CreditCardIcon className="w-5 h-5" />
                        <span>Zamówienia</span>
                    </Link>
                    <Link href="/admin/uzytkownicy" className="flex items-center space-x-2 p-3 text-gray-700 hover:bg-gray-50 rounded-lg">
                        <UsersIcon className="w-5 h-5" />
                        <span>Użytkownicy i Dostęp</span>
                    </Link>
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
            <main className="flex-1 p-8 overflow-y-auto">
                {children}
            </main>
        </div>
    )
}
