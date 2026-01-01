import React from 'react';
import axios from 'axios';
import video from '../ficheiros/video/video1.mp4';
import { useNavigate } from 'react-router-dom';

import {
  MDBBtn,
  MDBContainer,
  MDBRow,
  MDBCol,
  MDBCard,
  MDBCardBody,
  MDBInput,
}
from 'mdb-react-ui-kit';
import './css/login.css'


function RegisterVendor() {

  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [nome, setNome] = React.useState('');
  const [apelido, setApelido] = React.useState('');

  const history = useNavigate();

  const handleButtonClick = async () => {
    // Navigate to the specified URL
    try {
      const response = await axios.post('http://localhost:3000/api/fornecedor/register', {
        nome,
        apelido,
        email,
        password,
      });

      console.log('Registration successful:', response.data);
      history("/vendor/mensagem");

      // Redirect or show a success message as needed
    } catch (error) {
      console.error('Registration failed:', error.message);
      // Handle registration failure, show an error message, etc.
    }
  };

  return (
    <div className='m-0 p-0 text-center' style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)'}}>
      
      <MDBContainer className='m-0 p-0'>
        {/* Video Background */}
      <video autoPlay loop muted className="position-absolute top-0 start-0 w-100 h-100" style={{ objectFit: 'cover' }}>
        <source src={video} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

        {/* Mask */}
        <div className="position-absolute top-0 start-0 w-0 h-0 m-0 p-0" style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}></div>
        
        <MDBRow>

          <MDBCol md='6' className='text-center text-md-start d-flex flex-column justify-content-center position-relative'>

            <h1 className="my-5 display-3 fw-bold ls-tight px-3" style={{color: 'hsl(218, 81%, 95%)'}}>
              A melhor solução <br />
              <span style={{color: 'hsl(112, 60%, 66%)'}}>para o seu negócio</span>
            </h1>

            <p className='px-4' style={{color: 'hsl(218, 81%, 85%)'}}>
              Preocupamo-nos com o bem-estar de todos os nossos parceiros e clientes. 

            </p>

          </MDBCol>

          <MDBCol md='6' className='position-relative'>
            <MDBCard className='bg-glass py-3 w-0 h-0'>
              <h3 className='d-flex justify-content-start'>Criar Conta</h3>
              <MDBCardBody className='p-2'>
              <h5 htmlFor='form3' className='my-3 d-flex justify-content-start'>Nome</h5>
                <MDBInput
                  id='form3'
                  type='text'
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder='Digite o seu nome'
                  labelClass='form-label me-3'
                />
                <h5 htmlFor='form3' className='my-3 d-flex justify-content-start'>Apelido</h5>
                <MDBInput
                  id='form3'
                  type='text'
                  value={apelido}
                  onChange={(e) => setApelido(e.target.value)}
                  placeholder='Digite o seu apelido'
                  labelClass='form-label me-3'
                />
              <h5 htmlFor='form3' className='my-3 d-flex justify-content-start'>Email</h5>
                <MDBInput
                  id='form3'
                  type='email'
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder='Digite o email'
                  labelClass='form-label me-3'
                />

                <h5 htmlFor='form4' className='my-3 d-flex justify-content-start'>Password</h5>
                <MDBInput
                  id='form4'
                  type='password'
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder='Digite a password'
                  labelClass='form-label me-3'
                />

                <MDBBtn className='w-100 mt-4' size='md' onClick={handleButtonClick}>
                  Criar Conta
                </MDBBtn>
                
                <p className="mt-2 d-flex">Tem conta? <span> <a className="text-blue fw-bold">Entrar na conta</a> </span></p>
              </MDBCardBody>
            </MDBCard>
          </MDBCol>
        </MDBRow>
      </MDBContainer>
    </div>
    
  );

}

export default RegisterVendor;