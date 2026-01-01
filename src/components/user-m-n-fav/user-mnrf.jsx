import './usermnrv.css'
import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { BiSend } from "react-icons/bi"
import { FaHeart, FaRegHeart } from "react-icons/fa"
import { InputGroup, Input, InputGroupText } from 'reactstrap'
import Wooden from '../../img/other/picture-of-a-wooden.png'
import User from '../../img/other/user-icon1.png'

export default function UserMNRF({ favorite, user }) {
    //Tem a ver com favoritos
    const [escolha, setEscolha] = useState([
        { id: 12345, favorito: false, imagem: Wooden, titulo: 'Coworking Space', name: 'Space Provider', price: 'Kz 15 000 / h' },
    ])

    const novoEscolha = Array(8).fill(escolha).flat();
    const [newEscolha, setNewEscolha] = useState(novoEscolha)

    //Navegar para a tela de reserva e levar informacoes da imagem
    const navigate = useNavigate()

    const navigatToReserve = (value) => {
        navigate('/reserve-space', { state: { idImage: value, rate: null } })
    }

    //Vai na reserva e mostra as avaliacoes
    const navigateToEvaluation = (value1, value2) => {
        navigate('/reserve-space', { state: { idImage: value1, rate: value2 } })
    }

    //Tem a ver com adicionar aos favoritos
    const addFavorito = (value) => {
        setNewEscolha((prevEscolha) => {

            return prevEscolha.map((item, index) => {
                if (index === value) {
                    return { ...item, favorito: !item.favorito };
                }
                return item;
            })
        })
    }

    //UseEffect para que rediciona para os favoritos assim que for clicado em favoritos
    useEffect(() => {
        if (favorite === true)
            goToFavorite()
    }, [favorite])

    //Cria uma referencia para o link local da section de avaliacoes
    const favoriteRef = useRef(null);

    //Scroll Que leva para um link  local
    const goToFavorite = () => {
        if (favoriteRef.current) {
            favoriteRef.current.scrollIntoView({ behavior: 'smooth', });
        }
    }

    return (
        <div className='div0-usermnrv'>

            {/* Section das messagens */}

            {/* Section das notificacoes */}

            <h3 ref={favoriteRef}>Favoritos</h3>
            <section className='section1-favoritos'>
                {newEscolha.map((es, index) => (
                    <section>
                        <figure onClick={() => addFavorito(index)}>{es.favorito ? <FaRegHeart /> : <FaHeart />}</figure>

                        <div onClick={() => navigatToReserve(es.id)}>
                            <img src={es.imagem} alt="" />
                        </div>

                        <aside>
                            <p onClick={() => navigatToReserve(es.id)}>
                                <b>{es.titulo}</b><br />
                                {es.name}
                            </p>

                            <span onClick={() => navigateToEvaluation(es.id, true)}>Ver avaliações</span><br />

                            <b><p onClick={() => navigatToReserve(es.id)}>{es.price}</p></b>
                        </aside>
                    </section>
                ))}
            </section>
        </div>
    )
}


/* //Java Script para Messagens e Notificacoes
    const [messages, setMessages] = useState([
        { img: User, name: 'Aristides Matoca', state: 'On: 09 Dez 2023' },
    ])

    const novoMessage = Array(3).fill(messages).flat()

    const [notifs, setNotifs] = useState([
        { name: 'Invite Your Friends!', date: '09 Dez 2023' },
        { name: 'Connect to your facebook account.', date: '09 Dez 2023' },
        { name: 'New privacy alert!', date: '09 Dez 2023' }
    ])

    const [eliminarNot, setEliminarNot] = useState(false)
    const [index, setIndex] = useState(null)

    const deleteNotif = (value) => {
        setEliminarNot(true)
        setIndex(value)
    }

    
    useEffect(() => {
        if (eliminarNot && index !== null) {

            const updatedNotifs = [...notifs]
            updatedNotifs.splice(index, 1)
            setNotifs(updatedNotifs)
        }

        setEliminarNot(false)
        setIndex(null)

    }, [eliminarNot, index, notifs]);

    const [messageSelected, setMessageSelected] = useState(0)
    const handleClick = (value) => setMessageSelected(value)

*/


