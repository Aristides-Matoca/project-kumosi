import './getstarting.css'
import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Nav, NavLink, TabPane, TabContent } from 'reactstrap'
import Login from '../../components/starting/login'
import SignUp from '../../components/starting/signup'
import Background from '../../videos/background-media.mp4'

export default function GetStarting() {
    const [activeTab, setActiveTab] = useState('1')

    const location = useLocation();
    const { setTab } = location.state || { setTab: '1' }

    useEffect(() => {
        if(setTab === '2') setActiveTab('2')
    }, [setTab, setActiveTab])

    const toggleTab = tab => {
        if (activeTab !== tab) setActiveTab(tab)
    }

    const registerState = () => {
        setActiveTab('2')
    }

    return (
        <div className='getstarting'>
            <video className='background-video' src={Background} autoPlay loop muted />

            <div className='titulo-starting'>
                <h1>KUMOSI</h1>
                <span>Revolucionamos a sua forma de trabalhar</span>
            </div>

            <aside>
                <Nav tabs justified>
                    <NavLink className={activeTab === '1' ? 'active' : 'dasactive'} onClick={() => toggleTab('1')}>Iniciar sessão</NavLink>

                    <NavLink className={activeTab === '2' ? 'active' : 'dasactive'} onClick={() => toggleTab('2')}>Criar conta</NavLink>
                </Nav>

                <TabContent activeTab={activeTab}>
                    <TabPane tabId="1">
                        <section>
                            <Login registerState={registerState} />
                        </section>
                    </TabPane>

                    <TabPane tabId="2">
                        <SignUp/>
                    </TabPane>
                </TabContent>
            </aside>
        </div>
    )
} 