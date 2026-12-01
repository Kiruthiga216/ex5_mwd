
import React, { useState, useEffect } from "react";
import "./ImageCarousel.css";

function ImageCarousel() {

    const images = [
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000",
        "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000",
        "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1000",
        "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1000",
        "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1000"
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    // Next Image
    const nextImage = () => {
        setCurrentIndex((prevIndex) =>
            (prevIndex + 1) % images.length
        );
    };

    // Previous Image
    const previousImage = () => {
        setCurrentIndex((prevIndex) =>
            (prevIndex - 1 + images.length) % images.length
        );
    };

    // Automatic Image Rotation
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) =>
                (prevIndex + 1) % images.length
            );
        }, 3000);

        return () => clearInterval(interval);
    }, [images.length]);

    return (
        <div className="carousel-container">

            <h1>Image Carousel</h1>

            <div className="carousel">

                <img
                    src={images[currentIndex]}
                    alt={`Slide ${currentIndex + 1}`}
                    className="carousel-image"
                />

                <button
                    className="prev-btn"
                    onClick={previousImage}
                >
                    &#10094;
                </button>

                <button
                    className="next-btn"
                    onClick={nextImage}
                >
                    &#10095;
                </button>

                <div className="image-counter">
                    {currentIndex + 1} / {images.length}
                </div>

            </div>

            <div className="dots">
                {images.map((image, index) => (
                    <button
                        key={index}
                        className={currentIndex === index ? "dot active" : "dot"}
                        onClick={() => setCurrentIndex(index)}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>

            <p className="carousel-description">
                Explore beautiful views around the world!
            </p>

        </div>
    );
}

export default ImageCarousel;
