import './styles/button.css'

export default function Button({ text, icon }) {
    return (
        <button className='primary-btn'>
            <span className='icon-container'>
                {icon}
            </span>

            <p className='text'>{text}</p>
        </button>
    )
}