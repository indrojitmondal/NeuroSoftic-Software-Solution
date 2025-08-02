import React, { useEffect, useState } from "react";
import { Link } from "react-router"; // Use react-router-dom, not react-router

import aiImage from "./Images/ai.jpg";
import webImage from "./Images/web.jpg";
import mobileImage from "./Images/mobile.jpg";
import eCommerceImage from "./Images/ecommerce.jpg";
import consultImage from "./Images/consultation.jpg";
import realStateImage from "./Images/realState.jpg";

const slides = [
    {
        id: 1,
        title: "Let’s Build the Future Together",
        subtitle: "Web Scraping, Automation & AI Solutions",
        description: "Web scraping, automation, and AI solutions for smarter business efficiency.",
        image: aiImage,
    },
    {
        id: 2,
        title: "Empower Your Digital Presence",
        subtitle: "Custom Web Applications & Software Development",
        description: "Tailored web and software solutions to grow your digital presence.",
        image: webImage,
    },
    {
        id: 3,
        title: "Let’s Build the Future Together",
        subtitle: "Cross-Platform Mobile Applications (Android, iOS, Flutter)",
        description: "Build seamless mobile apps for Android, iOS, and Flutter platforms.",
        image: mobileImage,
    },
    {
        id: 4,
        title: "Empower Your Digital Presence",
        subtitle: "SaaS-based ERP, HRM, CRM, E-Commerce, POS, LMS, School, Restaurant, Hotel, Travel, VAT-Tax Management Systems",
        description: "Comprehensive SaaS solutions tailored to your industry and business needs.",
        image: eCommerceImage,
    },
    {
        id: 5,
        title: "Let’s Build the Future Together",
        subtitle: "Any Digital Support & IT Consultancy Services",
        description: "Expert IT consulting and digital support for sustainable business growth.",
        image: consultImage,
    },
    {
        id: 6,
        title: "Empower Your Digital Presence",
        subtitle: "Industry-Specific Systems – Real Estate, Health, Transport, Pharmacy, Courier, Matrimony & Event Management",
        description: "Custom systems for real estate, healthcare, transport, and more industries.",
        image: realStateImage,
    },
];


const HeroSlider = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 8000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="relative w-full h-[280px] md:h-[560px] overflow-hidden bg-black">
            {slides.map((slide, index) => (
                <div
                    key={slide.id}
                    style={{
                        backgroundImage: `url(${slide.image})`,
                        backgroundSize: "cover",
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "center",
                    }}
                    className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${index === currentSlide
                            ? "opacity-100 pointer-events-auto z-10"
                            : "opacity-0 pointer-events-none z-0"
                        }`}
                >
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-start px-4 sm:px-6 md:px-20 text-white">
                        <div className="max-w-xl space-y-4 text-left">
                            <h1 className="text-xl sm:text-3xl md:text-5xl font-bold leading-snug md:leading-tight">
                                <span className="text-[#F15C2B]"> {/* example: orange color for first two words */}
                                    {slide.title.split(" ").slice(0, 2).join(" ")}
                                </span>{" "}
                                <span>
                                    {slide.title.split(" ").slice(2).join(" ")}
                                </span>
                            </h1>
                            <p className="text-sm sm:text-base md:text-3xl">
                                {slide.subtitle}
                            </p>
                            <p className="text-center">{slide.description} </p>
                            <Link
                                to="/contact"
                                className="inline-block bg-[#F15C2B] hover:bg-[#e4501c] text-white px-5 py-2 sm:px-6 sm:py-3 rounded-full text-xs sm:text-sm md:text-xl font-semibold transition duration-300"
                            >
                                Let&apos;s Talk
                            </Link>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default HeroSlider;
