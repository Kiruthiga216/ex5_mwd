# Ex05 Image Carousel
## Date:01.12.1026

## AIM
To create a Image Carousel using React 

## ALGORITHM
### STEP 1 Initial Setup:
Input: A list of images to display in the carousel.

Output: A component displaying the images with navigation controls (e.g., next/previous buttons).

### Step 2 State Management:
Use a state variable (currentIndex) to track the index of the current image displayed.

The carousel starts with the first image, so initialize currentIndex to 0.

### Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment currentIndex.

If currentIndex is at the end of the image list (last image), loop back to the first image using modulo:
currentIndex = (currentIndex + 1) % images.length;

Previous Image: When the "Previous" button is clicked, decrement currentIndex.

If currentIndex is at the beginning (first image), loop back to the last image:
currentIndex = (currentIndex - 1 + images.length) % images.length;

### Step 4 Displaying the Image:
The currentIndex determines which image is displayed.

Using the currentIndex, display the corresponding image from the images list.

### Step 5 Auto-Rotation:
Set an interval to automatically change the image after a set amount of time (e.g., 3 seconds).

Use setInterval to call the nextImage() function at regular intervals.

Clean up the interval when the component unmounts using clearInterval to prevent memory leaks.

## PROGRAM

imagecarousel.jsx

```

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

```
imagecarousel.css

```

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

.carousel-container {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background: linear-gradient(135deg, #f3e8ff, #ffe4ef);
    padding: 30px 15px;
}

.carousel-container h1 {
    color: #9b59b6;
    margin-bottom: 25px;
    font-size: 32px;
}

.carousel {
    position: relative;
    width: 700px;
    max-width: 100%;
    height: 400px;
    overflow: hidden;
    border-radius: 20px;
    box-shadow: 0 8px 25px rgba(130, 80, 150, 0.25);
    background: #fff7fc;
}

.carousel-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: opacity 0.5s ease;
}

/* Navigation Buttons */
.prev-btn,
.next-btn {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    border: none;
    border-radius: 50%;
    width: 45px;
    height: 45px;
    background: rgba(184, 121, 220, 0.9);
    color: white;
    font-size: 22px;
    cursor: pointer;
    transition: 0.3s;
}

.prev-btn {
    left: 15px;
}

.next-btn {
    right: 15px;
}

.prev-btn:hover,
.next-btn:hover {
    background: #e99ab9;
    transform: translateY(-50%) scale(1.1);
}

/* Image Counter */
.image-counter {
    position: absolute;
    bottom: 15px;
    right: 15px;
    background: rgba(85, 65, 95, 0.7);
    color: white;
    padding: 8px 14px;
    border-radius: 20px;
    font-size: 14px;
}

/* Navigation Dots */
.dots {
    display: flex;
    gap: 10px;
    margin-top: 20px;
}

.dot {
    width: 12px;
    height: 12px;
    border: none;
    border-radius: 50%;
    background: #d8b4e8;
    cursor: pointer;
}

.dot.active {
    background: #e99ab9;
    transform: scale(1.3);
}

/* Description */
.carousel-description {
    margin-top: 18px;
    color: #9561b2;
    font-size: 16px;
    text-align: center;
}

/* Responsive Design */
@media (max-width: 600px) {
    .carousel {
        height: 280px;
    }

    .carousel-container h1 {
        font-size: 26px;
    }
}

```
app.jsx

```

import ImageCarousel from "./ImageCarousel";
import "./App.css";

function App() {
    return (
        <div className="App">
            <ImageCarousel />
        </div>
    );
}

export default App;

```
app.css

```

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

.App {
    min-height: 100vh;
}

```

## OUTPUT

![alt text](photo1.png)


## RESULT
The program for creating Image Carousel using React is executed successfully.
