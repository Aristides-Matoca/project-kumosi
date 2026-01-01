import React, { useState } from 'react';
import { Carousel, CarouselItem, CarouselControl, CarouselIndicators } from 'reactstrap';

function ModalCarousel({index, imagens}) {
    const [activeIndex, setActiveIndex] = useState(index);
    const [animating, setAnimating] = useState(false);

    const next = () => {
        if (animating) return;
        const nextIndex = activeIndex === imagens.length - 1 ? 0 : activeIndex + 1;
        setActiveIndex(nextIndex);
    };

    const previous = () => {
        if (animating) return;
        const nextIndex = activeIndex === 0 ? imagens.length - 1 : activeIndex - 1;
        setActiveIndex(nextIndex);
    };

    const goToIndex = (newIndex) => {
        if (animating) return;
        setActiveIndex(newIndex);
    };

    const slides = imagens.map((item) => {
        return (
            <CarouselItem onExiting={() => setAnimating(true)} onExited={() => setAnimating(false)} key={item.src}>
                <div style={styles.editDiv}>
                    <img src={item.img} style={styles.editImage} />
                </div>
            </CarouselItem>
        );
    });

    return (
        <Carousel activeIndex={activeIndex} next={next} previous={previous} style={styles.corousel}>
            <CarouselIndicators items={imagens} activeIndex={activeIndex} onClickHandler={goToIndex} />

            {slides}

            <CarouselControl direction="prev" directionText="Previous" onClickHandler={previous} />
            <CarouselControl direction="next" directionText="Next" onClickHandler={next} />
        </Carousel>
    );
}

const styles = {
    editDiv: {
        height: '480px',
        display: 'flex',
        textAlign: 'center',
    },

    editImage: {
        width: '870px',
        height: '100%',
    },

    corousel: {
        marginTop: '4%',
        height: '480px'
    }
}

export default ModalCarousel;