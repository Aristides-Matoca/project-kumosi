import './useraccount.css'
import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Input, InputGroup, InputGroupText } from 'reactstrap'
import { FaStar } from "react-icons/fa"
import User from '../../img/other/user-icon1.png'
import Wooden from '../../img/other/picture-of-a-wooden.png'

export default function UserAccount({ handleShow, user }) {
    const [infoUsers, setInfoUsers] = useState({
        email: 'Email confirmado',
        phone: 'Telefone confirmado',
        cargo: 'Cargo confirmado',
        morada: 'Morada confirmada',
        gender: 'Gênero confirmado',
        date: 'Data de nascimento confirmada'
    })

    console.log(user)
    console.log(infoUsers)
    //Tem a ver com upload de Imagens
    const [profilePicture, setProfilePicture] = useState(null);
    const fileInputRef = useRef(null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setProfilePicture(URL.createObjectURL(file));
    };

    const handleSelectFile = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    }

    const clearProfilePicture = () => {
        setProfilePicture(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = null;
        }
    }

    //Tem a ver com reservas
    const [reservas, setReservas] = useState([
        { id: 12345, imagem: Wooden, name: 'Coworking Space 1', checkIn: '12 Mar 2021', checkOut: '12 Mar 2024', guests: '4 Adults', price: '$ 7500/dia Kzs' },
        { id: 12345, imagem: Wooden, name: 'Coworking Space 2', checkIn: '12 Mar 2021', checkOut: '12 Mar 2024', guests: '4 Adults', price: '$ 7500/dia Kzs' }
    ])

    const [atual, setAtual] = useState(true)
    const [pass, setPass] = useState(false)
    const [verReservas, setVerReservas] = useState(1)

    const handleClickReserva = (value) => {
        if (value === 1) {
            setAtual(true)
            setPass(false)
            setVerReservas(value)
        } else {
            setPass(true)
            setAtual(false)
            setVerReservas(value)
        }
    }

    //Navegar para a tela de reserva e levar informacoes da imagem
    const navigate = useNavigate()

    const navigatToReserve = (value) => {
        navigate('/reserve-space', { state: { idImage: value, rate: null } })
    }

    return (
        <div className='div0-useraccount'>
            <aside className='aside1-useraccount'>
                <div>
                    <header>
                        <InputGroup>
                            <InputGroupText className='img-area' onClick={handleSelectFile} >
                                {profilePicture ? (
                                    <img src={profilePicture} alt="" />
                                ) : (
                                    <img src={User} alt="" />
                                )}
                            </InputGroupText>

                            <Input type="file" onChange={handleFileChange} style={{ display: 'none' }} innerRef={fileInputRef} />
                        </InputGroup>

                        {profilePicture ? (
                            <h5 onClick={clearProfilePicture}>Remover Imagem</h5>
                        ) : (
                            <h5 onClick={handleSelectFile}>Carregar Imagem</h5>
                        )}
                    </header>

                    <h4>{`${user !== null ? `${user.name} ${user.apelido}` : ''}`}</h4>

                    {user !== null ? (
                        Object.entries(user).map(([key, info]) => {
                            if (key === 'id') return null;
                            if (key === 'name') return null;
                            if (key === 'apelido') return null;
                            if (key === 'password') return null;

                            return (
                                <section>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 19 19" fill="none" className='verified-user'>
                                        <path d="M3.16675 9.5L7.91675 14.25L15.8334 4.75" stroke="#9A9A9A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>

                                    <p key={key}>{info}</p>
                                </section>
                            );
                        })
                    ) : (
                        <p></p>
                    )}
                </div>
            </aside>

            <aside className='aside2-useraccount'>
                <section className='section1-useraccount'>
                    <h3>{`Olá, ${user !== null ? `${user.name} ${user.apelido}` : ''}`}</h3>
                    <p>Juntou-se em 2023</p>
                    <button onClick={() => handleShow('EditarPerfil')}>Editar Perfil</button>

                    <b><p><FaStar className='star-user' />0 Reviews</p></b>
                </section>

                <h5>Reservas Feitas</h5>
                <section className='section1-reservas'>

                    <aside className='aside1-reservas'>
                        <div className={atual ? 'div1-reservas' : ''} onClick={() => handleClickReserva(1)}>
                            <p>Atual</p>
                        </div>

                        <div className={pass ? 'div1-reservas' : ''} onClick={() => handleClickReserva(2)}>
                            <p>Passadas</p>
                        </div>
                    </aside>

                    {verReservas === 1 ? (
                        <aside className='aside2-reservas'>
                            {reservas.length !== 0 ? (
                                reservas.slice(0, 1).map(reserva => (
                                    <div>
                                        <div className='box-reservas'>
                                            <img src={reserva.imagem} alt="" />
                                        </div>

                                        <span>
                                            <h6>{reserva.name}</h6>
                                            <div>
                                                <p><b>Check In: </b>{reserva.checkIn}</p>
                                                <p><b>Check Out: </b>{reserva.checkOut}</p>
                                                <p><b>Convidados: </b>{reserva.guests}</p>
                                            </div>
                                            <b><p>{reserva.price}</p></b>
                                        </span>

                                        <button>Cancelar a reserva</button>
                                    </div>
                                ))) : (
                                <h4>Sem reserva atual</h4>
                            )}
                        </aside>
                    ) : (
                        <aside className='aside2-reservas'>
                            {reservas.length !== 0 ? (
                                reservas.map(reserva => (
                                    <div style={{ cursor: 'pointer' }} onClick={() => navigatToReserve(reserva.id)} >
                                        <div className='box-reservas'>
                                            <img src={reserva.imagem} alt="" />
                                        </div>

                                        <span className={verReservas === 2 ? 'ajustar-span' : ''}>
                                            <h6>{reserva.name}</h6>
                                            <div>
                                                <p><b>Check In: </b>{reserva.checkIn}</p>
                                                <p><b>Check Out: </b>{reserva.checkOut}</p>
                                                <p><b>Convidados: </b>{reserva.guests}</p>
                                            </div>
                                            <b><p>{reserva.price}</p></b>
                                        </span>
                                    </div>
                                ))) : (
                                <h4>Sem reservas passadas</h4>
                            )}
                        </aside>
                    )}

                </section>
            </aside>
        </div>
    )
}