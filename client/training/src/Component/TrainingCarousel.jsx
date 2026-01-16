import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import axios from "axios";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../Css/TrainingCarouse.css";
import { Link } from "react-router-dom";

export default function TrainingCarousel() {
    const [slides, setSlides] = useState([]);

    useEffect(() => {
        const fetchSlides = async () => {
            try {
                // const response = await axios.get("http://localhost:5000/api/carousel");
                const response = await axios.get("https://coachckc.com/api/carousel");
                setSlides(response.data);
            } catch (err) {
                console.error("Error fetching slides:", err);
            }
        };
        fetchSlides();
    }, []);

    const settings = {
        dots: true,
        infinite: true,
        autoplay: true,
        autoplaySpeed: 3000,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        centerMode: false,         // ❌ turn OFF center mode
        centerPadding: "0px",      // ✅ no extra space
    };

    return (
        <div className="carousel-container">
            <Slider {...settings}>
                {slides.map((slide, index) => (
                    <div key={index} className="carousel-slide">
                        <div className="carousel-content">
                            <div className="carousel-text">
                                <h1>{slide.title}</h1>
                                <h3>{slide.subtitle}</h3>
                                <p>{slide.description}</p>
                                <Link to="/services"><button className="carousel-btn">Explore Programs</button></Link>
                            </div>
                            <div className="carousel-image">
                                <img src={slide.image} alt={slide.title} />
                            </div>
                        </div>
                    </div>
                ))}
            </Slider>
        </div>
    );
}
