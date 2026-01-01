import './spaces.css'
import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navbars from '../../components/navbar/navbar'
import SearchBar from '../../components/searchbar/searchbar'
import Recomendations from '../../components/espacos/recomendations'
import MeetingRoom from '../../components/espacos/meetingroom'
import ExcluisiveTables from '../../components/espacos/exclusivetables'
import Offices from '../../components/espacos/offices'
import Auditorium from '../../components/espacos/auditorium'
import Rodape from '../../components/footer/rodape'

export default function Spaces() {
    const [spaces, setSpaces] = useState([
        { id: 0, name: 'Recomendações' },
        { id: 1, name: 'Salas de Reuniões' },
        { id: 2, name: 'Mesas exclusivas' },
        { id: 3, name: 'Escritórios' },
        { id: 4, name: 'Auditórios' }
    ])

    //Selecionar o espaco de acordo com o que foi clicado na pagina inicial
    const location = useLocation()
    const { idSpace } = location.state || { idSpace: 0 }

    useEffect(() => {
        handleClick(idSpace)
    }, [idSpace])


    const [seeSpace, setSeeSpace] = useState(0)

    const handleClick = (value) => {
        if (value === 0)
            handleShow('Recomendations')

        else if (value === 1)
            handleShow('MeetingRoom')

        else if (value === 2)
            handleShow('ExcluisiveTables')

        else if (value === 3)
            handleShow('Offices')

        else
            handleShow('Auditorium')
        
        setSeeSpace(value)
        window.scrollTo(0, 0);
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

    //Função das rotas
    const [navs, setNavs] = useState({
        Recomendations: true,
        MeetingRoom: false,
        ExcluisiveTables: false,
        Offices: false,
        Auditorium: false
    })

    const handleShow = (nav) => {
        const newNavs = { ...navs }

        Object.keys(newNavs).forEach((key) => {
            newNavs[key] = key === nav;
        })
        setNavs(newNavs)
    }

    //Sempre que abrir a pagina, mostra o topo
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return (
        <div className='div0-spaces'>
            <nav className={navClass}>
                <Navbars verNav={2} />
            </nav>

            <main>
                <section className='sections-spaces'>
                    <aside className='aside1-section1-spaces'>
                        <h3>Encontre</h3>

                        {spaces.map((space, index) => (
                            <div 
                                onClick={() => handleClick(space.id)} 
                                className={seeSpace === index ? 'seeActive-div' : ''}
                                style={(spaces.length-1) === index ? {marginLeft: '-6%'} : {}}
                            >
                                <p className={seeSpace === index ? 'seeActive' : ''}>{space.name}</p>
                            </div>
                        ))}
                    </aside>

                    <aside>
                        <SearchBar />
                    </aside>
                </section>

                <section className='sections-spaces'>
                    {Object.entries(navs).map(([nav, show]) =>
                        show && (
                            <React.Fragment key={nav}>
                                {nav === 'Recomendations' && <Recomendations handleClick2={handleClick} />}
                                {nav === 'MeetingRoom' && <MeetingRoom />}
                                {nav === 'ExcluisiveTables' && <ExcluisiveTables />}
                                {nav === 'Offices' && <Offices />}                                
                                {nav === 'Auditorium' && <Auditorium />}
                            </React.Fragment>
                        )
                    )}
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