'use client'

import { useEffect } from 'react'
import { IoClose } from 'react-icons/io5'
import './styles/helpmodal.css'

export default function HelpModal({ isOpen, onClose }) {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
        }
        
        return () => {
            document.body.style.overflow = 'unset'
        }
    }, [isOpen])

    if (!isOpen) return null

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose()
        }
    }

    return (
        <div className='help-overlay' onClick={handleBackdropClick}>
            <div className='help-modal'>
                <button className='close-button' onClick={onClose} aria-label='Close help'>
                    <IoClose />
                </button>

                <div className='help-header'>
                    <h2>How to Use SpotPFP</h2>
                    <p>Download album art from any Spotify track in 3 easy steps</p>
                </div>

                <div className='help-content'>
                    <div className='help-step'>
                        <div className='step-number'>1</div>
                        <div className='step-details'>
                            <h3>Find Your Track on Spotify</h3>
                            <p>Open Spotify and navigate to the track you want to download album art from</p>
                            <div className='step-image'>
                                <img src='/help/step-1.jpg' alt='Step 1: Find track on Spotify' />
                            </div>
                        </div>
                    </div>

                    <div className='help-step'>
                        <div className='step-number'>2</div>
                        <div className='step-details'>
                            <h3>Copy the Track Link</h3>
                            <p>Click the three dots (...) next to the track, hover over "Share", and click "Copy link to track"</p>
                            <div className='step-image'>
                                <img src='/help/step-2.jpg' alt='Step 2: Copy track link' />
                            </div>
                        </div>
                    </div>

                    <div className='help-step'>
                        <div className='step-number'>3</div>
                        <div className='step-details'>
                            <h3>Paste & Download</h3>
                            <p>Paste the link into the search box, click the search button, and download your album art!</p>
                            <div className='step-image'>
                                <img src='/help/step-3.jpg' alt='Step 3: Paste and download' />
                            </div>
                        </div>
                    </div>
                </div>

                <div className='help-footer'>
                    <div className='faq-section'>
                        <h3>FAQ</h3>
                        <div className='faq-item'>
                            <h4>What link formats are supported?</h4>
                            <p>We support standard Spotify track links like:<br/>
                            <code>https://open.spotify.com/track/...</code></p>
                        </div>
                        <div className='faq-item'>
                            <h4>What quality is the downloaded image?</h4>
                            <p>We provide the highest quality album art available from Spotify (typically 640x640 or higher)</p>
                        </div>
                        <div className='faq-item'>
                            <h4>Can I download from playlists or albums?</h4>
                            <p>Currently, only individual track links are supported. Make sure to copy a track link, not a playlist or album link</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
