import './services.css'
import { useState } from 'react'
import { useNavigate } from "react-router-dom"
import { useAuth } from '../global-manag/authcontext'
import { Button } from 'reactstrap'
import { GoPlay } from 'react-icons/go'
import Modals from '../modal/modals'
import Calendar from 'react-calendar'
import 'react-calendar/dist/Calendar.css'
import service from '../../img/other/services1.png'


export default function Services() {
    const { isAuthenticated } = useAuth();
    const [textModel, setTextModel] = useState('É necessário iniciar sessão na KUMOSI para ter acesso a sala virtual')
    const [date, setDate] = useState(new Date());

    const onChange = date => {
        setDate(date)
    }

    const navigate = useNavigate()
    //Navega ate aos espacos
    const goToSpace = () => navigate('/spaces', { state: { idSpace: 0 }})

    //Navega ate a sala virtual
    const goToSessions = () => navigate('/sessions', {state: { idSessions: 0 }})

    //Abri e fecha o model
    const [openModal, setOpenModal] = useState(false)
    const goToModal = () => setOpenModal(!openModal)

    return (
        <div className='div0-services'>
            <aside className='aside1-services'>
                <div>
                    <svg xmlns="http://www.w3.org/2000/svg" width="479" height="358" viewBox="0 0 479 358" fill="none">
                        <path d="M2 357.212V239.679C2 108.412 108.412 2 239.679 2V2C370.945 2 477.358 108.412 477.358 239.679V357.212" stroke="#4D7E3D" strokeWidth="2.08948" />
                    </svg>

                    <img src={service} alt="" />

                    <main>
                        <div>
                            <Calendar
                                navigationLabel={({ date, view }) => {
                                    if (view === 'month') {
                                        // Exibe o mês e o ano para a visualização mensal
                                        return `${date.toLocaleDateString('pt-BR', { month: 'long' })} ${date.getFullYear()}`;
                                    }
                                }}
                                showNeighboringMonth={false} onChange={onChange} value={date}
                                formatShortWeekday={(locale, date) => date.toLocaleDateString('pt-BR', { weekday: 'short' })}
                                showNavigation={false}
                            />
                        </div>
                    </main>
                </div>
            </aside>

            <aside className='aside2-services'>
                <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 222 222" fill="none" className='svg1-cirle'>
                    <circle cx="110.583" cy="110.808" r="109.943" stroke="#FD5B2F" strokeWidth="1.04474" />
                </svg>

                <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 222 222" fill="none" className='svg2-cirle'>
                    <circle cx="110.583" cy="110.808" r="109.943" stroke="#FD5B2F" strokeWidth="1.04474" />
                </svg>

                <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 222 222" fill="none" className='svg3-cirle'>
                    <circle cx="110.583" cy="110.808" r="109.943" stroke="#FD5B2F" strokeWidth="1.04474" />
                </svg>

                <div>
                    <p className='aside2-services-p1'>Serviços</p>
                    <p className='aside2-services-p2'>Soluções Desenhadas Para Todas as Suas Necessidades</p>
                    <p className='aside2-services-p3'>
                        Coworking é um arranjo em que trabalhadores de diferentes empresas partilham um espaço de escritório,
                        permitindo poupança de custos e comodidade através da utilização de infraestruturas comuns, como equipamentos,
                        utilidades e serviços de recepcionista e custódia e, em alguns casos, serviços de bebidas e aceitação de encomendas.
                    </p>
                    <br /><br />
                    <section>
                        <Button className='btn1-section-services' onClick={goToSpace}>Espaços Disponíveis</Button>
                        
                            <Button color='default' className='btn2-section-services' onClick={isAuthenticated ? goToSessions : goToModal}>
                                <GoPlay className='go-play1' /> Sala Virtual
                            </Button>
                    </section>
                    <Modals openModal={openModal} goToModal={goToModal} textModel={textModel} />
                </div>
            </aside>
        </div>
    )
}