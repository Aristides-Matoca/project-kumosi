import './espacos.css'
import { useState, useEffect } from 'react'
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
import MesaExclusiva1 from '../../img/co-working/mesas-exclusivas/Mesa-exclusiva1.jpg'
import MesaExclusiva2 from '../../img/co-working/mesas-exclusivas/Mesa-exclusiva2.jpg'
import MesaExclusiva3 from '../../img/co-working/mesas-exclusivas/Mesa-exclusiva3.jpg'
import MesaExclusiva4 from '../../img/co-working/mesas-exclusivas/Mesa-exclusiva4.jpg'
import MesaExclusiva5 from '../../img/co-working/mesas-exclusivas/Mesa-exclusiva5.jpg'
import MesaExclusiva6 from '../../img/co-working/mesas-exclusivas/Mesa-exclusiva6.jpg'
import MesaExclusiva12 from '../../img/co-working/mesas-exclusivas/Mesa-exclusiva12.jpg'
import LazerSpace1 from '../../img/co-working/mesas-exclusivas/lazer-space1.jpg'
import Escritorio1 from '../../img/co-working/escritorios/escritorio-1.jpg'
import Escritorio2 from '../../img/co-working/escritorios/escritorio-2.jpg'
import Escritorio3 from '../../img/co-working/escritorios/escritorio-3.jpg'

