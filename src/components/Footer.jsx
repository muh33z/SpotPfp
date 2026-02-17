import { FaXTwitter, FaGithub, FaLinkedin } from 'react-icons/fa6'
import './styles/footer.css'

export default function Footer() {
    return (
        <footer className='footer'>
            <div className='footer-container'>
                <div className='footer-content'>
                    <div className='footer-brand'>
                        <img src="/spotpfp.svg" alt="SpotPFP Logo" className='footer-logo' />
                        <span className='footer-name'>SpotPFP</span>
                    </div>
                    
                    <div className='footer-text'>
                        <p>Download high-quality Spotify album art for free.</p>
                        <p className='footer-disclaimer'>Not affiliated with Spotify AB</p>
                    </div>

                    <div className='footer-socials'>
                        <a 
                            href='https://x.com/f0rk_it' 
                            target='_blank' 
                            rel='noopener noreferrer'
                            className='social-link'
                            aria-label='Twitter'
                        >
                            <FaXTwitter />
                        </a>
                        <a 
                            href='https://github.com/f0rk-it' 
                            target='_blank' 
                            rel='noopener noreferrer'
                            className='social-link'
                            aria-label='GitHub'
                        >
                            <FaGithub />
                        </a>
                        <a 
                            href='https://www.linkedin.com/in/muheez-adeko-1818852b6/' 
                            target='_blank' 
                            rel='noopener noreferrer'
                            className='social-link'
                            aria-label='LinkedIn'
                        >
                            <FaLinkedin />
                        </a>
                    </div>
                </div>

                <div className='footer-bottom'>
                    <p>&copy; {new Date().getFullYear()} SpotPFP. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}
