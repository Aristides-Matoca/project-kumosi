import './dropbutton.css'
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../global-manag/authcontext';
import { Dropdown, DropdownToggle, DropdownMenu, DropdownItem } from 'reactstrap';
import PropTypes from 'prop-types';
import User from '../../img/other/user-icon1.png'

function DropButton({ direction, ...args }) {
    const { user, logout, isAuthenticated } = useAuth();

    //Navega ate o get-start
    const navigate = useNavigate()

    const navigateToGetStart = (value) => {
        setTimeout(() => {
            navigate('/get-start', { state: { setTab: value }})
        }, 100);
    }

    //Vai na conta do user e mostra as espacos favoritos
    const navigateToFavorite = () => {
        setTimeout(() => {
            navigate('/user-normal', { state: { favorite: true } })
        }, 100);
    }

    //Terminar sessao e ir a home
    const logOut = () => {
        logout()
        setTimeout(() => {
            navigate('/')
        }, 1);
    }

    const [dropdownOpen, setDropdownOpen] = useState(false);

    const toggle = () => setDropdownOpen((prevState) => !prevState);
    //d-flex p-5 -> esta no classname da div
    return (
        <div className="d-flex">
            <Dropdown isOpen={dropdownOpen} toggle={toggle} direction={direction}>
                <DropdownToggle caret>
                    <img className='img-dropbutton' src={isAuthenticated ? User : User} alt="" />
                </DropdownToggle>
                {isAuthenticated ? (
                    <DropdownMenu {...args}>
                    <Link className='link-drop-itens' to={'/user-normal'}>Minha Conta</Link><br />
                        <Link className='link-drop-itens'>Notificações</Link><br />
                        <Link className='link-drop-itens' onClick={navigateToFavorite}>Favoritos</Link><br />
                        <DropdownItem divider />
                        <Link className='link-drop-itens'>Ajuda</Link><br />
                        <Link className='link-drop-itens' onClick={logOut}>Terminar sessão</Link><br />
                    </DropdownMenu>
                ) : (
                    <DropdownMenu {...args}>
                        <Link className='link-drop-itens' onClick={() => navigateToGetStart('2')}>Sign Up</Link><br />
                        <DropdownItem divider />
                        <Link className='link-drop-itens' onClick={() => navigateToGetStart('1')}>Login</Link>
                    </DropdownMenu>
                )}
            </Dropdown>
        </div>
    );
}

DropButton.propTypes = {
    direction: PropTypes.string,
};

export default DropButton;