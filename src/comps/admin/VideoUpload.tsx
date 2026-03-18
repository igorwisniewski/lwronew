'use client'

import { useState } from 'react'
import * as tus from 'tus-js-client'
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
    const [uploadInstance, setUploadInstance] = useState<tus.Upload | null>(null)

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0])
            setStatus('idle')
            setProgress(0)
            setError(null)
        }
    }

    const formatBytes = (bytes: number) => {
        if (bytes >= 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`
        if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
        return `${(bytes / 1024).toFixed(1)} KB`
    }

    const startUpload = () => {
        if (!file) return

        setUploading(true)
        setStatus('uploading')
        setError(null)
        setProgress(0)

        // tus-js-client używa `endpoint` — sam wyśle POST z nagłówkami TUS do backendu
        // Backend doda token i zforwarduje do Cloudflare, zwróci Location header
        // tus-js-client odczyta Location i zacznie wysyłać PATCH bezpośrednio do Cloudflare
        const upload = new tus.Upload(file, {
            endpoint: '/api/admin/video/upload-url',
            chunkSize: 50 * 1024 * 1024, // 50 MB per chunk
            retryDelays: [0, 1000, 3000, 5000, 10000],
            metadata: {
                filename: file.name,
                filetype: file.type,
                maxDurationSeconds: '7200',
            },
            onProgress(bytesUploaded, bytesTotal) {
                const percent = Math.round((bytesUploaded / bytesTotal) * 100)
                setProgress(percent)
            },
            onSuccess() {
                // Pobierz media ID z URL uploadu
                const uploadUrl = upload.url || ''
                const uid = uploadUrl.split('/').pop() || ''
                console.log('[VideoUpload] Sukces! URL:', uploadUrl, 'UID:', uid)
                setStatus('success')
                setUploading(false)
                onUploadComplete(uid)
            },
            onError(err) {
                console.error('[VideoUpload] TUS Error:', err)
                setStatus('error')
                setError(`Błąd TUS: ${err.message || 'Nieznany błąd'}`)
                setUploading(false)
            },
        })

        setUploadInstance(upload)
        upload.start()
    }

    const resumeUpload = () => {
        if (!uploadInstance) return
        setStatus('uploading')
        setUploading(true)
        setError(null)
        uploadInstance.start()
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
                    <div className="text-center">
                        <p className="text-sm text-gray-500 mb-2">Rozmiar: {formatBytes(file.size)}</p>
                        <button
                            onClick={startUpload}
                            className="px-6 py-2 bg-lwro-600 text-white rounded-lg hover:bg-lwro-700 transition font-semibold"
                        >
                            Rozpocznij Wgrywanie
                        </button>
                    </div>
                )}

                {status === 'uploading' && (
                    <div className="w-full space-y-2">
                        <div className="flex justify-between text-sm text-gray-600">
                            <span>Wgrywanie... ({formatBytes(file ? file.size * progress / 100 : 0)} / {formatBytes(file?.size ?? 0)})</span>
                            <span>{progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div
                                className="bg-lwro-600 h-2.5 rounded-full transition-all duration-300"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                        <p className="text-xs text-gray-400 text-center">Duże pliki mogą chwilę potrwać — upload można wznowić jeśli zostanie przerwany</p>
                    </div>
                )}

                {status === 'success' && (
                    <div className="flex items-center text-green-600 space-x-2">
                        <CheckCircleIcon className="w-5 h-5" />
                        <span className="font-medium">Wgrano pomyślnie!</span>
                    </div>
                )}

                {status === 'error' && (
                    <div className="flex flex-col items-center space-y-2">
                        <div className="flex items-center text-red-600 space-x-2">
                            <ExclamationTriangleIcon className="w-5 h-5" />
                            <span className="font-medium">{error || 'Błąd wgrywania.'}</span>
                        </div>
                        {uploadInstance && (
                            <button
                                onClick={resumeUpload}
                                className="px-4 py-1.5 text-sm bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition"
                            >
                                Wznów Upload
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}
