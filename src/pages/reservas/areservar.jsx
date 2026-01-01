import './areservar.css'
import { useState, useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../components/global-manag/authcontext';
import Navbars from '../../components/navbar/navbar';
import Modals from '../../components/modal/modals';
import Mapa from '../../components/mapa/maps';
import ModalImage from '../../components/modal/modal-image';
import ModalCarousel from '../../components/carousel/modal-carousel';
import ReservationForm from '../../components/component-reserva/reservetion-form';
import CalendarComponent from '../../components/component-reserva/calendar-component';
import Avaliacoes from '../../components/component-reserva/avaliacoes';
import { FaHeart, FaRegHeart } from "react-icons/fa"
import Image1 from '../../img/reservas/Image1.png'
import Image2 from '../../img/reservas/Image2.png'
import Image3 from '../../img/reservas/Image3.png'
import Image4 from '../../img/reservas/Image4.png'
import Image5 from '../../img/reservas/Image5.png'
import mapa from '../../img/reservas/mapa.png'
import e from 'cors';

export default function ReserveSpace() {
    const { user, isAuthenticated } = useAuth();

    //Coordenadas do espao
    const [centralPosition, setCentralPosition] = useState({
        lat: -8.923515921959584,
        lng: 13.182964924218576,
    });

    const [markPosition, setMarkPosition] = useState({
        lat: -8.923515921959584,
        lng: 13.182964924218576,
    });

    const [ofertas, setOfertas] = useState([
        { nome: 'Vista para a natureza' },
        { nome: 'Internet' },
        { nome: 'Computadores' },
        { nome: 'Câmeras de vigilância' },
        { nome: 'Ginário' },
        { nome: 'Cozinha' },
        { nome: 'Geladeira' },
        { nome: 'Máquina de lavar a louça' },
        { nome: 'Ar condicionado' },
        { nome: 'Animais de estimação' },
    ])

    const [qtdPagar, setQtdPagar] = useState([
        { pagar: 'Kz 7500 * 7 Dias', price: '$555' },
        { pagar: 'Desconto semanal', price: '-$28' },
        { pagar: 'Dispesa de limpeza', price: '$62' },
        { pagar: 'Dispesa de serviço', price: '$83' },
        { pagar: 'Taxas e preços de ocupação', price: '$29' },
        { pagar: 'Total', price: '$701' },
    ])

    const [regras, setRegras] = useState([
        {
            titulo: 'Regras do espaço', information: [
                { name: 'Chegar 1h mais cedo' },
                { name: 'Checkout: 10h da manhã' },
                { name: 'Confirmar o espaço' },
                { name: 'Não é recomendável a crianças -6 anos' },
                { name: 'Não é permitido animais de estimação' },
                { name: 'Não é permito festas' },
            ]
        },
        {
            titulo: 'Saúde e segurança', information: [
                { name: 'Primeiros socorros' },
                { name: 'Usar a máscara em caso de gripe' },
                { name: 'Alarme de incêndia' },
                { name: 'Alarme de fumo' },
                { name: 'Paga-se o material e uma taxa de 15% do material danificado.' },
            ]
        },
        {
            titulo: 'Politicas de cancelamento', information: [
                { name: 'Cancelamento grátis depois de n dias' },
            ]
        },
    ])

    //Pegar a quantidade de avaliacoes feitas no espaco
    const [qtdAvaliacoes, setQtdAvaliacaoes] = useState(0)

    const getQtdAvaliacoes = (qtd) => setQtdAvaliacaoes(qtd)

    //Pega os dias de inicio do fim da reserva do espaço
    const [dataInicio, setDataInicio] = useState(null)
    const [dataFim, setDataFim] = useState(null)
    const [guest, setGuest] = useState(1)
    const [verifydates, setVerifyDates] = useState(true)

    const takeDates = (date1, date2) => {
        setDataInicio(date1)
        setDataFim(date2)
    }
    const takeGuests = (guest) => setGuest(guest)

    //Recebe os dados da imagem que vem da outra page
    const location = useLocation()
    const { space, rate } = location.state || { space: null, rate: null }
    console.log(space)

    //Navega ate na pagina de Pagamentos e leva dos id do espaco
    const navigate = useNavigate()

    const navigateToPayment = () => {
        if (dataInicio === null || dataFim === null)
            setVerifyDates(false)

        else {
            navigate('/payment-form', { state: { space: space, user: user, dataInicio: dataInicio, dataFim: dataFim, guest: guest } })
            setVerifyDates(true)
        }
    }

    //UseEffect para que rediciona para as avaliacoes assim que for clicado em ver avaliacoes
    useEffect(() => {
        if (rate === true)
            goToAvaliacao()
    }, [rate])

    //Abrir o modal e mostra as imagens em tamanho maior e fecha o modal
    const [index, setIndex] = useState(0)
    const [isModalOpen, setModalOpen] = useState(false);

    const openModal = (value) => {
        setIndex(value);
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
    };

    //Apenas reserva e adiciona nos comentarios se tiver uma conta criada
    const [textModel, setTextModel] = useState('')

    //Abri e fecha o model
    const [openModals, setOpenModals] = useState(false)
    const goToModal1 = (value) => {
        if (value == 1) setTextModel('Tem de iniciar sessão na KUMOSI para fazer uma reserva')
        else setTextModel('Tem de iniciar sessão na KUMOSI para adicionar os favoritos')
        goToModal()
    }
    const goToModal = () => setOpenModals(!openModals)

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

    //Cria uma referencia para o link local da section de avaliacoes
    const avaliacaoRef = useRef(null);

    //Scroll Que leva para um link  local
    const goToAvaliacao = () => {
        if (avaliacaoRef.current) {
            avaliacaoRef.current.scrollIntoView({ behavior: 'smooth', });
        }
    }

    //Adicionar aos favoritos
    const [favorito, setFavorito] = useState(false)
    const addToFavorite = () => setFavorito(!favorito)

    //Sempre que abrir a pagina, mostra o topo
    const { pathname } = useLocation();

    useEffect(() => {
        if (rate === null)
            window.scrollTo(0, 0);
    }, [pathname, rate]);

    return (
        <div className='div0-ReserveSpace'>
            <nav className={navClass}>
                <Navbars verNav={0} />
            </nav>

            <main>
                <section>
                    <div className="image-container">
                        {space[0].imagens.slice(0, 5).map((image, index) => (
                            <img key={index} src={image.img} className={index === 0 ? 'large-image' : 'small-image'} onClick={() => openModal(index)} />
                        ))}
                    </div>

                    <ModalImage isOpen={isModalOpen} onClickClose={closeModal}>
                        <ModalCarousel index={index} imagens={space[0].imagens} />
                    </ModalImage>

                    <figure onClick={isAuthenticated ? addToFavorite : () => goToModal1(0)} className='fovorite-reserve'>
                        {favorito ? <FaHeart /> : <FaRegHeart />}
                    </figure>

                    <button className={`btn-seeImage ${space[0].imagens.length === 5 ? 'disable' : ''}`} onClick={() => openModal(5)}>Ver mais imagens</button>
                </section>

                <section>
                    <aside className='aside1-reserve'>
                        <h4>Onde você vai trabalhar</h4>

                        <div>
                            <img src={space[0].imagens[1].img} onClick={() => openModal(1)} />
                            <b><span style={{ fontSize: '18px' }}>Mesa de trabalho</span></b>
                            <span style={{ fontSize: '17px' }}>1 mesa de trabalho</span>
                        </div>
                    </aside>

                    <aside className='aside2-reserve'>
                        <h4>O que o espaço oferece</h4>
                        <div>
                            {ofertas.map(oferta => (
                                <p>{oferta.nome}</p>
                            ))}
                        </div>
                    </aside>
                </section>

                <section>
                    <aside className='aside3-reserve'>
                        <CalendarComponent takeDates={takeDates} />
                    </aside>

                    <Modals openModal={openModals} goToModal={goToModal} textModel={textModel} />
                    <aside className='aside4-reserve'>

                        <div className='div-titulo-reserve'>
                            <h5>Kz 7500/dia</h5>
                            <p onClick={goToAvaliacao}>{qtdAvaliacoes === 1 ? '1 Avaliação' : qtdAvaliacoes + ' Avaliações'}</p>
                        </div>

                        <div className='div-reservetion-form'>
                            <ReservationForm dataInicio={dataInicio} dataFim={dataFim} verifydates={verifydates} takeGuests={takeGuests} />
                        </div>

                        <div className='div-line-reserve'>
                            <hr /> <p>Quanto vai pagar</p> <hr />
                        </div>

                        <>
                            {qtdPagar.map((qtd, index) => (
                                <div className={`div-valores ${(qtdPagar.length - 1) === index ? 'div-total' : ''}`}>
                                    <p>{qtd.pagar}</p>
                                    <p>{qtd.price}</p>
                                </div>
                            ))}
                        </>
                        <button onClick={isAuthenticated ? navigateToPayment : () => goToModal1(1)}>Reservar</button>
                    </aside>
                </section>

                <section className='section4-reserva'>
                    <h4>Onde está localizado</h4>
                    <div className='reserva-mapa'>
                        <Mapa centralPosition={centralPosition} markPosition={markPosition} zoom={19} />
                    </div>
                    <p ref={avaliacaoRef}>{`${space[0].Address}, ${space[0].city}, ${space[0].country}`}</p>
                </section>

                <section className='section5-reserva'>
                    <h4>{qtdAvaliacoes === 1 ? '1 Avaliação' : qtdAvaliacoes + ' Avaliações'}</h4>

                    <aside>
                        <Avaliacoes getQtdAvaliacoes={getQtdAvaliacoes} />
                    </aside>
                </section>

                <section className='section6-reserva'>
                    <div>
                        <aside className='aside5-reserva'>
                            <img src={Image2} alt="" />
                        </aside>

                        <aside className='aside6-reserva'>
                            <h4><b>Fornecido Pela {space[0].provedor}</b></h4>
                            <p>Juntou-se em Janeiro de 2024</p>
                        </aside>
                    </div>

                    <b><p>{space[0].provedor} co-working space</p></b>

                    <p className='p0-reserva'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis, ullam! Veniam quasi, totam, alias repudiandae rem debitis iste sunt omnis placeat similique autem sint. Tempora nulla dolor soluta iusto distinctio.</p>

                    <p>Tempo de resposta: dentro de 24 horas</p>

                    <button>Contactar o provedor</button>
                </section>

                <section className='section7-reserva'>
                    <h4>O que precisa saber</h4>

                    <aside>
                        {regras.map(regra => (
                            <div>
                                <b><p>{regra.titulo}</p></b>

                                {regra.information.map(info => (
                                    <p>{info.name}</p>
                                ))}
                            </div>
                        ))}
                    </aside>
                </section>
            </main>
        </div>
    )
}