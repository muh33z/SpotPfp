'use client'

import './styles/help.css'

export default function Help() {
    return (
        <section className='help-page'>
            <div className='help-container'>
                <div className='help-header'>
                    <h1>How to Use SpotPFP</h1>
                    <p>Download album art from any Spotify track in 3 easy steps</p>
                </div>

                <div className='help-content'>
                    <div className='help-step'>
                        <div className='step-number'>1</div>
                        <div className='step-details'>
                            <h2>Find Your Track on Spotify</h2>
                            <p>Open Spotify and navigate to the track you want to download album art from and click the three dots (...) at the top right of the track</p>
                            <div className='step-image'>
                                <img src='/help/step-1.jpg' alt='Step 1: Find track on Spotify' />
                            </div>
                        </div>
                    </div>

                    <div className='help-step'>
                        <div className='step-number'>2</div>
                        <div className='step-details'>
                            <h2>Copy the Track Link</h2>
                            <p>Click the "Share" button</p>
                            <div className='step-image'>
                                <img src='/help/step-2.jpg' alt='Step 2: Copy track link' />
                            </div>
                        </div>
                    </div>

                    <div className='help-step'>
                        <div className='step-number'>3</div>
                        <div className='step-details'>
                            <h2>Paste & Download</h2>
                            <p>Click "Copy link to track". Then paste in SpotPFP</p>
                            <div className='step-image'>
                                <img src='/help/step-3.jpg' alt='Step 3: Paste and download' />
                            </div>
                        </div>
                    </div>
                </div>

                <div className='help-footer'>
                    <div className='faq-section'>
                        <h2>FAQ</h2>
                        <div className='faq-item'>
                            <h3>What link formats are supported?</h3>
                            <p>We support standard Spotify track links like:<br/>
                            <code>https://open.spotify.com/track/...</code></p>
                        </div>
                        <div className='faq-item'>
                            <h3>What quality is the downloaded image?</h3>
                            <p>We provide the highest quality album art available from Spotify (typically 640x640 or higher)</p>
                        </div>
                        <div className='faq-item'>
                            <h3>Can I download from playlists or albums?</h3>
                            <p>Currently, only individual track links are supported. Make sure to copy a track link, not a playlist or album link</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
