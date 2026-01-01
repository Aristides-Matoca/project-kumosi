import './virtualroom.css'
import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../../components/global-manag/authcontext';
import { FaHeart } from "react-icons/fa"
import Events from '../../components/events/events'
import Directory from '../../components/events/directory'
import Calendar from '../../components/events/calendar'
import User from '../../img/other/user-icon1.png'

export default function Sessions() {
    const { user } = useAuth();

    const [buttons, setButtons] = useState([
        { name: 'Sessões' },
        { name: 'Directório' }
    ])
    const [seeButton, setSeeButton] = useState(0)
    const [showDirectory, setShowDirectory] = useState(false)

    const handleClickButton = (value) => {
        if (value === 0) {
            handleShow('Events')
        } else {
            if (!showDirectory) { handleShow('Directory') }
            else { handleShow('Calendar') }
        }
        setSeeButton(value)
    }

    const [month, setMonth] = useState('')

    const handleMonth = (month) => {
        setMonth(month)
    }

    //recebe o valoar dado no useNavigate no componente usado para chamar este
    const location = useLocation()
    const { idSessions } = location.state || { idSessions: 0 }

    //Função das rotas
    const [navs, setNavs] = useState({
        Events: true,
        Directory: false,
        Calendar: false,
    })

    const handleShow = (nav) => {
        const newNavs = { ...navs }

        Object.keys(newNavs).forEach((key) => {
            newNavs[key] = key === nav;
        })
        setNavs(newNavs)
    }

    return (
        <div className='div0-sessions'>
            <header>
                <Link to={'/'}><h1>KUMOSI</h1></Link>

                <div>
                    <p><FaHeart /></p>
                    <p>Favoritos</p>
                    <p>|</p>
                    <img src={User} alt="Perfil" />
                    <p>{`${user!== null ? `${user.name} ${user.apelido}` : ''}`}</p>
                </div>
            </header>

            <main>
                {Object.entries(navs).map(([nav, show]) =>
                    show && (
                        <React.Fragment key={nav}>
                            {nav === 'Events' && <Events />}
                            {nav === 'Directory' && <Directory handleShow={handleShow} handleMonth={handleMonth} setShowDirectory={setShowDirectory} />}
                            {nav === 'Calendar' && <Calendar handleShow={handleShow} month={month} setShowDirectory={setShowDirectory} />}
                        </React.Fragment>
                    )
                )}
            </main>

            <footer>
                {buttons.map((button, index) => (
                    <aside>
                        <button className={seeButton === index ? 'seeThisButtton' : ''} onClick={() => handleClickButton(index)}>
                            {button.name}
                        </button> <br />

                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="14" viewBox="0 0 40 14" fill="none" className={seeButton == index ? '' : 'hidden-this-button'}>
                            <path d="M0 7C0 3.13401 3.13401 0 7 0H33C36.866 0 40 3.13401 40 7C40 10.866 36.866 14 33 14H7C3.13401 14 0 10.866 0 7Z" fill="#E0FFDF" />
                        </svg>
                    </aside>
                ))}
            </footer>
        </div>
    )
} 