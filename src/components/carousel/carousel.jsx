import './corousel.css'
import React, { useState } from 'react';
import { Carousel, CarouselItem, CarouselControl, CarouselIndicators, CarouselCaption } from 'reactstrap';
import Cowork1 from '../../img/carousel/cowork5.jpg'
import Cowork2 from '../../img/carousel/cowork4.jpg'
import Cowork3 from '../../img/carousel/cowork6.jpg'
const items = [
    {
        src: Cowork1,
        altText: 'Slide 1',
        caption: 'Encontre o Coworking Space perfeito para si',
        key: 1,
    },

    {
        src: Cowork2,
        altText: 'Slide 2',
        caption: 'Oferecemos soluções que transformam a sua vida',
        key: 2,
    },

    {
        src: Cowork3,
        altText: 'Slide 3',
        caption: 'Trabalhe em um ambiente inspirador e compartilhado',
        key: 3,
    },
];

function Carrossel(args) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [animating, setAnimating] = useState(false);

    const next = () => {
        if (animating) return;
        const nextIndex = activeIndex === items.length - 1 ? 0 : activeIndex + 1;
        setActiveIndex(nextIndex);
    };

    const previous = () => {
        if (animating) return;
        const nextIndex = activeIndex === 0 ? items.length - 1 : activeIndex - 1;
        setActiveIndex(nextIndex);
    };

    const goToIndex = (newIndex) => {
        if (animating) return;
        setActiveIndex(newIndex);
    };

    const slides = items.map((item) => {
        return (
            <CarouselItem onExiting={() => setAnimating(true)} onExited={() => setAnimating(false)} key={item.src}>

                <div className='div-img'>
                    <h1>{item.caption}</h1>
                    <img
                        src={item.src}
                        alt={item.altText}
                    />
                </div>

                {/* //Titulo que aparece em baixo
                    <CarouselCaption
                        captionText={item.altText}
                        captionHeader={item.caption}
                    />
                */}
            </CarouselItem>
        );
    });

    return (
        <Carousel
            activeIndex={activeIndex}
            next={next}
            previous={previous}
            {...args}
        >
            {/*
                <CarouselIndicators
                    items={items}
                    activeIndex={activeIndex}
                    onClickHandler={goToIndex}
                />
            */}
            {slides}
            <CarouselControl 
                className='carousel-controller'
                direction="prev"
                directionText="Previous"
                onClickHandler={previous}
            />
            <CarouselControl
                className='carousel-controller'
                direction="next"
                directionText="Next"
                onClickHandler={next}
            />
        </Carousel>
    );
}

export default Carrossel;