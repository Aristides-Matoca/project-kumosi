import './events.css'
import { useState } from 'react'

export default function Directory({handleShow, handleMonth, setShowDirectory}) {

    const [months, setMonths] = useState([
        { id: 1, name: 'Janeiro', abre: 'jan' },
        { id: 2, name: 'Fevereio', abre: 'fev' },
        { id: 3, name: 'Março', abre: 'mar' },
        { id: 4, name: 'Abril', abre: 'apr' },
        { id: 5, name: 'Maio', abre: 'may' },
        { id: 6, name: 'Junho', abre: 'jun' },
        { id: 7, name: 'Julho', abre: 'jul' },
        { id: 8, name: 'Agosto', abre: 'aug' },
        { id: 9, name: 'Setembro', abre: 'set' },
        { id: 10, name: 'Outubro', abre: 'oct' },
        { id: 11, name: 'Novembro', abre: 'nov' },
        { id: 12, name: 'Dezembro', abre: 'dec' }
    ])

    const handleClick = (month) => {
        handleMonth(month)
        handleShow('Calendar')
        setShowDirectory(true)
    }

    return (
        <div className='div0-directory'>
            {months.map((month, index) => (
                <div onClick={() => handleClick(month.name)}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="105" height="105" viewBox="0 0 188 188" fill="none">
                        <circle opacity="0.1" cx="94" cy="94" r="94" fill="white" />
                    </svg>
                    <p>{month.abre}</p>
                </div>
            ))
            }
        </div>
    )
}