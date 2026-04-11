'use client'

import { useState } from 'react'
import { TbLocationSearch } from "react-icons/tb"
import './styles/downloader.css'

export default function Downloader() {
    const [searchQuery, setSearchQuery] = useState('')
    const [searchResults, setSearchResults] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [trackData, setTrackData] = useState(null)
    const [error, setError] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!searchQuery.trim()) return

        setIsLoading(true)
        setError('')
        setTrackData(null)
        setSearchResults([])

        try {
            const response = await fetch('/api/spotify', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ query: searchQuery.trim() })
            })

            const result = await response.json()

            if (!response.ok) {
                setError(result.error || 'Failed to fetch track data')
                setIsLoading(false)
                return
            }

            if (result.success) {
                if (result.type === 'list' || Array.isArray(result.data)) {
                    setSearchResults(result.data)
                } else {
                    setTrackData(result.data)
                }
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

    const handleSelectTrack = (track) => {
        setTrackData(track)
        setSearchResults([])
        setSearchQuery('')
    }

    const handleDownload = async () => {
        if (!trackData || !trackData.albumArt || !trackData.albumArt.large) return

        try {
            // Fetch the image as a blob to bypass CORS restrictions
            const response = await fetch(trackData.albumArt.large)
            const blob = await response.blob()
            
            // Create a temporary URL for the blob
            const blobUrl = URL.createObjectURL(blob)
            
            // Create a temporary anchor element and trigger download
            const link = document.createElement('a')
            link.href = blobUrl
            link.download = `${trackData.trackName || 'track'} - ${trackData.artistName || 'artist'}.jpg`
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
                    <>
                        <div className='search-wrapper'>
                            <input
                                type='text'
                                className='search-input'
                                placeholder='Paste Spotify track link or search song name...'
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onKeyDown={handleKeyDown}
                            />
                            <button
                                className={`submit-arrow ${searchQuery.trim() ? 'show' : ''}`}
                                onClick={handleSubmit}
                                aria-label='Submit search'
                            >
                                <TbLocationSearch />
                            </button>
                        </div>

                        {searchResults.length > 0 && (
                            <div className='search-results'>
                                {searchResults.map((track, index) => (
                                    <div 
                                        key={track?.id || index} 
                                        className='search-result-item'
                                        onClick={() => handleSelectTrack(track)}
                                    >
                                        <img src={track?.albumArt?.small || track?.albumArt?.medium || track?.albumArt?.large} alt={`${track?.trackName || 'track'} album art`} className='search-result-img' />
                                        <div className='search-result-info'>
                                            <h3>{track?.trackName}</h3>
                                            <p>{track?.artistName}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </>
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
                        <button onClick={() => { setError(''); setSearchQuery('') }} className='retry-btn'>
                            Try Again
                        </button>
                    </div>
                )}

                {trackData && !Array.isArray(trackData) && (
                    <div className='result-container'>
                        <div className='album-art-preview'>
                            <img src={trackData?.albumArt?.large} alt={`${trackData?.trackName} album art`} />
                        </div>
                        <div className='track-info'>
                            <h2>{trackData?.trackName}</h2>
                            <p className='artist'>{trackData?.artistName}</p>
                            <p className='album'>{trackData?.albumName}</p>
                        </div>
                        <div className='download-buttons'>
                            <button 
                                onClick={handleDownload}
                                className='download-btn primary'
                            >
                                Download Track Art
                            </button>
                            <button onClick={() => { setTrackData(null); setSearchQuery(''); setSearchResults([]); }} className='download-btn secondary'>
                                Search Another
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </section>
    )
}