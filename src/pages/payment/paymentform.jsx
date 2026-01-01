import './payment.css'
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbars from '../../components/navbar/navbar';
import PaymentMethods from '../../components/payments/paymentmethod';
import PaymentReference from '../../components/payments/payment-reference';

function PaymentForm() {
    const location = useLocation()
    const { space, user, dataInicio, dataFim, guest } = location.state || { space: null, user: null, dataInicio: null, dataFim: null, guest: null }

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
        Metodo: true,
        Reference: false,
    })

    const handleShow = (nav) => {
        const newNavs = { ...navs }

        Object.keys(newNavs).forEach((key) => {
            newNavs[key] = key === nav;
        })
        setNavs(newNavs)
    }

    return (
        <div className='div0-payment'>
            <nav className={navClass}>
                <Navbars verNav={0} />
            </nav>

            <main>
                {Object.entries(navs).map(([nav, show]) =>
                    show && (
                        <React.Fragment key={nav}>
                            {nav === 'Metodo' && <PaymentMethods handleShow={handleShow} />}
                            {nav === 'Reference' && <PaymentReference space={space} user={user} dataInicio={dataInicio} dataFim={dataFim} guest={guest} />}
                        </React.Fragment>
                    )
                )}
            </main>
        </div>
    );
}

export default PaymentForm;