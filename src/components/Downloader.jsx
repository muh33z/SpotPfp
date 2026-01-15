'use client'

import { useState } from 'react'
import { TbLocationSearch } from "react-icons/tb"
import './styles/downloader.css'

export default function Downloader() {
    const [trackUrl, setTrackUrl] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!trackUrl.trim()) return

        setIsLoading(true)
        // TODO: Implement Spotify API call here
        console.log('Searching for:', trackUrl)
        
        // Temporary: Remove after API integration
        setTimeout(() => {
            setIsLoading(false)
        }, 3000)
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSubmit(e)
        }
    }

    return (
        <section className='downloader'>
            <h1>
                Download Spotify Track Art
            </h1>

            <div className='download-container'>
                {!isLoading ? (
                    <div className='search-wrapper'>
                        <input
                            type='text'
                            className='search-input'
                            placeholder='Paste Spotify track link here...'
                            value={trackUrl}
                            onChange={(e) => setTrackUrl(e.target.value)}
                            onKeyDown={handleKeyDown}
                        />
                        <button
                            className={`submit-arrow ${trackUrl.trim() ? 'show' : ''}`}
                            onClick={handleSubmit}
                            aria-label='Submit search'
                        >
                            <TbLocationSearch />
                        </button>
                    </div>
                ) : (
                    <div className='loader-container'>
                        <video
                            autoPlay
                            loop
                            muted
                            playsInline
                            className='loader-video'
                        >
                            <source src='/spotpfp loader.webm' type='video/webm' />
                        </video>
                    </div>
                )}
            </div>
        </section>
    )
}