import './footer.css'
import SVGPoint from '../services/svgpoint'
import Carousel from '../carousel/carousel1'

export default function AboutUs() {
    return (
        <div className='div-aboutus'>
            <aside className='aside1-aboutus'>
                <div className='div-aside1-aboutus'>
                    <SVGPoint />
                </div>

                <div className='div2-aside-aboutus'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 63 48" fill="none">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M31.9839 47.7784C49.1136 47.7784 63 37.0829 63 23.8892C63 10.6956 49.1136 0 31.9839 0C14.8542 0 0.967773 10.6956 0.967773 23.8892C0.967773 37.0829 14.8542 47.7784 31.9839 47.7784Z" fill="#4D7E3D" />
                        <path d="M35.6555 24.5924C35.9469 24.5924 36.3548 24.4352 36.3548 24.4352C35.8594 25.4228 34.6939 25.8941 33.4118 26.2083V27.3753C35.0144 27.1509 39.0065 25.2881 39.0065 22.8866C39.0065 21.4952 37.6661 20.2832 35.8594 20.2832C34.2276 20.2832 32.829 21.2258 32.829 22.4827C32.829 23.6722 34.1111 24.5924 35.6555 24.5924ZM27.7879 24.5924C26.2435 24.5924 24.9614 23.6722 24.9614 22.4827C24.9614 21.2258 26.3601 20.2832 27.9919 20.2832C29.7985 20.2832 31.1389 21.4952 31.1389 22.8866C31.1389 25.2881 27.1469 27.1509 25.5442 27.3753V26.2083C26.8263 25.8941 27.9919 25.4228 28.4873 24.4352L28.4457 24.4504C28.3347 24.4899 28.0233 24.5924 27.7879 24.5924Z" fill="white" />
                    </svg>
                    <h1>Conheça o team da KUMOSI</h1>
                </div>
            </aside>

            <aside className='aside2-aboutus'>
                <section className='section1-aside2-aboutus'>
                    <h1>Sobre Nós</h1>
                    <p>Detalhe de cada membo da equipa</p>
                </section>

                <section className='section2-aside2-aboutus'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="450" height="7" viewBox="0 0 422 7" fill="none">
                        <path d="M0.0644531 1.06787H203.648L209.894 5.85075C210.574 6.37184 211.511 6.40145 212.223 5.92435L219.471 1.06787H422" stroke="#DEDEDE" stroke-width="0.5" />
                    </svg>
                    
                    <div>
                        <Carousel/>
                    </div>
                </section>
            </aside>
        </div>
    )
}