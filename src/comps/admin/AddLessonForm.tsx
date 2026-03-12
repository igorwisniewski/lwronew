'use client'

import { useState } from 'react'
import { PlusIcon } from '@heroicons/react/24/outline'
import { addLesson } from '@/app/admin/kursy/[id]/actions'
import VideoUpload from '@/comps/admin/VideoUpload'

interface AddLessonFormProps {
    courseId: string
}

export default function AddLessonForm({ courseId }: AddLessonFormProps) {
    const [videoId, setVideoId] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setIsSubmitting(true)
        
        const formData = new FormData(e.currentTarget)
        const result = await addLesson(formData)
        
        if (result.success) {
            // Reset form or redirect? The action handles revalidation.
            (e.target as HTMLFormElement).reset()
            setVideoId('')
        } else {
            alert('Błąd: ' + result.error)
        }
        setIsSubmitting(false)
    }

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Dodaj nową lekcję wideo</h2>
            
            <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">1. Najpierw wgraj plik wideo</label>
                <VideoUpload onUploadComplete={(uid) => setVideoId(uid)} />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 pt-6 border-t border-gray-100">
                <input type="hidden" name="course_id" value={courseId} />
                <input type="hidden" name="video_id" value={videoId} />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Tytuł lekcji</label>
                        <input 
                            type="text" 
                            name="title" 
                            required 
                            placeholder="np. Wstęp do Teorii"
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-lwro-500 focus:ring-lwro-500 p-2 border" 
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 italic">Cloudflare Video ID (uzupełnione po wgraniu)</label>
                        <input 
                            type="text" 
                            value={videoId}
                            readOnly
                            required
                            placeholder="Wgraj wideo powyżej..."
                            className="mt-1 block w-full rounded-md border-gray-200 bg-gray-50 shadow-sm p-2 border font-mono text-sm" 
                        />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Opis pod wideo (opcjonalnie)</label>
                    <textarea 
                        name="description" 
                        rows={3} 
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-lwro-500 focus:ring-lwro-500 p-2 border"
                    ></textarea>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Kolejność (0, 1, 2...)</label>
                        <input 
                            type="number" 
                            name="order" 
                            defaultValue="0" 
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-lwro-500 focus:ring-lwro-500 p-2 border" 
                        />
                    </div>
                </div>

                <div className="flex justify-end">
                    <button 
                        type="submit" 
                        disabled={!videoId || isSubmitting}
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-lwro-600 hover:bg-lwro-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-lwro-500 disabled:opacity-50"
                    >
                        <PlusIcon className="w-5 h-5 mr-2" />
                        {isSubmitting ? 'Zapisywanie...' : 'Dodaj Lekcję'}
                    </button>
                </div>
                {!videoId && <p className="text-right text-xs text-amber-600 mt-2">Musisz najpierw wgrać wideo, aby dodać lekcję.</p>}
            </form>
        </div>
    )
}
