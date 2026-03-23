'use client'

import { useState, useRef, useEffect } from 'react'
import { PlayCircleIcon, XMarkIcon } from '@heroicons/react/24/solid'
import Image from 'next/image'
import { createPortal } from 'react-dom'

interface ThumbnailWithLightboxProps {
    url: string | null | undefined;
    alt?: string;
    className?: string;
    containerClassName?: string;
}

export default function ThumbnailWithLightbox({ url, alt = 'Thumbnail', className = '', containerClassName = '' }: ThumbnailWithLightboxProps) {
    const [isOpen, setIsOpen] = useState(false)
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
        if (isOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
        }
        return () => { document.body.style.overflow = 'unset' }
    }, [isOpen])

    if (!url) {
        return (
            <div className={`bg-gray-100 flex items-center justify-center ${containerClassName}`}>
                <PlayCircleIcon className="w-12 h-12 text-gray-300" />
            </div>
        )
    }

    const isVideoUrl = (u: string) => {
        try {
            const path = u.toLowerCase().split('?')[0]
            return path.match(/\.(mp4|webm|ogg|mov|m4v|3gp|av1|wmv|avi)$/i) || u.startsWith('data:video/')
        } catch {
            return false
        }
    }

    const isVideo = isVideoUrl(url)

    const toggleOpen = (e: React.MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()
        setIsOpen(!isOpen)
    }

    return (
        <>
            <div 
                className={`relative cursor-pointer overflow-hidden group/thumb ${containerClassName}`}
                onClick={toggleOpen}
            >
                {isVideo ? (
                    <video 
                        src={url}
                        className={`w-full h-full object-cover ${className}`}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                    />
                ) : (
                    <div 
                        className={`w-full h-full bg-cover bg-center transition-transform duration-500 group-hover/thumb:scale-110 ${className}`}
                        style={{ backgroundImage: `url(${url})` }}
                    />
                )}
                
                {/* Overlay only for non-video thumbnails or consistent UI */}
                {!isVideo && <div className="absolute inset-0 bg-black bg-opacity-20 group-hover/thumb:bg-opacity-10 transition-colors" />}
                
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/thumb:opacity-100 transition-opacity bg-black/20">
                    <div className="bg-white/20 backdrop-blur-md p-3 rounded-full border border-white/30 transform scale-90 group-hover/thumb:scale-100 transition-transform">
                        <PlayCircleIcon className="w-10 h-10 text-white" />
                    </div>
                </div>
            </div>

            {isOpen && mounted && createPortal(
                <div 
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 md:p-10 animate-in fade-in duration-300"
                    onClick={() => setIsOpen(false)}
                >
                    <button 
                        className="absolute top-5 right-5 text-white/70 hover:text-white transition-colors z-10"
                        onClick={() => setIsOpen(false)}
                    >
                        <XMarkIcon className="w-10 h-10" />
                    </button>

                    <div 
                        className="relative w-full max-w-6xl max-h-full flex items-center justify-center"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {isVideo ? (
                            <video 
                                src={url}
                                className="max-w-full max-h-[85vh] rounded-lg shadow-2xl"
                                controls
                                autoPlay
                                playsInline
                            />
                        ) : (
                            <div className="relative w-full h-[85vh]">
                                <Image 
                                    src={url} 
                                    alt={alt} 
                                    fill
                                    className="object-contain"
                                    unoptimized
                                />
                            </div>
                        )}
                        
                        <div className="absolute -bottom-12 left-0 right-0 text-center text-white/50 text-sm">
                            Kliknij poza, aby zamknąć
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </>
    )
}
