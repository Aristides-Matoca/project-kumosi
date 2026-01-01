import React, { useState } from 'react';
import './PaymentMethods.css';
import Multicaixa from '../../img/payments/multicaixa.png'
import Unitel from '../../img/payments/unitel-money.png'
import PayPay from '../../img/payments/pay-pay.jpg'
import BaiPaga from '../../img/payments/Bai-paga.png'
import PayPal from '../../img/payments/Paypal.png'
import VisaMaster from '../../img/payments/Visa-mastercard.jpg'

const PaymentMethods = ({ handleShow }) => {
    const [metodos, setMetodos] = useState([
        { logo: Multicaixa, nome: 'Referência' },
        { logo: Unitel, nome: 'Unitel Money' },
        { logo: PayPay, nome: 'Pay Pay' },
        { logo: BaiPaga, nome: 'BAI Paga' },
        { logo: PayPal, nome: 'PayPal' },
        { logo: VisaMaster, nome: 'VISA Mastercard' },
    ])

    const [metodoSelecionado, setMetodoSelecionado] = useState(null)
    const SelecionarMetodo = (index) => setMetodoSelecionado(index)

    const handleBack = () => {
        window.history.back();
    };

    const handlePagar = () => {
        if (metodoSelecionado === 0)
            handleShow('Reference')
        else alert('Apenas por refeencia')
    }

    return (
        <div className="payment-methods-container">
            <h2>Escolha o métodos de pagamento</h2>

            <div className="payment-options">
                {metodos.map((metodo, index) => (
                    <div 
                        className={`payment-option ${metodoSelecionado == index ? 'selected' : ''}`}
                        onClick={() => SelecionarMetodo(index)}
                    >
                        <div className="icon">
                            <img src={metodo.logo} alt="" />
                        </div>
                        <p>{metodo.nome}</p>
                    </div>
                ))}
            </div>

            <div className="actions">
                <button className="secondary" onClick={handleBack}>Voltar</button>
                <button className="primary" onClick={handlePagar}>Pagar</button>
            </div>
        </div>
    );
}

export default PaymentMethods;