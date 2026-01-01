import './home.css'
import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import NavBars from '../../components/navbar/navbar'
import LinearDeterminate from '../../components/loading/progress'
import Carrossel from '../../components/carousel/carousel'
import SearchBar from '../../components/searchbar/searchbar'
import Services from '../../components/services/services'
import Services2 from '../../components/services/services2'
import Rodape from '../../components/footer/rodape'
import Exclusivo from '../../img/services/exclusivo.jpg'
import Officer from '../../img/services/Officer.jpg'
import Meeting from '../../img/services/meeting.png'
import Auditorio from '../../img/services/auditorio.jpg'

export default function Home() {
    const [escolha, setEscolha] = useState([
        { id: 1, imagem: Meeting, titulo: 'Salas de reuniões', info: 'Encontre aqui as melhores salas para suas reuniões, como todo tipo de conforto.' },
        { id: 2, imagem: Exclusivo, titulo: 'Mesas exclusivas', info: 'Mesas exclusivas para freelancers, startups e para empresas. Oferemos melhor conforto para si' },
        { id: 3, imagem: Officer, titulo: 'Escritórios', info: 'Escritórios equipados com todo conforto, estamos sempre pensando em si.' },
        { id: 4, imagem: Auditorio, titulo: 'Auditórios', info: 'Melhores autórios com todos os equipamentos necessários, os melhores para os seus workshops.' }
    ])

    //Para ir ate a pagina espacos, de acordo com o que ele procura
    const navigate = useNavigate()

    const navigateToSpaces = (value) => {
        if (value === 1)
            navigate('/spaces', { state: { idSpace: 1 } })

        else if (value === 2)
            navigate('/spaces', { state: { idSpace: 2 } })

        else if (value === 3)
            navigate('/spaces', { state: { idSpace: 3 } })

        else
            navigate('/spaces', { state: { idSpace: 4 } })
    }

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
        <div className='home'>
            <nav className={navClass}>
                <NavBars verNav={1} />
            </nav>

            <header className='headerHome'>
                <Carrossel className='carroHome' />
                <div className='search-home'>
                    <SearchBar />
                </div>
            </header>

            <main className='bodyHome'>

                <section className='section0-services'>
                    <Services />
                </section>

                <section className='section1-home'>
                    <div className='div1-section1'>
                        <p>De que está à procura?</p>
                    </div>

                    <div className='div2-section1' >
                        {escolha.map((es, index) => (
                            <section onClick={() => navigateToSpaces(es.id)} >
                                <div>
                                    <img src={es.imagem} alt="" />
                                </div>

                                <span>
                                    <b>{es.titulo}</b><br />
                                    {es.info}
                                </span>
                            </section>
                        ))}
                    </div>
                </section>

                <section className='section2-services2'>
                    <Services2 />
                </section>
            </main>

            <footer>
                <section className='section2-footer'>
                    <Rodape />
                </section>
            </footer>
        </div>
    )
}