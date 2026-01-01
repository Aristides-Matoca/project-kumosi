import React from 'react';
import axios from 'axios';
import video from '../ficheiros/video/video1.mp4'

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


function VerificacaoVendor() {

  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  const handleSendOTP = async () => {
    try {
      await axios.post('/api/send-otp', { email });
      console.log('OTP sent successfully');
    } catch (error) {
      console.error('Failed to send OTP:', error.message);
    }
  };

  const handleVerification = async () => {
    try {
      await axios.post('/api/verify-otp', { email, otp: verificationCode });
      console.log('Verification successful');
      // Handle success, e.g., redirect to the next page
    } catch (error) {
      console.error('Verification failed:', error.message);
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

          <h1 className="my-5 display-3 fw-bold ls-tight px-3" style={{color: 'hsl(112, 81%, 95%)'}}>
            A melhor solução <br />
            <span style={{color: 'hsl(112, 60%, 66%)'}}>para o seu negócio</span>
          </h1>

          <p className='px-4' style={{color: 'hsl(112, 81%, 85%)'}}>
            Preocupamo-nos com o bem-estar de todos os nossos parceiros e clientes. 

          </p>

        </MDBCol>

          <MDBCol md='6' className='position-relative'>
            <MDBCard className='bg-glass py-5 w-10'>
              <h3 className='d-flex justify-content-start'>Verificação OTP</h3>
              <MDBCardBody className='p-2'>
                <h6 htmlFor='form3' className='mb-2 d-flex justify-content-start'>Email</h6>
                <MDBInput
                  id='form3'
                  type='email'
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder='Digite o email'
                  labelClass='form-label me-3'
                />

                <h6 htmlFor='form4' className='mb-2 mt-4 d-flex justify-content-start'>Código de Verificação</h6>
                <MDBInput
                  id='form4'
                  type='text'
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder='Digite o código de verificação'
                  labelClass='form-label me-3'
                />

                <MDBBtn className='w-100 mt-4' size='md'>
                  Verificar
                </MDBBtn>
                
                <p className="small pt-4 pb-lg-2 d-flex">Código expira em tempo s.</p>
                <p className="mb-0 my-0 d-flex">Ainda não recebeu?  <a href="#!" className="text-blue fw-bold">Reenviar código de verificação. </a></p>
              </MDBCardBody>
            </MDBCard>
          </MDBCol>
        </MDBRow>
      </MDBContainer>
    </div>
    
  );

}

export default VerificacaoVendor;