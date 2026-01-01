import './footer.css'
import Features from '../../img/other/features.png'

export default function QuemSomos() {
    return (
        <div className='div0-quemsomos'>
            <aside className='aside1-quemsomos'>
                <img src={Features} alt="" />
            </aside>

            <aside className='aside2-quemsomos'>
                <section>
                    <div>
                        <h1>Missão</h1>
                        <p>Capacitar empreendedores, freelancers e empresas a prosperarem, fornecendo ferramentas e recursos para facilitar a colaboração, aumentar a produtividade e promover um ambiente de trabalho inspirador.</p>
                    </div>

                    <div>
                        <h1>Visão</h1>
                        <p>Tornar-se a principal plataforma de referência para a gestão eficiente de espaços de coworking, reconhecida pela inovação, facilidade de uso e construção de comunidades vibrantes.</p>
                    </div>

                    <div>
                        <h1>Valor</h1>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel suscipit officiis reprehenderit, blanditiis ullam asperiores dolorum exercitationem voluptas quibusdam, omnis corporis dolor optio facere minima commodi cum fugiat voluptate. Odit?</p>
                    </div>
                </section>
            </aside>
        </div>
    )
}