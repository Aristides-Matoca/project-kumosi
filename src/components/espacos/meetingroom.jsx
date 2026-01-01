import './espacos.css'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../global-manag/authcontext';
import Modals from '../modal/modals';
import { FaHeart, FaRegHeart } from "react-icons/fa"
import Wooden from '../../img/other/picture-of-a-wooden.png'

export default function MeetingRoom() {
    const { user, isAuthenticated } = useAuth();
    
    const [escolha, setEscolha1] = useState([
        { id: 12345, favorito: false, imagem: Wooden, titulo: 'Coworking Space', name: 'Space Provider', price: 'Kz 15 000 / h' },
    ])

    const novoEscolha = Array(12).fill(escolha).flat();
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
    
    //Apenas adiciona nos favoritos se tiver uma conta criada
    const [textModel, setTextModel] = useState('Tem de iniciar sessão na KUMOSI para adicionar o espaço aos favoritos')

    //Abri e fecha o model
    const [openModal, setOpenModal] = useState(false)
    const goToModal = () => setOpenModal(!openModal)

    //Tem a ver com adicionar aos favoritos
    const addFavoritoRooms = (value) => {
        setNewEscolha((prevEscolha) => {

            return prevEscolha.map((item, index) => {
                if (index === value) {
                    return { ...item, favorito: !item.favorito };
                }
                return item;
            })
        })
    }

    return (
        <div className='div0-recomend'>
            <section>
                <aside className='titulos-recomend'>
                    <p>Salas de Reuniões</p>
                </aside>

                <Modals openModal={openModal} goToModal={goToModal} textModel={textModel} />
                <aside className='info-recomend'>
                    {newEscolha.map((es, index) => (
                        <section>
                            <figure onClick={isAuthenticated ? () => addFavoritoRooms(index) : goToModal}>{es.favorito ? <FaHeart /> : <FaRegHeart />}</figure>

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
                </aside>
            </section>
        </div>
    )
}