import { createClient } from '@/utils/supabase/server'
import { addCourse, deleteCourse } from './actions'
import Link from 'next/link'
import { PlusIcon, TrashIcon, PencilIcon } from '@heroicons/react/24/outline'
import ThumbnailUpload from '@/comps/admin/ThumbnailUpload'

export default async function AdminCoursesPage() {
    const supabase = await createClient()
    const { data: courses } = await supabase.from('courses').select('*').order('created_at', { ascending: false })

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Zarządzanie Kursami</h1>
            </div>

            {/* Add Course Form */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
                <h2 className="text-xl font-semibold mb-4 text-gray-800">Dodaj nowy kurs</h2>
                <form action={async (formData) => {
                    'use server'
                    await addCourse(formData)
                }} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Tytuł kursu</label>
                            <input type="text" name="title" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-lwro-500 focus:ring-lwro-500 p-2 border" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Cena (w groszach, 0 = darmowy)</label>
                            <input type="number" name="price" defaultValue="0" min="0" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-lwro-500 focus:ring-lwro-500 p-2 border" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Opis (opcjonalnie)</label>
                        <textarea name="description" rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-lwro-500 focus:ring-lwro-500 p-2 border"></textarea>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Zdjęcie miniaturki (opcjonalnie)</label>
                        <input type="file" name="thumbnail" accept="image/*" className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-lwro-50 file:text-lwro-700 hover:file:bg-lwro-100" />
                    </div>
                    <div className="flex justify-end">
                        <button type="submit" className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-lwro-600 hover:bg-lwro-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-lwro-500">
                            <PlusIcon className="w-5 h-5 mr-2" />
                            Dodaj Kurs
                        </button>
                    </div>
                </form>
            </div>

            {/* Courses List */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kurs</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cena</th>
                            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Akcje</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {courses?.map((course) => (
                            <tr key={course.id}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-start space-x-4">
                                        <div className="w-32 flex-shrink-0">
                                            <ThumbnailUpload 
                                                targetId={course.id} 
                                                type="course" 
                                                currentThumbnailUrl={course.thumbnail_url} 
                                            />
                                        </div>
                                        <div>
                                            <div className="text-sm font-medium text-gray-900">{course.title}</div>
                                            <div className="text-sm text-gray-500 truncate max-w-sm">{course.description}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm text-gray-900">
                                        {course.price > 0 ? `${(course.price / 100).toFixed(2)} PLN` : 'Darmowy'}
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <div className="flex items-center justify-end space-x-3">
                                        <Link href={`/admin/kursy/${course.id}`} className="text-lwro-600 hover:text-lwro-900 flex items-center">
                                            <PencilIcon className="w-4 h-4 mr-1" /> Lekcje
                                        </Link>
                                        <form action={async () => {
                                            'use server'
                                            await deleteCourse(course.id)
                                        }}>
                                            <button type="submit" className="text-red-600 hover:text-red-900 flex items-center">
                                                <TrashIcon className="w-4 h-4 mr-1" /> Usuń
                                            </button>
                                        </form>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {(!courses || courses.length === 0) && (
                            <tr>
                                <td colSpan={3} className="px-6 py-4 text-center text-sm text-gray-500">
                                    Brak zapisanych kursów. Dodaj pierwszy kurs powyżej.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
