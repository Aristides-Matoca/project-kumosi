import './App.css'
import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './components/global-manag/authcontext'
import Home from './pages/home/home'
import Spaces from './pages/spaces/spaces'
import SobreNos from './pages/sobrenos/sobrenos'
import Sessions from './pages/virtualroom/sessions'
import Searching from './pages/searching/searching'
import PaymentForm from './pages/payment/paymentform'
import ReserveSpace from './pages/reservas/areservar'
import GetStarting from './pages/getstarting/getstarting'
import UserNormal from './pages/usernormal/usernormal'
/*
import LoginVendor from './fornecedor/acesso/loginVendor'
import RegisterVendor from './fornecedor/acesso/registerVendor'
import MensagemVendor from './fornecedor/acesso/mensagem'
import VerificacaoVendor from './fornecedor/acesso/verificacao'
import Dashboard_ from './fornecedor/src/dash'
import LoadingScreen from './components/loading/loading-screen'
*/

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simule um tempo de carregamento
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);

  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path='/' element={<Home />}></Route>
          <Route path='/get-start' element={<GetStarting />} />
          <Route path='/about-us' element={<SobreNos />} />
          <Route path='/sessions' element={<Sessions />} />
          <Route path='/spaces' element={<Spaces />} />
          <Route path='/user-normal' element={<UserNormal />} />
          <Route path='/searching-spaces' element={<Searching />} />
          <Route path='/reserve-space' element={<ReserveSpace />} />
          <Route path='/payment-form' element={<PaymentForm />} />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
/*
      <Route path='/vendor/login' element={< LoginVendor />} />
      <Route path='/vendor/register' element={< RegisterVendor />} />
      <Route path='/vendor/mensagem' element={< MensagemVendor />} />
      <Route path='/vendor/verificacao' element={< VerificacaoVendor />} />
      <Route path='/vendor/dashboard' element={< Dashboard_ />} />
*/