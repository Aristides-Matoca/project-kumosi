import './events.css'
import { useState } from 'react'
import { InputGroup, Input, InputGroupText } from 'reactstrap'
import { MdOutlineArrowBackIos as ArrowBack, MdArrowForwardIos as ArrowFor } from "react-icons/md"
import { CiSearch } from "react-icons/ci"
import { FaCircle } from "react-icons/fa"
import Img6 from './../../img/days/img6.png'

export default function Events() {
    const [times, setTimes] = useState([
        {name: 'Dias', number: '04'},
        {name: 'Horas', number: '12'},
        {name: 'Minutos', number: '32'}
    ])

    const [arrastar, setArrastar] = useState(false)
    const handleClickArrastar = () => setArrastar(!arrastar)

    return (
        <div className='div0-events'>
            <aside className={`aside1-events ${arrastar ? 'hidden-aside1' : ''}`}>
                <h1>Eventos</h1>

                <InputGroup className='search-events'>
                    <InputGroupText className='input-text-events'>
                        <CiSearch style={{ fontSize: '20px' }} />
                    </InputGroupText>

                    <Input type='text' placeholder="Procurar eventos" className='input-events'/>
                </InputGroup>

                <h3>Eventos organizados por si.</h3>
            </aside>

            <aside className={`aside2-events ${arrastar ? 'expand-aside2' : ''}`}>
                <section className='section1-aside2-events'>
                    <div onClick={handleClickArrastar}>
                        {arrastar ? <ArrowFor className='section1-arrows'/>: <ArrowBack className='section1-arrows' />}
                        
                    </div>
                </section>

                <section className='section2-aside2-events'>
                    <div className={`div1-events ${arrastar ? 'edit-div1-section' : ''}`}>
                        <aside className='div1-aside1'>
                            <section>
                                <h1>Quarta-feira</h1>
                                <p><FaCircle className='facircle-aside1'/> Directo</p>
                            </section>

                            <p className='div1-aside1-p1'>13 de Dezembro, 2023</p>
                            <p className='div1-aside1-p2'>
                                We exist to help people get answers to questions threy’ve not found. Either that they cannot ask them or 
                                they do not know to frame them, or the answers are not framed well... 
                            </p>

                            <p>500+ Presentes</p>

                            <button>Juntar-se agora</button>
                        </aside>

                        <aside className='div1-aside2'>
                            <img src={Img6} alt="" />
                        </aside>
                    </div>

                    <div className='div2-events'>
                        <aside className='div2-events-aside1'>
                            {times.map((time, index) => (
                                <div>
                                    <p>{time.name}</p>
                                    <h2>{time.number}</h2>
                                </div>
                            ))}
                        </aside>

                        <aside className='div2-events-aside2'>
                            <p>Título</p>
                            <h5>Getting started with Figma; A designer’s First steps</h5>
                        </aside>
                    </div>
                </section>
            </aside>
        </div>
    )
}