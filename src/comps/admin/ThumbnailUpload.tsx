'use client'

import { useState } from 'react'
import Image from 'next/image'
import { PhotoIcon, CheckCircleIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline'

interface ThumbnailUploadProps {
    targetId: string;
    type: 'lesson' | 'course';
    currentThumbnailUrl?: string | null;
}

export default function ThumbnailUpload({ targetId, type, currentThumbnailUrl }: ThumbnailUploadProps) {
    const [file, setFile] = useState<File | null>(null)
    const [uploading, setUploading] = useState(false)
    const [status, setStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle')
    const [error, setError] = useState<string | null>(null)
    const [previewUrl, setPreviewUrl] = useState<string | null>(currentThumbnailUrl || null)
    const [previewType, setPreviewType] = useState<'image' | 'video' | null>(null)

    const isVideo = (url: string | null) => {
        if (!url) return false
        try {
            const path = url.split('?')[0]
            return path.match(/\.(mp4|webm|ogg|mov)$/i) || url.startsWith('data:video/')
        } catch {
            return false
        }
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const selectedFile = e.target.files[0]
            setFile(selectedFile)
            setStatus('idle')
        }
    }

    const startUpload = async () => {
        if (!file || !targetId) return

        setUploading(true)
        setStatus('uploading')
        setError(null)

        try {
            const formData = new FormData()
            formData.append('file', file)
            formData.append('targetId', targetId)
            formData.append('type', type)

            const res = await fetch('/api/admin/video/thumbnail', {
                method: 'POST',
                body: formData
            })

            const data = await res.json()

            if (!res.ok) throw new Error(data.error || 'Failed to upload thumbnail')

            setPreviewUrl(data.url)
            setStatus('success')
            setUploading(false)

        } catch (err) {
            console.error('Thumbnail Upload Error:', err)
            setStatus('error')
            const message = err instanceof Error ? err.message : 'Wystąpił nieoczekiwany błąd.'
            setError(message)
            setUploading(false)
        }
    }

    const renderPreview = () => {
        if (!previewUrl) return null

        if (isVideo(previewUrl) || (file && file.type.startsWith('video/'))) {
            const videoSrc = file && file.type.startsWith('video/') ? URL.createObjectURL(file) : previewUrl
            return (
                <div className="mb-3 relative w-full h-32 overflow-hidden rounded border bg-black flex items-center justify-center">
                    <video 
                        src={videoSrc} 
                        className="max-w-full max-h-full"
                        autoPlay
                        muted
                        loop
                        playsInline
                    />
                </div>
            )
        }

        return (
            <div className="mb-3 relative w-full h-32 overflow-hidden rounded border">
                <Image 
                    src={previewUrl} 
                    alt="Thumbnail preview" 
                    fill
                    className="object-cover"
                />
            </div>
        )
    }

    return (
        <div className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm">
            <h4 className="text-sm font-medium text-gray-700 mb-3">{type === 'course' ? 'Miniaturka kursu' : 'Miniaturka lekcji'}</h4>
            
            {renderPreview()}

            <div className="flex items-center space-x-3">
                <input
                    type="file"
                    accept="image/*,video/*"
                    onChange={handleFileChange}
                    className="hidden"
                    id={`thumb-file-input-${targetId}`}
                    disabled={uploading}
                />
                <label
                    htmlFor={`thumb-file-input-${targetId}`}
                    className={`cursor-pointer flex items-center space-x-2 px-3 py-1.5 bg-gray-50 border border-gray-300 rounded-md text-sm hover:bg-gray-100 transition ${uploading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    <PhotoIcon className="w-4 h-4 text-gray-500" />
                    <span className="truncate max-w-[120px]">{file ? file.name : 'Zmień miniaturkę'}</span>
                </label>

                {file && status === 'idle' && (
                    <button
                        onClick={startUpload}
                        type="button"
                        className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition"
                    >
                        Wgraj
                    </button>
                )}

                {status === 'uploading' && <span className="text-xs text-gray-500 animate-pulse">Wgrywanie...</span>}
                {status === 'success' && <CheckCircleIcon className="w-5 h-5 text-green-600" />}
                {status === 'error' && <ExclamationTriangleIcon className="w-5 h-5 text-red-600" title={error || ''} />}
            </div>
        </div>
    )
}
