import { useState } from 'react';
import { Button, Layout, theme } from 'antd';
import MenuList from './menuList';

const {Header, Sider} = Layout;

import './dash.css'
import Logo from './logo';
import ToggleThemeButton from './ToggleThemeButton';
import {MenuUnfoldOutlined, MenuFoldOutlined} from '@ant-design/icons'

export default function DashboardVendor() {

    const [darkTheme, setDarkTheme] = useState(true);
    const  [collapsed, setCollapsed] = useState(false);
    const {
        token: {colorBgContainer},      
    } = theme.useToken();
    const toggleTheme = () => {
        setDarkTheme(!darkTheme);
    }

  return (
    <>
      <Layout>
        <Sider collapsed={collapsed}  collapsible trigger={null} theme={darkTheme? 'dark' : 'light'} className='sidebar'> 
            <Logo/>
            <MenuList darkTheme={darkTheme}/>
            <ToggleThemeButton 
                darkTheme={darkTheme} 
                toggleTheme={toggleTheme}
            />
        </Sider>
        <Layout>
            <Header style={{padding: 0, background: colorBgContainer}}>
                <Button 
                    type='text' 
                    className='toggle'
                    onClick={()=> setCollapsed(!collapsed)}
                    icon={collapsed ? <MenuUnfoldOutlined /> : 
                                      <MenuFoldOutlined/> }
                />
            </Header>
        </Layout>
      </Layout>
      <div>OI</div>
    </>
  );
}