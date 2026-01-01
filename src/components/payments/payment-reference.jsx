import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { format } from 'date-fns';
import jsPDF from 'jspdf'
import './PaymentMethods.css';

const PaymentReference = ({ space, user, dataInicio, dataFim, guest }) => {
    const navigate = useNavigate()
    const goToHome = () => navigate('/')

    const generatePDF = () => {
        const doc = new jsPDF();
        doc.setFontSize(13);

        doc.text('Informações da reserva', 10, 10);
        doc.text('Informações do cliente', 10, 27);
        doc.text('Informações do espaço', 10, 77);
        doc.text('Informações da reserva', 10,127);
        doc.text('Tem no máximo 12h para fazer o pagamento do espaço', 10,200);

        const userInfo = [
            { label: 'Nome', value: `${user.name} ${user.apelido}` },
            { label: 'Email', value: user.email },
            { label: 'Contacto', value: user.phone }
        ];

        userInfo.forEach((item, index) => {
            const linePosition = 40 + (10 * index);
            doc.text(`${item.label}: ${item.value}`, 10, linePosition);
        });

        const spaceInfo = [
            { label: 'Nome', value: space[0].name },
            { label: 'Tipo', value: space[0].tipo },
            { label: 'Provedor', value: space[0].provedor }
        ];

        spaceInfo.forEach((item, index) => {
            const linePosition = 90 + (10 * index);
            doc.text(`${item.label}: ${item.value}`, 10, linePosition);
        });

        const reservaInfo = [
            { label: 'Referência', value: '876543219' },
            { label: 'Preço', value: '$750' },
            { label: 'Check-In', value: format(dataInicio, 'yyyy-MM-dd') },
            { label: 'Check-Out', value: format(dataFim, 'yyyy-MM-dd') },
            { label: 'Convidados', value: guest },
        ];

        reservaInfo.forEach((item, index) => {
            const linePosition = 140 + (10 * index);
            doc.text(`${item.label}: ${item.value}`, 10, linePosition);
        });

        // Save the created PDF
        doc.save('informacoes-reserva.pdf');
    };

    return (
        <div className="payment-reference-container">
            <h2>Informações da reserva</h2>

            <div className="reference-options">
                <h4>Informações do cliente</h4>
                <div>
                    <p>Nome</p>
                    <p>{`${user !== null ? user.name : ''} ${user!== null ? user.apelido : ''}`}</p>
                </div>

                <div>
                    <p>Email</p>
                    <p>{user !== null ? user.email : ''}</p>
                </div>

                <div>
                    <p>Contacto</p>
                    <p>{user !== null ? user.phone : ''}</p>
                </div>
            </div>

            <div className="reference-options">
                <h4>Informações do espaço</h4>
                <div>
                    <p>Nome</p>
                    <p>{space !== null ? space[0].name : ''}</p>
                </div>

                <div>
                    <p>Tipo</p>
                    <p>{space !== null ? space[0].tipo : ''}</p>
                </div>

                <div>
                    <p>Provedor</p>
                    <p>{space !== null ? space[0].provedor : ''}</p>
                </div>
            </div>

            <div className="reference-options">
                <h4>Informações da Reserva</h4>
                <div>
                    <p>Referencia</p>
                    <p>876543219</p>
                </div>

                <div>
                    <p>Preço</p>
                    <p>$750</p>
                </div>

                <div>
                    <p>Check-In</p>
                    <p>{format(dataInicio, 'yyyy-MM-dd')}</p>
                </div>

                <div>
                    <p>Check-Out</p>
                    <p>{format(dataFim, 'yyyy-MM-dd')}</p>
                </div>

                <div>
                    <p>Convidados</p>
                    <p>{guest}</p>
                </div>
            </div>

            <div className="actions">
                <button className="secondary" onClick={goToHome}>Terminar</button>
                <button className="primary" onClick={generatePDF}>Baixar em PDF</button>
            </div>
            <h5>Tem no máximo 12h para fazer o pagamento do espaço</h5>
        </div>
    );
}

export default PaymentReference;