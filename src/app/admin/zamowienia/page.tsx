import { createClient } from '@/utils/supabase/server'
import { TrashIcon } from '@heroicons/react/24/outline'
import { revokeCourseAccess } from '../uzytkownicy/actions'

export default async function AdminOrdersPage() {
    const supabase = await createClient()

    // Pobieramy wykaz przypisanych kursow posortowany od najnowszych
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
        <div className="space-y-6">
            <div className="flex justify-between items-center px-2">
                <h1 className="text-3xl font-bold text-gray-900">Historia Zamówień</h1>
                <p className="text-sm text-gray-500">
                    Ostatnie {userCourses?.length || 0} przypisanych dostępów
                </p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Data</th>
                            <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Użytkownik</th>
                            <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Kurs</th>
                            <th scope="col" className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Akcje</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100">
                        {userCourses?.map((uc) => (
                            <tr key={uc.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                    {new Date(uc.granted_at).toLocaleString('pl-PL', {
                                        year: 'numeric',
                                        month: '2-digit',
                                        day: '2-digit',
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">
                                        {/* @ts-expect-error Supabase types */}
                                        {uc.users?.email || 'Brak danych'}
                                    </div>
                                    <div className="text-xs text-gray-400">
                                        {/* @ts-expect-error Supabase types */}
                                        ID: {uc.users?.id.substring(0, 8)}...
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className="px-3 py-1 text-xs font-medium bg-lwro-50 text-lwro-700 rounded-full">
                                        {/* @ts-expect-error Supabase types */}
                                        {uc.courses?.title || 'Brak danych'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                                    <form action={async () => {
                                        'use server'
                                        await revokeCourseAccess(uc.id)
                                    }}>
                                        <button 
                                            type="submit" 
                                            className="text-gray-400 hover:text-red-600 transition-colors p-2 rounded-lg hover:bg-red-50"
                                            title="Usuń dostęp"
                                        >
                                            <TrashIcon className="w-5 h-5" />
                                        </button>
                                    </form>
                                </td>
                            </tr>
                        ))}
                        {(!userCourses || userCourses.length === 0) && (
                            <tr>
                                <td colSpan={4} className="px-6 py-10 text-center text-sm text-gray-500 italic">
                                    Brak odnotowanych zamówień w systemie.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            
            <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl flex items-start space-x-3">
                <div className="text-blue-500 pt-0.5">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
                </div>
                <div className="text-sm text-blue-800">
                    <p className="font-semibold">Info dla administratora</p>
                    <p>Jeśli zamówienie się tu nie wyświetla, oznacza to, że płatność Stripe nie została jeszcze poprawnie przetworzona przez Webhook. Sprawdź logi serwera lub panel Stripe.</p>
                </div>
            </div>
        </div>
    )
}
