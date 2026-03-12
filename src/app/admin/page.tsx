import { createClient } from "@/utils/supabase/server";

export default async function AdminDashboardPage() {
    const supabase = await createClient()

    // For dashboard stats
    const { count: coursesCount } = await supabase.from('courses').select('*', { count: 'exact', head: true })
    const { count: usersCount } = await supabase.from('users').select('*', { count: 'exact', head: true })
    const { count: purchasesCount } = await supabase.from('user_courses').select('*', { count: 'exact', head: true })

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">Dashboard Overview</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col">
                    <span className="text-gray-500 text-sm font-medium">Całkowita liczba kursów</span>
                    <span className="text-4xl font-bold mt-2 text-lwro-600">{coursesCount || 0}</span>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col">
                    <span className="text-gray-500 text-sm font-medium">Zarejestrowani Użytkownicy</span>
                    <span className="text-4xl font-bold mt-2 text-blue-600">{usersCount || 0}</span>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col">
                    <span className="text-gray-500 text-sm font-medium">Wykupione Dostępy</span>
                    <span className="text-4xl font-bold mt-2 text-green-600">{purchasesCount || 0}</span>
                </div>
            </div>
        </div>
    )
}
