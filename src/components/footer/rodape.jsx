import './footer.css'
import { Link } from 'react-router-dom'
import { Button } from 'reactstrap';
import { FaFacebookSquare, FaInstagram, FaTwitter, FaLinkedin, FaAppStoreIos, FaGooglePlay } from "react-icons/fa";
import { IoIosAppstore } from "react-icons/io";
import { BiCopyright } from 'react-icons/bi'
import kumosi0 from '../../img/logo/kumosi0.png'

export default function Rodape () {
    return(
        <div className="div-rodape">
            <section className="section1-rodape">
                <div>
                    <img src={kumosi0} alt="" />
                    <p className='rodape-firstP'>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ullam consequuntur, ad vel at autem dolore, 
                        Adipisci modi dolorem eius tempora voluptates.
                    </p>

                    <section>
                    <Button className='button-apps'><FaGooglePlay className='app-icon'/> Play Store</Button>
                    <Button className='button-apps'><IoIosAppstore className='app-icon'/> App Store</Button>
                    </section>
                </div>

                <div>
                    <h1>COMPANHIA</h1><br />
                    <Link to={'/about-us'}>
                        <p>Sobre Nós</p>
                    </Link>
                    <p>Informações Legais</p>
                    <p>Contacte-nos</p>
                    <p>Blogs</p>
                </div>

                <div>
                    <h1>AJUDA</h1><br />
                    <p>Encontre espaços</p>
                    <p>Como ser provedor</p>
                    <p>Por que nós</p>
                    <p>FAGs</p>
                    <p>Guias de Reserva</p>
                </div>

                <div>
                    <h1>CONTACTOS</h1><br />
                    <p>Número: 123456789</p>
                    <p>Email: suporte@kumosi.com</p>
                    <p>Localização, LU, AO</p>
                    <section className='footer-social-media'>
                        <FaFacebookSquare />
                        <FaTwitter />
                        <FaInstagram />
                        <FaLinkedin />
                    </section>
                </div>
            </section>

            <section className="section2-rodape">
                <p>© 2023 kumosi.design | Todos direitos reservados</p>
                <p>Criado com dedicação pela KUMOSI</p>
            </section>
        </div>
    )
}