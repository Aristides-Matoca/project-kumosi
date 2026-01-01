import './events.css'
import { useState } from 'react'
import { IoIosArrowBack } from "react-icons/io"
import Img1 from './../../img/days/img1.png'
import Img2 from './../../img/days/img2.png'
import Img3 from './../../img/days/img3.png'
import Img4 from './../../img/days/img4.png'
import Img5 from './../../img/days/img5.jpg'

export default function Calendar({ handleShow, month, setShowDirectory }) {
    const [daysWeek, setDaysWeek] = useState ([
        { id: 1, foto: Img1, day: 'Segunda-feira', date: '17 de ' + month + ', 2023' },
        { id: 2, foto: Img3, day: 'Terça-feira', date: '17 de ' + month + ', 2023' },
        { id: 3, foto: Img2, day: 'Quarta-feira', date: '17 de ' + month + ', 2023' },
        { id: 4, foto: Img4, day: 'Quinta-feira', date: '17 de ' + month + ', 2023' },
        { id: 5, foto: Img5, day: 'Sexta-feira', date: '17 de ' + month + ', 2023' }
    ])

    const [weeks, setWeeks] = useState([
        { name: 'Semana 1' },
        { name: 'Semana 2' },
        { name: 'Semana 3' },
        { name: 'Semana 4' },
        { name: 'Semana 5' }
    ])
    const [seeWeek, setSeeWeek] = useState(0)

    const handleClickButton = (value) => setSeeWeek(value)

    const handleClick = () => {
        handleShow('Directory')
        setShowDirectory(false)
    }

    return (
        <div className='div0-calendar'>
            <section className='section1-calendar'>
                <p onClick={() => handleClick()}><IoIosArrowBack /> Calendário</p>

                <h1>{month}</h1>

                <div>
                    {weeks.map((week, index) => (

                        <button onClick={() => handleClickButton(index)} className={seeWeek === index ? 'markWeek' : ''} >
                            {week.name}
                        </button>
                    ))}
                </div>
            </section>

            <section className='section2-calendar'>
                {daysWeek.map((dayWeek, index) => (
                    <div className='div-weekdays'>
                        <aside>
                            <h3>{dayWeek.day}</h3>
                            <p>{dayWeek.date}</p>
                        </aside>
                        <img src={dayWeek.foto} alt="" className={index === 1 ? 'img2-week' : ''} />
                    </div>
                ))}
            </section>
        </div>
    )
}