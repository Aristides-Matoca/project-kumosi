import './starting.css'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../global-manag/authcontext.jsx'
import { InputGroup, Input, InputGroupText, Spinner } from 'reactstrap'
import { FaArrowRight as Arrow } from "react-icons/fa6"
import { FcGoogle } from "react-icons/fc"
import { MdOutlineVisibilityOff as Off, MdOutlineVisibility as On } from "react-icons/md"
import axios from 'axios';


export default function Login({ registerState }) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleEmailChange = (e) => {
        setEmail(e.target.value)
    }

    const handlePasswordChange = (e) => {
        setPassword(e.target.value)
    }

    const [visibility, setVisibility] = useState(false)
    const [verPass, setVerPass] = useState('password')

    const passWord = () => {
        setVisibility(!visibility);
        setVerPass(visibility ? 'password' : 'text');
    }

    const [progress, setProgress] = useState(false)
    const [nameButton, setNameButton] = useState('Continuar')
    const [incorreto, setIncorreto] = useState(false)
    const [erro, setErro] = useState('')

    const { login } = useAuth()
    const navigate = useNavigate()

    const gotoPages = (userData) => {
        login(userData)
        console.log(userData) 
        navigate('/')
    }

    const handleSubmit = async () => {
        // Verifica se algum dos campos obrigatórios está vazio e exibe mensagens de erro, se necessário
        if (email != '' && password != '') {
            try {
                const response = await axios.post('http://127.0.0.1:3000/api/auth/login', {
                    email,
                    password,
                });

                console.log(response.data.message);
                setIncorreto(false)
                setProgress(false)
                setNameButton('Registar')

            } catch (error) {
                setProgress(false)
                setNameButton('Continuar')
                setErro('Erro! Problemas do servidor.')
                setIncorreto(true)
                console.error('Error during login:', error.message);
            }
        } else {
            setProgress(false)
            setNameButton('Continuar')
            setErro('Email ou palavra-passe incorreto')
            setIncorreto(true)
            console.log('Corrija os erros no formulário antes de enviar.')
        }
    }

    const handleButton = () => {
        setProgress(!progress)
        setNameButton(progress ? 'Continuar' : 'Aguarde...')

        setTimeout(() => {
            handleSubmit()
        }, 500);
    }

    const handleGoToRegister = () => {
        registerState()
    };

    return (
        <div className='div0-login'>
            <div id="errorMessage" className={incorreto ? 'section-login-incorrect' : 'section-login-correct'}>{erro}</div>

            <label className='label-login'>Email</label><br />
            <Input type="email"
                name="email"
                placeholder="Email"
                value={email}
                onChange={handleEmailChange}
                className='input1-login'
            /> <br />

            <div className='div-input-label'>
                <span>Palavra-passe</span>
                <a className='create-login-a'>Esqueceu a palavra-passe?</a>
            </div>

            <InputGroup>
                <Input
                    type={verPass}
                    placeholder="Palavra-passe"
                    className='input2-login'
                    name="password"
                    value={password}
                    onChange={handlePasswordChange}
                />

                <InputGroupText className='input-group-text-login'>
                    {visibility ? (
                        <On onClick={passWord} style={{ fontSize: '20px' }} />
                    ) : (
                        <Off onClick={passWord} style={{ fontSize: '20px' }} />
                    )}
                </InputGroupText>
            </InputGroup><br />

            <button className='button-login' onClick={handleButton} type='submit'>{nameButton}
                {progress ? (
                    <Spinner color='light' size="sm" className='progress-login'>Loading...</Spinner>
                ) : (
                    <Arrow className='progress-login' />
                )}
            </button> <br />

            <span>Não tem uma conta? <a className='create-login-a' onClick={handleGoToRegister}>Criar conta</a></span>

            <div className='div-line-login'>
                <hr /> <span>Ou</span> <hr />
            </div>

            <button className='google-login'><FcGoogle style={{ fontSize: '30px' }} /> Continuar com o Google</button>
        </div>
    )
}