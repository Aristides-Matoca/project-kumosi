import './navbar.css'
import React, { useState } from 'react'
import { Link } from "react-router-dom"
import { Collapse, Navbar, NavbarToggler, NavbarBrand, Nav, NavLink } from 'reactstrap'
import DropButton from '../dropbutton/dropbutton'
import kumosi0 from '../../img/logo/kumosi0.png'
import kumosi1 from '../../img/logo/kumosi1.png'

function Navbars({verNav}) {
    const [collapsed, setCollapsed] = useState(true)
    const toggleNavbar = () => setCollapsed(!collapsed)

    const isMobile = window.innerWidth <= 600
    const kumosiLogo = isMobile ? kumosi1 : kumosi0;

    return (
        <div className='div-navbar'>
            {isMobile ? (
                <Navbar color="faded" light fixed>
                    <NavbarBrand href="/" className="me-auto">
                        <img src={kumosiLogo} alt="" />
                    </NavbarBrand>

                    <NavbarToggler onClick={toggleNavbar} className="me-2" />
                    <Collapse isOpen={!collapsed} navbar className='navbar-collapse'>
                        <Nav navbar>
                            <Link to={"/"}>
                                <NavLink href="">Home</NavLink>
                            </Link>

                            <Link to={'/spaces'}>
                                <NavLink href="">Espaços</NavLink>
                            </Link>

                            <NavLink href="">Eventos</NavLink>

                            <Link to={"/about-us"}>
                                <NavLink href="">Sobre Nós</NavLink>
                            </Link>

                            <NavLink>
                                <button className='button-mobile-navbar'>Ser provedor</button>
                            </NavLink>

                            <NavLink>
                                <DropButton direction={'end'}/>
                            </NavLink>
                        </Nav>
                    </Collapse>
                </Navbar>
            ) : (
                <>
                    <section className='div-navbar-section1'>
                        <Link to={'/'}><img src={kumosiLogo} alt="" /></Link>
                    </section>

                    <section className='div-navbar-section2'>
                        <div className='navbar-section2-div1'>

                            <Link to={"/"} className={verNav === 1 ? 'navActive': ''}>Home</Link>

                            <Link to={'/spaces'} className={verNav === 2 ? 'navActive': ''}>Espaços</Link>
                            
                            <a href="">Eventos</a>

                            <Link to={"/about-us"} className={verNav === 4 ? 'navActive': ''}>Sobre Nós</Link>
                        </div>

                        <div className='navbar-section2-div2'>
                            <button className='button-provider'>Ser provedor</button>

                            <DropButton/>
                        </div>
                    </section>
                </>
            )}
        </div>
    );
}

export default Navbars;