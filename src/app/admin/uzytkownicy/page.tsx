import { createClient } from '@/utils/supabase/server'
import { grantCourseAccess, revokeCourseAccess } from './actions'
import { PlusIcon, TrashIcon } from '@heroicons/react/24/outline'

export default async function AdminUsersPage() {
    const supabase = await createClient()

    // Pobieramy wszystkich uzytkownikow
    const { data: users } = await supabase.from('users').select('*').order('created_at', { ascending: false })

    // Pobieramy wszystkie kursy, by miec pozycje w liscie dropdown
    const { data: courses } = await supabase.from('courses').select('*').order('created_at', { ascending: false })

    // Pobieramy wykaz przypisanych kursow
    const { data: userCourses } = await supabase
        .from('user_courses')
        .select(`
      id,
      granted_at,
      users ( id, email ),
      courses ( id, title )
    `)
        .order('granted_at', { ascending: false })

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">Zarządzanie Dostępami do Kursów</h1>

            {/* Grant Access Form */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
                <h2 className="text-xl font-semibold mb-4 text-gray-800">Przyznaj dostęp do kursu</h2>
                <form action={async (formData) => {
                    'use server'
                    await grantCourseAccess(formData)
                }} className="space-y-4 max-w-2xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Wybierz Użytkownika</label>
                            <select name="user_id" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-lwro-500 focus:ring-lwro-500 p-2 border bg-white">
                                <option value="">-- Wybierz użytkownika --</option>
                                {users?.map(user => (
                                    <option key={user.id} value={user.id}>{user.email}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Wybierz Kurs</label>
                            <select name="course_id" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-lwro-500 focus:ring-lwro-500 p-2 border bg-white">
                                <option value="">-- Wybierz kurs --</option>
                                {courses?.map(course => (
                                    <option key={course.id} value={course.id}>{course.title}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <div className="flex justify-start">
                        <button type="submit" className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-lwro-600 hover:bg-lwro-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-lwro-500">
                            <PlusIcon className="w-5 h-5 mr-2" />
                            Nadaj Dostęp
                        </button>
                    </div>
                </form>
            </div>

            {/* Access List */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <h2 className="text-lg font-semibold p-4 border-b text-gray-800">Lista przypisanych dostępów</h2>
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Użytkownik</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kurs</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Przyznano</th>
                            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Akcje</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {userCourses?.map((uc) => (
                            <tr key={uc.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                    {/* @ts-expect-error Supabase types */}
                                    {uc.users?.email || 'Brak danych'}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                                    {/* @ts-expect-error Supabase types */}
                                    {uc.courses?.title || 'Brak danych'}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {new Date(uc.granted_at).toLocaleDateString()}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <form action={async () => {
                                        'use server'
                                        await revokeCourseAccess(uc.id)
                                    }}>
                                        <button type="submit" className="text-red-600 hover:text-red-900 flex items-center justify-end w-full">
                                            <TrashIcon className="w-4 h-4 mr-1" /> Odbierz dostęp
                                        </button>
                                    </form>
                                </td>
                            </tr>
                        ))}
                        {(!userCourses || userCourses.length === 0) && (
                            <tr>
                                <td colSpan={4} className="px-6 py-4 text-center text-sm text-gray-500">
                                    Brak przypisanych dostępów.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