export default function Recomendations({ handleClick2 }) {
    const { isAuthenticated } = useAuth();

    const [recomends, setRecomends] = useState([
        {id: 12345, name: 'Auditório ISPTEC', provedor: 'ISPTEC', tipo: 'Auditorio', price: '500.000 kzs/dia', favorito: false, Address: 'Talatona', city: 'Luanda', country: 'Angola', imagens: [
            {img: Auditorio1},
            {img: Auditorio4},
            {img: Auditorio2},
            {img: Auditorio3},
            {img: Auditorio11},
            {img: MiniAuditorio1},
            {img: MiniAuditorio2},
        ]},

        {id: 12346, name: 'Mesas exlcusivas 1', provedor: 'Space Provider', tipo: 'Mesa exclusiva', price: '200.000 kzs/dia', favorito: false, Address: 'Av. 21 de janeiro', city: 'Luanda', country: 'Angola', imagens: [
            {img: MesaExclusiva1},
            {img: MesaExclusiva2},
            {img: MesaExclusiva3},
            {img: MesaExclusiva4},
            {img: MesaExclusiva5},
            {img: MesaExclusiva6},
        ]},

        {id: 12347, name: 'Auditório 1', provedor: 'Space Provider', tipo: 'Auditorio', price: '400.000 kzs/dia', favorito: false, Address: 'Benfica', city: 'Luanda', country: 'Angola', imagens: [
            {img: Auditorio6},
            {img: Auditorio7},
            {img: Auditorio8},
            {img: Auditorio9},
            {img: Auditorio10},
        ]},

        {id: 12348, name: 'Escritório 1', provedor: 'Space Provider', tipo: 'Escritorio', price: '100.000 kzs/dia', favorito: false, Address: 'Centro da cidade', city: 'Luanda', country: 'Angola', imagens: [
            {img: Escritorio1},
            {img: Escritorio2},
            {img: Escritorio3},
            {img: LazerSpace1},
            {img: MesaExclusiva12},
        ]}
    ])

    const novoEscolha1 = Array(2).fill(recomends).flat();
    const novoEscolha2 = Array(1).fill(recomends).flat();
    const [newEscolha2, setNewEscolha2] = useState(novoEscolha2)

    const [curtidos, setCurtidos] = useState([
        { titulo: 'Salas de Reuniões', space: newEscolha2 },
        { titulo: 'Mesas exclusivas', space: newEscolha2 },
        { titulo: 'Escritórios', space: newEscolha2 },
        { titulo: 'Auditórios', space: newEscolha2 },
    ])

    //Tem a ver com o ver mais e ver menos
    const [verMais, setVerMais] = useState(true)
    const handleClick = () => setVerMais(!verMais)
    const [newEscolha, setNewEscolha] = useState([])

    useEffect(() => {
        if (verMais) {
            const selected = novoEscolha1.slice(0, 4);
            setNewEscolha(selected)
        }
        else {
            setNewEscolha(novoEscolha1)
        }
    }, [verMais])

    //Navegar para a tela de reserva e levar informacoes da imagem
    const navigate = useNavigate()

    const navigatToReserve = (value) => {
        const space = recomends.filter(recomend => recomend.id === value)
        navigate('/reserve-space', { state: { space: space, rate: null } })
    }

    //Vai na reserva e mostra as avaliacoes
    const navigateToEvaluation = (value1, value2) => {
        const space = recomends.filter(recomend => recomend.id === value1)
        navigate('/reserve-space', { state: { space: space, rate: value2 } })
    }

    //Apenas adiciona nos favoritos se tiver uma conta criada
    const [textModel, setTextModel] = useState('Tem de iniciar sessão na KUMOSI para adicionar o espaço aos favoritos')

    //Abri e fecha o model
    const [openModal, setOpenModal] = useState(false)
    const goToModal = () => setOpenModal(!openModal)

    //Tem a ver com adicionar aos favoritos
    const addFavoritoProximo = (value) => {
        setNewEscolha((prevEscolha) => {

            return prevEscolha.map((item, index) => {
                if (index === value) {
                    return { ...item, favorito: !item.favorito };
                }
                return item;
            })
        })
    }

    const addFavoritoCurtidos = (value, titulo) => {
        const posicao = curtidos.findIndex(curtido => curtido.titulo == titulo)

        setNewEscolha2((prevEscolha) => {

            return prevEscolha.map((item, index) => {
                if (index === value) {
                    return { ...item, favorito: !item.favorito };
                }
                return item;
            })
        })
        curtidos[posicao].space = newEscolha2
        setCurtidos(curtidos)
    }


    return (
        <div className='div0-recomend'>
            <section>
                <h4>Espaços próximos de si</h4>
                <aside className='titulos-recomend'>
                    {/*
                        <p>Salas de Reuniões</p>
                        <p className='vermais-p'>Ver mais</p>
                    */}
                </aside>

                <Modals openModal={openModal} goToModal={goToModal} textModel={textModel} />
                <aside className='info-recomend'>
                    {newEscolha.map((es, index) => (
                        <section>
                            <figure onClick={isAuthenticated ? () => addFavoritoProximo(index) : goToModal}>{es.favorito ? <FaHeart /> : <FaRegHeart />}</figure>

                            <div onClick={() => navigatToReserve(es.id)}>
                                <img src={index > 3 ? es.imagens[1].img : es.imagens[0].img} alt="" />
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

                <button className='vermais-button' onClick={() => handleClick()} style={novoEscolha1.length === 4 ? {visibility: 'hidden'} : {}}>
                    {verMais ? 'Ver Mais' : 'Ver Menos'}
                </button>
            </section>

            <section>
                <h4>Espaços mais curtidos</h4>

                {curtidos.map((curtido, index) => (
                    <>
                        <aside className='titulos-recomend'>
                            <p>{curtido.titulo}</p>
                            <p className='vermais-p' onClick={() => handleClick2(index + 1)}>Ver mais</p>
                        </aside>

                        <aside className='info-recomend'>
                            {curtido.space.map((es, index) => (
                                <section>
                                    <figure onClick={() => addFavoritoCurtidos(index, curtido.titulo)} style={{ visibility: 'hidden' }}>{es.favorito ? <FaHeart /> : <FaRegHeart />}</figure>

                                    <div onClick={() => navigatToReserve(es.id)}>
                                        <img src={curtido.titulo === 'Salas de Reuniões' ? es.imagens[2].img : es.imagens[3].img} alt="" />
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
                    </>
                ))}
            </section>
        </div>
    )
}