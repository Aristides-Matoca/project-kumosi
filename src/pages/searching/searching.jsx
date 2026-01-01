import './searching.css'
import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../components/global-manag/authcontext';
import Modals from '../../components/modal/modals';
import Navbars from '../../components/navbar/navbar';
import Mapa from '../../components/mapa/maps';
import { FaHeart, FaRegHeart } from "react-icons/fa"
import Wooden from '../../img/other/picture-of-a-wooden.png'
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

export default function Searching() {
    const { isAuthenticated } = useAuth();
    
    //Pegar a localizacao actual do dispositivo
    const [centralPosition, setCentralPosition] = useState(null);

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    setCentralPosition({ lat: latitude, lng: longitude });
                },
                (error) => {
                    console.error('Erro ao pegar a localização do dispositivo:', error);
                }
            );
        } else {
            console.error('A geolocalização não é suportada por este browser.');
        }
    }, []);

    const [spaces, setSpaces] = useState([
        {id: 12345, name: 'Auditório ISPTEC', provedor: 'ISPTEC', tipo: 'Auditorio', price: '500.000 kzs/dia', favorito: false, Address: 'Talatona', city: 'Luanda', country: 'Angola', oferta: 'Wi-fi - Ar condicionado - Jardim...', imagens: [
            {img: Auditorio1},
            {img: Auditorio4},
            {img: Auditorio2},
            {img: Auditorio3},
            {img: Auditorio11},
            {img: MiniAuditorio1},
            {img: MiniAuditorio2},
        ]},

        {id: 12346, name: 'Mesas exlcusivas 1', provedor: 'Space Provider', tipo: 'Mesa exclusiva', price: '200.000 kzs/dia', favorito: false, Address: 'Av. 21 de janeiro', city: 'Luanda', country: 'Angola', oferta: 'Wi-fi - Cozinha - Refeitótio...', imagens: [
            {img: MesaExclusiva1},
            {img: MesaExclusiva2},
            {img: MesaExclusiva3},
            {img: MesaExclusiva4},
            {img: MesaExclusiva5},
            {img: MesaExclusiva6},
        ]},

        {id: 12347, name: 'Auditório 1', provedor: 'Space Provider', tipo: 'Auditorio', price: '400.000 kzs/dia', favorito: false, Address: 'Benfica', city: 'Luanda', country: 'Angola', oferta: 'Wi-fi - Ar condicionado - Refeitótio...', imagens: [
            {img: Auditorio6},
            {img: Auditorio7},
            {img: Auditorio8},
            {img: Auditorio9},
            {img: Auditorio10},
        ]},

        {id: 12348, name: 'Escritório 1', provedor: 'Space Provider', tipo: 'Escritorio', price: '100.000 kzs/dia', favorito: false, Address: 'Centro da cidade', city: 'Luanda', country: 'Angola', oferta: 'TV - Ar condicionado - Refeitótio...', imagens: [
            {img: Escritorio1},
            {img: Escritorio2},
            {img: Escritorio3},
            {img: LazerSpace1},
            {img: MesaExclusiva12},
        ]}
    ])

    const location = useLocation()
    const { country, city, category } = location.state || { country: null, city: null, category: null }

    const [pais, setPais] = useState('')
    const [cidade, setCidade] = useState('')
    const [space, setSpace] = useState('')

    useEffect(() => {
        if (country !== null) setPais(country)

        if (city !== null) setCidade(city)

        if (category !== null) {
            if (category === '1') setSpace('Sala de reuniao')

            else if (category === '2') setSpace('Mesa exclusiva')

            else if (category === '3') setSpace('Escritorio')

            else setSpace('Auditorio')
        }
    }, [country, city, category])

    const [escolha, setEscolha] = useState([
        { id: 12345, tipo: 'meeting', favorito: false, imagem: Wooden, titulo: 'Coworking Space', name: 'Space Provider', price: 'Kz 15 000/h', local: 'Luanda', oferta: 'Wi-fi - Ar condicionado - Refeitótio...' },
    ])

    const [newEscolha, setNewEscolha] = useState([])
    useEffect(() => {
        const escoFilter = spaces.filter(spa => spa.city === cidade && spa.tipo === space)
        const novaEscolha = Array(1).fill(escoFilter).flat();
        setNewEscolha(novaEscolha)
    }, [cidade, setNewEscolha])

    const [resultado, setResultado] = useState(0)

    useEffect(() => {
        if (newEscolha !== null)
            setResultado(newEscolha.length)
    }, [newEscolha, setResultado])

    //Navegar para a tela de reserva e levar informacoes da imagem
    const navigate = useNavigate()

    const navigatToReserve = (value) => {
        const space = spaces.filter(spa => spa.id === value)
        navigate('/reserve-space', { state: { space: space, rate: null } })
    }

    //Vai na reserva e mostra as avaliacoes
    const navigateToEvaluation = (value1, value2) => {
        const space = spaces.filter(spa => spa.id === value1)
        navigate('/reserve-space', { state: { space: space, rate: value2 } })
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

    //Escolhe se ordena por preco ou por convidados
    const [ordenar, setOrdenar] = useState(0)
    const handleOrdenar = (value) => setOrdenar(value)

    //Para o scroll da barra de navegacao
    const [scrolled, setScrolled] = useState(false);

    const handleScroll = () => {
        const offset = window.scrollY;
        if (offset > 100) {
            setScrolled(true);
        } else {
            setScrolled(false);
        }
    }

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        }
    }, [])

    const navClass = scrolled ? 'scrolled' : '';

    //Sempre que abrir a pagina, mostra o topo
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    
    return (
        <div className='div0-searching'>
            <nav className={navClass}>
                <Navbars verNav={0} />
            </nav>

            <main>
                <aside className='aside1-searching'>
                    <div>
                        <section className='section1-searching'>
                            <h5>{space} em {cidade}</h5>
                            <p>{resultado} resultados</p>
                        </section>

                        <section className='section2-searching'>
                            <button className={ordenar === 0 ? 'selectButton' : ''} onClick={() => handleOrdenar(0)}>Preço</button>

                            <button className={ordenar === 1 ? 'selectButton' : ''} onClick={() => handleOrdenar(1)}>Nº de convidados</button>

                            {/*
                                <button>Mais</button>
                            */}

                            <p>Ordenar por: <b style={{ color: '#4D7E3D' }}>{ordenar === 0 ? 'Preço' : 'Convidados'}</b></p>
                        </section>
                    </div>

                    <Modals openModal={openModal} goToModal={goToModal} textModel={textModel} />
                    <div className='div2-searching'>
                        {newEscolha.length !== 0 ? (
                            newEscolha.map((es, index) => (
                                <section>
                                    <aside className='aside1-div2-searching' onClick={() => navigatToReserve(es.id)}>
                                        <img src={es.imagens[0].img} alt="" />
                                    </aside>

                                    <aside className='aside2-div2-searching'>
                                        <div>
                                            <p onClick={() => navigatToReserve(es.id)}>
                                                <h5>{es.name}</h5>
                                                <span>{es.city}</span><br />
                                                <span>{es.oferta}</span>
                                            </p>

                                            <figure onClick={isAuthenticated ? () => addFavoritoRooms(index) : goToModal}>{es.favorito ? <FaHeart /> : <FaRegHeart />}</figure>
                                        </div>

                                        <div>
                                            <span className='see-avalia' onClick={() => navigateToEvaluation(es.id, true)}>
                                                Ver avaliações
                                            </span>

                                            <span><b>{es.price}</b></span>
                                        </div>
                                    </aside>
                                </section>
                            ))) : (
                            <h4>Não há {space} na cidade de {cidade}</h4>
                        )}
                    </div>
                </aside>

                <aside className='aside2-searching'>
                    <Mapa centralPosition={centralPosition} markPosition={null} zoom={15} />
                </aside>
            </main>
        </div>
    )
}