/* //HTML das Messagens
<h3>Todas as mensagens</h3>
            <section className='section1-message'>
                <aside className='aside1-message'>
                    {novoMessage.map((message, index) => (
                        <div
                            onClick={() => handleClick(index)}
                            style={index === 0 ? { border: 'none' } : {}}
                            className={messageSelected === index ? 'div-message' : ''}
                        >
                            <img src={message.img} alt="" />
                            <span>
                                <b><p>{message.name}</p></b>
                                <p>{message.state}</p>
                            </span>
                        </div>
                    ))}
                </aside>

                <aside className='aside2-message'>
                    <div>
                        <h1>Message Body</h1>

                        <InputGroup className='input-group-message'>
                            <Input type="text" name='confirmar password' placeholder="Type your message" className='send-message' />
                            <InputGroupText className='send-message-group'>
                                <button className='btn-message'><BiSend className='iconbtn-mess' /></button>
                            </InputGroupText>
                        </InputGroup>
                    </div>
                </aside>
            </section>

*/


/* //HTML das Noficacoes
            <section className='section1-notification'>
                <aside className='aside1-notification'>
                    <h5>Todas as notificações</h5>
                </aside>

                <aside className='aside2-notification'>
                    {notifs.length !== 0 ? (
                        notifs.map((notif, index) => (
                            <div key={index} style={index === 0 ? { border: 'none' } : {}}>
                                <span>
                                    <h6>{notif.name}</h6>
                                    <p>{notif.date}</p>
                                </span>
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 18 17" fill="none" onClick={() => deleteNotif(index)}>
                                    <path d="M11.113 8.49879L17.5567 2.4263C17.8389 2.15975 17.9974 1.79824 17.9974 1.42129C17.9974 1.04434 17.8389 0.682831 17.5567 0.416287C17.2745 0.149743 16.8918 0 16.4928 0C16.0937 0 15.711 0.149743 15.4288 0.416287L9 6.50294L2.57121 0.416287C2.28903 0.149743 1.90631 -2.80849e-09 1.50724 0C1.10817 2.8085e-09 0.725452 0.149743 0.443269 0.416287C0.161086 0.682831 0.00255743 1.04434 0.00255743 1.42129C0.00255743 1.79824 0.161086 2.15975 0.443269 2.4263L6.88704 8.49879L0.443269 14.5713C0.302812 14.7029 0.191329 14.8594 0.115249 15.0319C0.0391699 15.2044 0 15.3894 0 15.5763C0 15.7632 0.0391699 15.9482 0.115249 16.1207C0.191329 16.2932 0.302812 16.4497 0.443269 16.5813C0.582579 16.714 0.74832 16.8193 0.930933 16.8911C1.11355 16.963 1.30941 17 1.50724 17C1.70507 17 1.90094 16.963 2.08355 16.8911C2.26616 16.8193 2.4319 16.714 2.57121 16.5813L9 10.4946L15.4288 16.5813C15.5681 16.714 15.7338 16.8193 15.9165 16.8911C16.0991 16.963 16.2949 17 16.4928 17C16.6906 17 16.8865 16.963 17.0691 16.8911C17.2517 16.8193 17.4174 16.714 17.5567 16.5813C17.6972 16.4497 17.8087 16.2932 17.8848 16.1207C17.9608 15.9482 18 15.7632 18 15.5763C18 15.3894 17.9608 15.2044 17.8848 15.0319C17.8087 14.8594 17.6972 14.7029 17.5567 14.5713L11.113 8.49879Z" fill="#9A9A9A" />
                                </svg>
                            </div>
                        ))
                    ) : (
                        <h4>Sem notificações novas</h4>
                    )}
                </aside>
            </section>
*/