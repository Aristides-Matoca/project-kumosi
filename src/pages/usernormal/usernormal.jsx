import './usernormal.css'
import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useAuth } from '../../components/global-manag/authcontext';
import Navbars from '../../components/navbar/navbar'
import UserAccount from '../../components/useraccount/useraccount'
import EditProfile from '../../components/useraccount/editprofile'
import UserMNRF from '../../components/user-m-n-fav/user-mnrf'

export default function UserNormal() {
    const { user } = useAuth();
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
        MinhaConta: true,
        EditarPerfil: false,
    })

    const handleShow = (nav) => {
        const newNavs = { ...navs }

        Object.keys(newNavs).forEach((key) => {
            newNavs[key] = key === nav;
        })
        setNavs(newNavs)
    }

    const location = useLocation()
    const { favorite } = location.state || { favorite: false }

    //Sempre que abrir a pagina, mostra o topo
    const { pathname } = useLocation();

    useEffect(() => {
        if (favorite === false)
            window.scrollTo(0, 0);
    }, [pathname]);

    return (
        <div className='div0-usernormal'>

            <nav className={navClass}>
                <Navbars verNav={0} />
            </nav>

            <header>
                <h3>Conta</h3>
            </header>

            <main>
                <section>
                    {Object.entries(navs).map(([nav, show]) =>
                        show && (
                            <React.Fragment key={nav}>
                                {nav === 'MinhaConta' &&
                                    <>
                                        <UserAccount handleShow={handleShow} user={user} />
                                        <UserMNRF favorite={favorite} user={user} />
                                    </>
                                }
                                {nav === 'EditarPerfil' && <EditProfile handleShow={handleShow} user={user} />}
                            </React.Fragment>
                        )
                    )}
                </section>
            </main>
        </div>
    )
}