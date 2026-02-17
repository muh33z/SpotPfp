'use client'

import { useState } from 'react'
import { TbLocationSearch } from "react-icons/tb"
import './styles/downloader.css'

export default function Downloader() {
    const [trackUrl, setTrackUrl] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [trackData, setTrackData] = useState(null)
    const [error, setError] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!trackUrl.trim()) return

        setIsLoading(true)
        setError('')
        setTrackData(null)

        try {
            const response = await fetch('/api/spotify', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ trackUrl: trackUrl.trim() })
            })

            const result = await response.json()

            if (!response.ok) {
                setError(result.error || 'Failed to fetch track data')
                setIsLoading(false)
                return
            }

            if (result.success) {
                setTrackData(result.data)
            }
        } catch (err) {
            setError('Network error. Please try again.')
            console.error('Error:', err)
        } finally {
            setIsLoading(false)
        }
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSubmit(e)
        }
    }

    const handleDownload = async () => {
        if (!trackData) return

        try {
            // Fetch the image as a blob to bypass CORS restrictions
            const response = await fetch(trackData.albumArt.large)
            const blob = await response.blob()
            
            // Create a temporary URL for the blob
            const blobUrl = URL.createObjectURL(blob)
            
            // Create a temporary anchor element and trigger download
            const link = document.createElement('a')
            link.href = blobUrl
            link.download = `${trackData.trackName} - ${trackData.artistName}.jpg`
            document.body.appendChild(link)
            link.click()
            
            // Cleanup
            document.body.removeChild(link)
            URL.revokeObjectURL(blobUrl)
        } catch (error) {
            console.error('Download failed:', error)
            setError('Failed to download image. Please try again.')
        }
    }

    return (
        <section className='downloader'>
            <h1>
                Download Spotify Track Art
            </h1>

            <div className='download-container'>
                {!trackData && !isLoading && (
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
                )}

                {isLoading && (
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

                {error && (
                    <div className='error-message'>
                        <p>{error}</p>
                        <button onClick={() => { setError(''); setTrackUrl('') }} className='retry-btn'>
                            Try Again
                        </button>
                    </div>
                )}

                {trackData && (
                    <div className='result-container'>
                        <div className='album-art-preview'>
                            <img src={trackData.albumArt.large} alt={`${trackData.trackName} album art`} />
                        </div>
                        <div className='track-info'>
                            <h2>{trackData.trackName}</h2>
                            <p className='artist'>{trackData.artistName}</p>
                            <p className='album'>{trackData.albumName}</p>
                        </div>
                        <div className='download-buttons'>
                            <button 
                                onClick={handleDownload}
                                className='download-btn primary'
                            >
                                Download High Quality
                            </button>
                            <button onClick={() => { setTrackData(null); setTrackUrl('') }} className='download-btn secondary'>
                                Search Another
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </section>
    )
}