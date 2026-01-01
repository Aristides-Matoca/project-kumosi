import './corousel.css'
import React, { Component } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Membro1 from '../../img/members/membro1.jpg'
import Membro2 from '../../img/members/membro2.jpg'
import Membro3 from '../../img/members/membro3.jpg'
import Membro4 from '../../img/members/membro4.jpg'
import Membro5 from '../../img/members/membro5.jpg'

export default class Carousel extends Component {

    constructor(props) {
        super(props);

        this.state = {
            currentSlide: 0,
        }
    }

    handleBeforeChange = (current, next) => {
        this.setState({ currentSlide: next });
    }

    render() {
        const membros = [
            {id: 1, foto: Membro1, nome: 'Aristides Matoca', job: 'Web Developer & Back-end'},
            {id: 2, foto: Membro3, nome: 'Madalena Makiesse', job: 'Design Web & Back-end'},
            {id: 3, foto: Membro2, nome: 'Edmar Miango', job: 'Data Science & Machine Learning'},
            {id: 3, foto: Membro5, nome: 'Vanderleya Gomes', job: 'Design Mobile & Mobile Developer'},
            {id: 5, foto: Membro4, nome: 'Josemar Diferencial', job: 'Design Mobile & Data Science'}
        ]

        const { currentSlide } = this.state

        const settings = {
            dots: false,
            infinite: true,
            speed: 400,
            slidesToScroll: 3,
            centerMode: true,
            centerPadding: '0',
            slidesToShow: 3,
            focusOnSelect: true,
            autoplay: true,
            autoplaySpeed: 2000,
            arrows: false,
            beforeChange: this.handleBeforeChange,
            responsive: [
                {
                    breakpoint: 1024,
                    settings: {
                        slidesToShow: 3,
                        slidesToScroll: 3,
                        infinite: true,
                        centerPadding: '0',
                    }
                },
                {
                    breakpoint: 600,
                    settings: {
                        slidesToShow: 3,
                        slidesToScroll: 3,
                        initialSlide: 3,
                        centerMode: false,
                    }
                },
                {
                    breakpoint: 480,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1,
                        centerMode: false,
                    }
                }
            ]
        }

        return (
            <Slider {...settings} className='slide'>
                {membros.map((membro, index) => (
                    <div className='box-carousel'>
                        <img src={membro.foto} alt="" className={`carousel-image${currentSlide === index ? ' centered' : ' faded'}`}/>
                        
                        <div className={`carousel-text${currentSlide === index ? ' centeredText' : ' fadedTex'}`}>
                            <b><h5>{membro.nome}</h5></b>
                            <p>{membro.job}</p>
                        </div>
                    </div>
                ))}
            </Slider>
        );
    }
};