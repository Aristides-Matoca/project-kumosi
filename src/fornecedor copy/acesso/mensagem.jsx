import React from 'react';
import axios from 'axios';
import video from '../ficheiros/video/video1.mp4'

import {
  MDBContainer,
  MDBRow,
  MDBCol,
}
from 'mdb-react-ui-kit';
import './css/login.css'


function MensagemVendor() {

  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('YOUR_API_ENDPOINT', {
        email,
        password,
      });

      // Handle success, e.g., redirect or set user state
      console.log('Login successful:', response.data);
    } catch (error) {
      // Handle error, e.g., show error message
      console.error('Login failed:', error.message);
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
        <div className="position-absolute top-0 start-0 w-0 h-0 m-0 p-0 bg-image shadow-1-strong" style={{ backgroundColor: 'rgba(0, 0, 0, 1)' }}></div>
        
        <MDBRow>

          <MDBCol md='8' className='text-center text-md-start d-flex flex-column justify-content-center position-relative'>

            <h5 className="my-5 display-3 fw-bold ls-tight px-3" style={{color: 'hsl(112, 81%, 95%)'}}>
                O nosso maior valor é a <br />
              <span style={{color: 'hsl(112, 60%, 66%)'}}>confiança</span>.
            </h5>

            <p className='px-4' style={{color: 'hsl(112, 70%, 90%)'}}>
                A equipa Kumosi entrará em contacto consigo, no prazo de 1 dia para agendarmos um encontro.
                Estamos entusiasmados em agendar um encontro consigo para 
                conhecermos mais sobre a sua empresa, explorar as instalações oferecidas, 
                discutir questões legais e compreender melhor as metas que deseja alcançar. 
                Este encontro será uma oportunidade valiosa para fortalecermos a parceria e 
                alinharmos nossos objetivos. Mal podemos esperar para discutir os detalhes na KUMOSI!  
            </p>

          </MDBCol>
        </MDBRow>
      </MDBContainer>
    </div>
    
  );

}

export default MensagemVendor;