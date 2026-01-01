import './services.css'
import { BiHomeAlt, BiAlarm, BiCalendarCheck } from 'react-icons/bi'
import SVGPoint from './svgpoint'

export default function Services2 () {
    return(
        <div className='div0-services2'>
            <aside className='aside1-services2'>
                <div className='svgpoint-services2'>
                    <SVGPoint />
                </div>

                <section>
                    <span>
                        <h1 className='h1-services2'>Por que KUMOSI?</h1>
                        <p>Temos o objectivo de atender centenas de milhares de pessoas na busca pelo espaço de trabalho dos seus sonhos</p>
                    </span>

                    <span>
                        <h1 className='h2-services2'>10+</h1>
                        <p>Coworkin Space em Angola</p>
                    </span>

                    <span>
                        <h1 className='h2-services2'>5+</h1>
                        <p>Equipa pronta para ajudá-lo</p>
                    </span>
                </section>
            </aside>

            <aside className='aside2-services2'>
                <section>
                    <div>
                        <div className='div1-services2'>
                            <BiCalendarCheck className='icon-services2'/>
                        </div>

                        <span>
                            <h1>Reserva Fácil</h1>
                            <p>O processo de reserva do espaço de trabalho leva menos de 3 minutos.</p>
                        </span>
                    </div>

                    <div>
                        <div className='div1-services2'>
                            <BiAlarm className='icon-services2'/>
                        </div>

                        <span >
                            <h1>Horário Flexivel</h1>
                            <p>Reserve os seus espaços em tempo real.</p>
                        </span>
                    </div>

                    <div>
                        <div className='div1-services2'>
                            <BiHomeAlt className='icon-services2'/>
                        </div>

                        <span>
                            <h1>Personalização do Espaço</h1>
                            <p>Encontre com facilidade usando filtros e recebendo recomendações.</p>
                        </span>
                    </div>
                </section>
            </aside>
        </div>
    )
}