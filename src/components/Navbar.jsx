import './styles/navbar.css'
import Button from './Button'
import { MdQuestionMark } from "react-icons/md"

export default function Navbar() {
    return (
        <nav id='navbar'>
            <div className='navbar_left'>
                <a href="/">
                    <span className='navbar_logo'>
                        <img src="/spotpfp.svg" alt="SpotPFP Logo" />
                    </span>
                    <span className='navbar_brand'>SpotPFP</span>
                </a>
            </div>

            <div className='navbar_right'>
                <a href="/help">
                    <Button text={'Help'} icon={<MdQuestionMark />} />
                </a>
            </div>
        </nav>
    )
}