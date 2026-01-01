import './espacos.css'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../global-manag/authcontext';
import Modals from '../modal/modals';
import { FaHeart, FaRegHeart } from "react-icons/fa"
import Auditorio1 from '../../img/co-working/auditorios/Auditorio-1.jpg'
import Auditorio2 from '../../img/co-working/auditorios/Auditorio-2.jpg'
import Auditorio3 from '../../img/co-working/auditorios/Auditorio-3.jpg'
import Auditorio4 from '../../img/co-working/auditorios/Auditorio-4.jpg'
import Auditorio11 from '../../img/co-working/auditorios/Auditorio-11.jpg'
import MiniAuditorio1 from '../../img/co-working/auditorios/Mini-auditorio1.jpg'
import MiniAuditorio2 from '../../img/co-working/auditorios/Mini-auditorio2.jpg'
import Auditorio6 from '../../img/co-working/auditorios/Auditorio-6.jpg'
import Auditorio7 from '../../img/co-working/auditorios/Auditorio-7.jpg'
import Auditorio8 from '../../img/co-working/auditorios/Auditorio-8.jpg'
import Auditorio9 from '../../img/co-working/auditorios/Auditorio-9.jpg'
import Auditorio10 from '../../img/co-working/auditorios/Auditorio-10.jpg'
export default function Auditorium() {
    const { isAuthenticated } = useAuth();

    const [auditorios, setAuditorios] = useState([
        {id: 12345, name: 'Auditório ISPTEC', provedor: 'ISPTEC', tipo: 'Auditorio', price: '500.000 kzs/dia', favorito: false, Address: 'Talatona', city: 'Luanda', country: 'Angola', imagens: [
            {img: Auditorio1},
            {img: Auditorio4},
            {img: Auditorio2},
            {img: Auditorio3},
            {img: Auditorio11},
            {img: MiniAuditorio1},
            {img: MiniAuditorio2},
        ]},

        {id: 12346, name: 'Auditório 1', provedor: 'Space Provider', tipo: 'Auditorio', price: '400.000 kzs/dia', favorito: false, Address: 'Morro Bento', city: 'Luanda', country: 'Angola', imagens: [
            {img: Auditorio6},
            {img: Auditorio7},
            {img: Auditorio8},
            {img: Auditorio9},
            {img: Auditorio10},
        ]},
    ])

    const novoEscolha = Array(2).fill(auditorios).flat();
    const [newEscolha, setNewEscolha] = useState(novoEscolha)

    //Navegar para a tela de reserva e levar informacoes da imagem
    const navigate = useNavigate()

    const navigatToReserve = (value) => {
        const space = auditorios.filter(auditorio => auditorio.id === value)
        navigate('/reserve-space', { state: { idImage: space, rate: null } })
    }

    //Vai na reserva e mostra as avaliacoes
    const navigateToEvaluation = (value1, value2) => {
        const space = auditorios.filter(auditorio => auditorio.id === value1)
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
                    <p>Auditórios</p>
                </aside>

                <Modals openModal={openModal} goToModal={goToModal} textModel={textModel} />
                <aside className='info-recomend'>
                    {newEscolha.map((es, index) => (
                        <section>
                            <figure onClick={isAuthenticated ? () => addFavoritoRooms(index) : goToModal}>{es.favorito ? <FaHeart /> : <FaRegHeart />}</figure>

                            <div onClick={() => navigatToReserve(es.id)}>
                                <img src={index > 1 ? es.imagens[0].img : es.imagens[1].img} alt="" />
                            </div>

                            <aside>
                                <p onClick={() => navigatToReserve(es.id)}>
                                    <b>{es.name}</b><br />
                                    {es.provedor}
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