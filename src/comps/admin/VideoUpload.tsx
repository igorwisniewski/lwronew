'use client'

import { useState } from 'react'
import { CloudArrowUpIcon, CheckCircleIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline'

interface VideoUploadProps {
    onUploadComplete: (uid: string) => void;
}

export default function VideoUpload({ onUploadComplete }: VideoUploadProps) {
    const [file, setFile] = useState<File | null>(null)
    const [uploading, setUploading] = useState(false)
    const [progress, setProgress] = useState(0)
    const [status, setStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle')
    const [error, setError] = useState<string | null>(null)

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0])
            setStatus('idle')
            setProgress(0)
        }
    }

    const startUpload = async () => {
        if (!file) return

        setUploading(true)
        setStatus('uploading')
        setError(null)

        try {
            // 1. Get upload URL
            const urlRes = await fetch('/api/admin/video/upload-url', { method: 'POST' })
            const urlData = await urlRes.json()

            if (!urlRes.ok) throw new Error(urlData.error || 'Failed to get upload URL')

            const { uploadURL, uid } = urlData

            // 2. Upload file
            const formData = new FormData()
            formData.append('file', file)

            const xhr = new XMLHttpRequest()
            xhr.open('POST', uploadURL)

            xhr.upload.onprogress = (event) => {
                if (event.lengthComputable) {
                    const percentComplete = Math.round((event.loaded / event.total) * 100)
                    setProgress(percentComplete)
                }
            }

            xhr.onload = () => {
                if (xhr.status === 200 || xhr.status === 201) {
                    setStatus('success')
                    setUploading(false)
                    onUploadComplete(uid)
                } else {
                    setStatus('error')
                    setError('Błąd serwera podczas wgrywania.')
                    setUploading(false)
                }
            }

            xhr.onerror = () => {
                setStatus('error')
                setError('Błąd sieciowy podczas wgrywania.')
                setUploading(false)
            }

            xhr.send(formData)

        } catch (err) {
            console.error('Upload Error:', err)
            setStatus('error')
            const message = err instanceof Error ? err.message : 'Wystąpił nieoczekiwany błąd.'
            setError(message)
            setUploading(false)
        }
    }

    return (
        <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 bg-gray-50">
            <div className="flex flex-col items-center space-y-4">
                <input
                    type="file"
                    accept="video/*"
                    onChange={handleFileChange}
                    className="hidden"
                    id="video-file-input"
                    disabled={uploading}
                />
                <label
                    htmlFor="video-file-input"
                    className={`cursor-pointer flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-100 transition ${uploading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    <CloudArrowUpIcon className="w-5 h-5 text-gray-500" />
                    <span>{file ? file.name : 'Wybierz plik wideo'}</span>
                </label>

                {file && status === 'idle' && (
                    <button
                        onClick={startUpload}
                        className="px-6 py-2 bg-lwro-600 text-white rounded-lg hover:bg-lwro-700 transition font-semibold"
                    >
                        Rozpocznij Wgrywanie
                    </button>
                )}

                {status === 'uploading' && (
                    <div className="w-full space-y-2">
                        <div className="flex justify-between text-sm text-gray-600">
                            <span>Wgrywanie...</span>
                            <span>{progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div
                                className="bg-lwro-600 h-2.5 rounded-full transition-all duration-300"
                                style={{ width: `${progress}%` }}
                            ></div>
                        </div>
                    </div>
                )}

                {status === 'success' && (
                    <div className="flex items-center text-green-600 space-x-2">
                        <CheckCircleIcon className="w-5 h-5" />
                        <span className="font-medium">Wgrano pomyślnie!</span>
                    </div>
                )}

                {status === 'error' && (
                    <div className="flex items-center text-red-600 space-x-2">
                        <ExclamationTriangleIcon className="w-5 h-5" />
                        <span className="font-medium">{error || 'Błąd wgrywania.'}</span>
                    </div>
                )}
            </div>
        </div>
    )
}
