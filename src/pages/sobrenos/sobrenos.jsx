import './sobrenos.css'
import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import NavBars from '../../components/navbar/navbar'
import QuemSomos from '../../components/footer/quemsomos'
import AboutUs from '../../components/footer/aboutus'
import Rodape from '../../components/footer/rodape'

export default function SobreNos() {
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
        <div className='about-us'>
            <nav className={navClass}>
                <NavBars verNav={4} />
            </nav>

            <main>
                <section className='section1-main'>
                    <QuemSomos />
                    <AboutUs />
                </section>

                <section className='section2-main'>
                    <Rodape />
                </section>
            </main>
        </div>
    )
}