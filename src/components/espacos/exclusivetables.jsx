import './espacos.css'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../global-manag/authcontext';
import Modals from '../modal/modals';
import { FaHeart, FaRegHeart } from "react-icons/fa"
import MesaExclusiva1 from '../../img/co-working/mesas-exclusivas/Mesa-exclusiva1.jpg'
import MesaExclusiva2 from '../../img/co-working/mesas-exclusivas/Mesa-exclusiva2.jpg'
import MesaExclusiva3 from '../../img/co-working/mesas-exclusivas/Mesa-exclusiva3.jpg'
import MesaExclusiva4 from '../../img/co-working/mesas-exclusivas/Mesa-exclusiva4.jpg'
import MesaExclusiva5 from '../../img/co-working/mesas-exclusivas/Mesa-exclusiva5.jpg'
import MesaExclusiva6 from '../../img/co-working/mesas-exclusivas/Mesa-exclusiva6.jpg'
import MesaExclusiva12 from '../../img/co-working/mesas-exclusivas/Mesa-exclusiva12.jpg'
import LazerSpace1 from '../../img/co-working/mesas-exclusivas/lazer-space1.jpg'
import Escritorio1 from '../../img/co-working/escritorios/escritorio-1.jpg'
import Escritorio3 from '../../img/co-working/escritorios/escritorio-3.jpg'

export default function ExcluisiveTables() {
    const { isAuthenticated } = useAuth();

    const [rooms, setRooms] = useState([
        {id: 12346, name: 'Mesas exlcusivas 1', provedor: 'Space Provider', tipo: 'Mesa exclusiva', price: '200.000 kzs/dia', favorito: false, Address: 'Benfica', city: 'Luanda', country: 'Angola', imagens: [
            {img: MesaExclusiva1},
            {img: MesaExclusiva2},
            {img: MesaExclusiva3},
            {img: MesaExclusiva4},
            {img: MesaExclusiva5},
            {img: MesaExclusiva6},
        ]},

        {id: 12348, name: 'Mesas exlcusivas 2', provedor: 'Space Provider', tipo: 'Mesa exclusiva', price: '100.000 kzs/dia', favorito: false, Address: 'Kilamba', city: 'Luanda', country: 'Angola', imagens: [
            {img: Escritorio3},
            {img: MesaExclusiva5},
            {img: Escritorio1},
            {img: LazerSpace1},
            {img: MesaExclusiva12},
        ]}
    ])

    const novoEscolha = Array(2).fill(rooms).flat();
    const [newEscolha, setNewEscolha] = useState(novoEscolha)

    //Navegar para a tela de reserva e levar informacoes da imagem
    const navigate = useNavigate()

    const navigatToReserve = (value) => {
        const space = rooms.filter(room => room.id === value)
        navigate('/reserve-space', { state: { idImage: space, rate: null } })
    }

    //Vai na reserva e mostra as avaliacoes
    const navigateToEvaluation = (value1, value2) => {
        const space = rooms.filter(room => room.id === value1)
        navigate('/reserve-space', { state: { idImage: space, rate: value2 } })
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
                    <p>Mesas exclusivas</p>
                </aside>

                <Modals openModal={openModal} goToModal={goToModal} textModel={textModel} />
                <aside className='info-recomend'>
                    {newEscolha.map((es, index) => (
                        <section>
                            <figure onClick={isAuthenticated ? () => addFavoritoRooms(index) : goToModal}>{es.favorito ? <FaHeart /> : <FaRegHeart />}</figure>

                            <div onClick={() => navigatToReserve(es.id)}>
                                <img src={index > 1 ? es.imagens[0].img : es.imagens[0].img} alt="" />
                            </div>

                            <aside>
                                <p onClick={() => navigatToReserve(es.id)}>
                                    <b>{es.name}</b><br />
                                    {es.provider}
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