import './starting.css'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../global-manag/authcontext.jsx'
import { InputGroup, Input, InputGroupText, FormFeedback, Spinner } from 'reactstrap'
import { MdOutlineVisibilityOff as Off, MdOutlineVisibility as On } from "react-icons/md"
import { FaArrowRight as Arrow } from "react-icons/fa6"
import { FcGoogle } from "react-icons/fc"
import axios from 'axios';
import { generateOTP, expired } from '../../../backend/utils/otp'
import { otp_, email_, setAuthValues } from './globals.js'


export default function SignUp() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [name, setName] = useState('')
    const [apelido, setApelido] = useState('')
    const [cargo, setCargo] = useState('')
    const [phone, setphone] = useState('')
    const [emailError, setEmailError] = useState('')
    const [passwordError, setPasswordError] = useState('')
    const [confirmPasswordError, setConfirmPasswordError] = useState('')
    const [nameError, setNameError] = useState('')
    const [apelidoError, setApelidoError] = useState('')
    const [cargoError, setCargoError] = useState('')
    const [phoneError, setphoneError] = useState('')
    const [otp, setOTP] = useState('')


    //Validar o name
    const validateName = () => {
        setNameError(name.trim() !== '' ? '' : 'Nome não pode ser vazio')
    }

    const handleNameChange = (e) => {
        setName((prevName) => {
            const novoName = e.target.value

            if(novoName === null)
                validateName(); // Validar o name ao digitar
            return novoName;
        })
    }

    //Validar o apelido
    const validateApelido = () => {
        setApelidoError(apelido.trim() !== '' ? '' : 'Apelido não pode ser vazio')
    }

    const handleApelidoChange = (e) => {
        setApelido((prevApelido) => {
            const novoApelido = e.target.value

            if(novoApelido === null)
                validateApelido(novoApelido) // Validar o apelido ao digitar
            return novoApelido
        })
    }

    //Validar o email
    const validateEmail = () => {
        const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

        setEmailError(isValidEmail ? '' : 'Email inválido')
    }

    const handleEmailChange = (e) => {
        setEmail(e.target.value)
        validateEmail()
    }

    //Validar o cargo
    const validateCargo = () => {
        setCargoError(cargo.trim() !== '' ? '' : 'Cargo não pode ser vazio')
    }

    const handleCargoChange = (e) => {
        setCargo((prevCargo) => {
            const novoCargo = e.target.value

            if(novoCargo === null)
                validateCargo(novoCargo) // Validar o cargo ao digitar
            return novoCargo
        })
    }

    //Validar o phone
    const validatePhone = () => {
        const isValidphone = /^\d{9}$/.test(phone)

        setphoneError(isValidphone ? '' : 'Telefone inválido')
    }

    const handlephoneChange = (e) => {
        setphone(e.target.value)
        validatePhone()
    }

    //Validar a palavra-passe
    const validatePassword = () => {
        const isValidPassword = password.length >= 8 && /[!@#$%^&*(),.?":{}|<>]/.test(password)

        setPasswordError(isValidPassword ? '' : 'A senha deve ter pelo menos 8 caracteres e caracteres especiais')
    }

    const handlePasswordChange = (e) => {
        setPassword(e.target.value);
        validatePassword()
    }

    //Validar o confirmar palavra-passe
    const validateConfirmPassword = () => {
        const isValidConfirmPassword = confirmPassword === password
        setConfirmPasswordError(isValidConfirmPassword ? '' : 'A palavra-passe não coincide')
    }

    const handleConfirmPasswordChange = (e) => {
        setConfirmPassword(e.target.value)
        //validateConfirmPassword()
    }
    
    useEffect(() => {
        validateConfirmPassword()
    }, [password, confirmPassword])

    
    const { login } = useAuth()
    const navigate = useNavigate()

    const gotoPages = (userData) => {
        login(userData)
        navigate('/')
    }

    const handleSubmit = async () => {
        setOTP(generateOTP())
        setAuthValues(otp, email)

        // Verifica se algum dos campos obrigatórios está vazio e exibe mensagens de erro, se necessário
        if (!nameError && !apelidoError && !emailError && !passwordError && !confirmPasswordError && !cargoError /*&& !phoneError*/ ) {
            try {
                /*const response = await axios.post('http://127.0.0.1:3000/api/otp/register', {
                    name,
                    apelido,
                    email,
                    cargo,
                    phone,
                    password,
                    otp: otp,
                    otp_expiry: expired()
                });
                console.log(response.data.message);*/

                const userData = {
                    id: 1,
                    name: name,
                    apelido: apelido,
                    email: email,
                    cargo: cargo,
                    phone: phone,
                    password: password,
                }
                setProgress(false)
                setNameButton('Registar')
                setErro('')
                gotoPages(userData)
        
              } catch (error) {
                setProgress(false)
                setNameButton('Registar')
                setErro('Falha ao registar.')
                console.error('Error during registration:', error.message);
              }
        } else {
            setProgress(false)
            setNameButton('Registar')
            console.log('Corrija os erros no formulário antes de enviar.')
        }
    }

    const [progress, setProgress] = useState(false)
    const [nameButton, setNameButton] = useState('Registar')

    const handleButton = () => {
        setProgress(!progress)
        setNameButton(progress ? 'Registar' : 'Aguarde...')

        setTimeout(() => {
            handleSubmit()
        }, 500);
    }


    const [visibility, setVisibility] = useState(false)
    const [verPass, setVerPass] = useState('password')

    const [confVisibility, setConfVisibility] = useState(false)
    const [verConfPass, setVerConfPass] = useState('password')

    const [erro, setErro] = useState('')

    const passWord = (value) => {
        if (value === 1) {
            setVisibility(!visibility);
            setVerPass(visibility ? 'password' : 'text');
        } else {
            setConfVisibility(!confVisibility);
            setVerConfPass(confVisibility ? 'password' : 'text');
        }
    }

    return (
        <div className='div0-register'>

            <label className='label-login'>Nome</label><br />
            <Input 
                type="text" 
                name="name" 
                placeholder='Nome' 
                value={name}
                onChange={handleNameChange}
                invalid={!!nameError}
                className='input1-login'
            /> 
            <FormFeedback className='feedback-register'>{nameError}</FormFeedback><br />

            <label className='label-login'>Apelido</label><br />
            <Input 
                type="text" 
                name='apelido'
                placeholder='Apelido' 
                value={apelido}
                onChange={handleApelidoChange}
                invalid={!!apelidoError}
                className='input1-login' 
            /> 
            <FormFeedback className='feedback-register'>{apelidoError}</FormFeedback><br />

            <label className='label-login'>Email</label><br />
            <Input
                type="email"
                name="email"
                placeholder="seu.email@dominio.com"
                value={email}
                onChange={handleEmailChange}
                invalid={!!emailError}
                className='input1-login'
            />
            <FormFeedback className='feedback-register'>{emailError}</FormFeedback><br />

            <label className='label-login'>Cargo</label><br />
            <Input
                type="text"
                name="cargo"
                placeholder="Cargo"
                value={cargo}
                onChange={handleCargoChange}
                invalid={!!cargoError}
                className='input1-login'
            />
            <FormFeedback className='feedback-register'>{cargoError}</FormFeedback><br />

            <label className='label-login'>Telefone</label><br />
            <Input
                type="tel"
                name="phone"
                placeholder="Telefone"
                value={phone}
                onChange={handlephoneChange}
                invalid={!!phoneError}
                className='input1-login'
            />
            <FormFeedback className='feedback-register'>{phoneError}</FormFeedback><br />

            <label className='label-login'>Palavra-passe</label><br />
            <InputGroup>
                <Input
                    type={verPass}
                    name='password'
                    placeholder="Palavra-passe"
                    value={password}
                    onChange={handlePasswordChange}
                    invalid={!!passwordError}
                    className='input2-login'
                />

                <InputGroupText className={passwordError ? 'input-register-invalido' : 'input-group-text-login'}>
                    {visibility ? (
                        <On onClick={() => passWord(1)} style={{ fontSize: '20px' }} />
                    ) : (
                        <Off onClick={() => passWord(1)} style={{ fontSize: '20px' }} />
                    )}
                </InputGroupText>
            </InputGroup>
            <span className='feedback-register3'>{passwordError}</span><br />

            <label className='label-login'>Confirmar a palavra-passe</label><br />
            <InputGroup>
                <Input
                    type={verConfPass}
                    name='confirmar password'
                    placeholder="Confirmar a palavra-passe"
                    value={confirmPassword}
                    onChange={handleConfirmPasswordChange}
                    invalid={!!confirmPasswordError}
                    className='input2-login'
                />

                <InputGroupText className={confirmPasswordError ? 'input-register-invalido' : 'input-group-text-login'}>
                    {confVisibility ? (
                        <On onClick={() => passWord(0)} style={{ fontSize: '20px' }} />
                    ) : (
                        <Off onClick={() => passWord(0)} style={{ fontSize: '20px' }} />
                    )}
                </InputGroupText>
            </InputGroup>
            <span className='feedback-register2'>{confirmPasswordError}</span><br />

            <button className='button-login' onClick={handleButton} type='submit'>{nameButton}
                {progress ? (
                    <Spinner color='light' size="sm" className='progress-login'>Loading...</Spinner>
                ) : (
                    <Arrow className='progress-login' />
                )}
            </button> <br />

            <div className='div-line-login'>
                <hr /> <span>Ou</span> <hr />
            </div>

            <button className='google-login'><FcGoogle style={{ fontSize: '30px' }} /> Registar com o Google </button>
        </div>
    )
}