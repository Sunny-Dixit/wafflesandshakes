import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import shakesLogo from "../assets/Logo/shakes-logo.png"; // adjust path as needed
import { Phone, Instagram, Music2 } from "lucide-react";
import wafflesImg from '../assets/fruits/waffles.jpg';
import ShakesImg from '../assets/fruits/shake-hero.jpg';
import RoyalWaffleImg from "../assets/FeaturedProduct/waffle.jpg"; // adjust path as per your file location
import NutellaWaffleImg from "../assets/FeaturedProduct/nutellawaffle.jpg"; // adjust path as per your file location
import PancakeImg from "../assets/FeaturedProduct/pancake.jpg"; // adjust path as per your file location
import fruitSalad from "../assets/Gallery/fruitsalad.jpg";
import avocadoMilkshake from "../assets/Gallery/avocadomilkshake.jpg";
import strawberryShake from "../assets/Gallery/strawberryshake.jpg";





const AlbashaHomepage = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [darkMode, setDarkMode] = useState(false);
    const navigate = useNavigate();


    // Hero slides data
    const slides = [
        {
            id: 1,
            title: "Premium Shakes",
            subtitle: "Creamy & Delicious",
            description: "Handcrafted with finest ingredients",
            image: ShakesImg,
            bgColor: "from-purple-900/90 to-pink-800/90"
        },
        {
            id: 2,
            title: "Artisan Waffles",
            subtitle: "Crispy & Golden",
            description: "Freshly made with premium toppings",
            image: wafflesImg,
            bgColor: "from-[#1C5B42]/90 to-[#1C5B42]/90"
        }


    ];

    // Featured products
    const featuredProducts = [
        {
            id: 1,
            name: "Royal Pistachio",
            description: "nutella,pistagesås,pistagekross,grädde,säsongfrukter",
            price: "139 SEK",
            image: RoyalWaffleImg,
            category: "waffle"
        },
        {
            id: 2,
            name: "Nutella",
            description: "Vaniljglass,Nutella,Grädde,Chokladkrokant,Ballerinakex ,florsocker",
            price: "89 SEK",
            image: NutellaWaffleImg,
            category: "waffle"
        },
        {
            id: 3,
            name: "Mini Sweet Bites 9 st 139 kr",
            description: "Nine fluffy mini pancakes drizzled with sweet toppings",
            price: "159 SEK",
            image: PancakeImg,
            category: "combo"
        }
    ];


    const waffles = [
        {
            id: 1,
            name: "Royal Pistachio",
            description: "nutella,pistagesås,pistagekross",
            price: "139 SEK",
            image: RoyalWaffleImg,
        },
        {
            id: 2,
            name: "Nutella",
            description: "Vaniljglass,Nutella,Grädde,Chokladkrokant",
            price: "89 SEK",
            image: NutellaWaffleImg,
        },
        {
            id: 3,
            name: "Mini Sweet Bites 9 st 139 kr",
            description: "Nine fluffy mini pancakes drizzled with sweet toppings",
            price: "159 SEK",
            image: PancakeImg,
        }
    ];



    // Gallery images
    const galleryImages = [
        fruitSalad,
        avocadoMilkshake,
        strawberryShake,
        NutellaWaffleImg
    ];

    // Auto slide functionality
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [slides.length]);

    const navItems = [
        { name: "Home", type: "scroll" },
        { name: "Menu", type: "route", path: "/menu" },
        { name: "About", type: "scroll" },
        { name: "Gallery", type: "scroll" },
        { name: "Contact", type: "scroll" },
        // 🔜 You can easily add more later:
        // { name: "Offers", type: "route", path: "/offers" },
        // { name: "Combos", type: "route", path: "/combos" },
    ];

    const handleClick = (item) => {
        if (item.type === "route") {
            navigate(item.path);
        } else {
            const section = document.getElementById(item.name.toLowerCase());
            if (section) {
                section.scrollIntoView({ behavior: "smooth" });
            }
        }
    };

    return (
        <div className={`min-h-screen poppins-regular transition-colors duration-300 ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-800'}`}>
            {/* Header */}
            <header className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm transition-all duration-300">
                <div className="container mx-auto px-6 py-3 flex justify-between items-center">
                    {/* Logo Section */}
                    <div className="flex items-center space-x-3">
                        <div>
                            <img
                                src={shakesLogo}
                                alt="Albasha Logo"
                                className="w-14 h-14 object-contain"
                            />
                        </div>
                        <div>
                            <h1 className="text-lg font-semibold text-[#1C5B42] tracking-wide">
                                Waffles & Shakes
                            </h1>
                            <p className="text-xs text-[#5E7E69]">By Albasha</p>
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex space-x-8">
                        {["Home", "Menu", "About", "Gallery", "Contact"].map((item) => (
                            item === "Menu" ? (
                                <Link
                                    key={item}
                                    to="/menu"
                                    className="text-sm font-medium text-[#1C5B42] hover:text-[#4C8A69] transition-colors relative group"
                                >
                                    {item}
                                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#1C5B42] transition-all group-hover:w-full"></span>
                                </Link>
                            ) : (
                                <a
                                    key={item}
                                    href={`#${item.toLowerCase()}`}
                                    className="text-sm font-medium text-[#1C5B42] hover:text-[#4C8A69] transition-colors relative group"
                                >
                                    {item}
                                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#1C5B42] transition-all group-hover:w-full"></span>
                                </a>
                            )
                        ))}
                    </nav>


                    {/* Right Side */}
                    <div className="flex items-center space-x-4">
                        {/* Social Icons */}
                        <div className="hidden lg:flex space-x-3">
                            <a
                                href="https://www.instagram.com/wafflesandshakes.swe"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#1C5B42] hover:text-[#4C8A69] transition-colors"
                            >
                                <Instagram size={20} />
                            </a>
                            <a
                                href="https://www.tiktok.com/@wafflesandshakes"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#1C5B42] hover:text-[#4C8A69] transition-colors"
                            >
                                <Music2 size={20} />
                            </a>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            className="lg:hidden p-2 rounded-lg transition-colors hover:bg-gray-100"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            <div className="w-5 h-0.5 bg-[#1C5B42] mb-1"></div>
                            <div className="w-5 h-0.5 bg-[#1C5B42] mb-1"></div>
                            <div className="w-4 h-0.5 bg-[#1C5B42]"></div>
                        </button>

                        {/* CTA Button */}
                        <a
                            href="tel:031232424"
                            className="hidden lg:flex items-center gap-2 border-2 border-[#1C5B42] text-[#1C5B42] px-6 py-2 rounded-lg font-medium hover:bg-[#1C5B42] hover:text-[#F5EEDC] transition-all duration-300 hover:shadow-lg text-sm"
                        >
                            <Phone
                                size={16}
                                className="text-[#1C5B42] group-hover:text-[#F5EEDC] transition-colors"
                            />
                            031-232424
                        </a>

                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="lg:hidden py-4 px-6 bg-white border-t border-gray-200">
                        <div className="flex flex-col space-y-4">
                            {["Home", "Menu", "About", "Gallery", "Contact"].map((item) => (
                                <a
                                    key={item}
                                    href={`#${item.toLowerCase()}`}
                                    className="text-[#1C5B42] font-medium text-sm py-2 hover:text-[#4C8A69] transition-colors"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {item}
                                </a>
                            ))}
                            <div className="flex justify-center space-x-6 mt-2">
                                <a
                                    href="https://www.instagram.com/wafflesandshakes.swe"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[#1C5B42] hover:text-[#4C8A69] transition-colors"
                                >
                                    <Instagram size={22} />
                                </a>
                                <a
                                    href="https://www.tiktok.com/@wafflesandshakes"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[#1C5B42] hover:text-[#4C8A69] transition-colors"
                                >
                                    <Music2 size={22} />
                                </a>
                            </div>
                            <button className="bg-[#1C5B42] text-[#F5EEDC] px-4 py-3 rounded-lg font-medium mt-2 hover:bg-[#174D36] transition-all duration-300 text-sm">
                                Order Now
                            </button>
                        </div>
                    </div>
                )}
            </header>

            {/* Hero Section */}
            <section id="home" className="relative overflow-hidden pt-12 bg-[#F6FBF8]">
                {/* Hero Slider */}
                <div className="relative h-[400px] sm:h-[500px]">
                    {slides.map((slide, index) => (
                        <div
                            key={slide.id}
                            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? "opacity-100" : "opacity-0"
                                }`}
                        >
                            {/* Background Image */}
                            <div
                                className="absolute inset-0 bg-cover bg-center"
                                style={{
                                    backgroundImage: `url(${slide.image})`,
                                }}
                            >
                                {/* 🌿 Soft green gradient overlay */}
                                <div className="absolute inset-0 bg-gradient-to-r from-[#DFF3E8]/90 via-[#EAF7EF]/70 to-transparent"></div>
                            </div>

                            {/* Decorative side image */}
                           
                            {/* Content */}
                            <div className="container mx-auto px-6 h-full flex items-center relative z-20">
                                <div className="max-w-md text-left">
                                    <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1C1C1C] mb-3 leading-snug drop-shadow-md font-poppins">
                                        {slide.title}
                                    </h2>
                                    <h3 className="text-base sm:text-lg text-[#1C5B42] mb-4 font-medium tracking-wide">
                                        {slide.subtitle}
                                    </h3>
                                    <p className="text-[#2F3C34] text-sm sm:text-base mb-6 leading-relaxed max-w-md">
                                        {slide.description}
                                    </p>

                                    {/* Buttons */}
                                    <div className="flex flex-col sm:flex-row gap-3">
                                        <a
                                            href="tel:031-232424"
                                            className="flex items-center justify-center gap-2 bg-white/70 backdrop-blur-md text-[#1C5B42] px-5 py-2.5 rounded-lg font-medium hover:bg-[#CFE8D9] hover:shadow-lg transition-all duration-300 text-sm sm:text-base"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                strokeWidth={1.5}
                                                stroke="currentColor"
                                                className="w-5 h-5"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M2.25 6.75l5.954 1.988a2.25 2.25 0 011.266 1.266L11.25 15l3-3-4.5-4.5 9 9L15 21.75l-1.996-1.996a12.032 12.032 0 01-8.484-8.484L2.25 6.75z"
                                                />
                                            </svg>
                                            Call to Order
                                        </a>

                                        <button
                                            onClick={() => navigate("/menu")}
                                            className="border-2 border-[#1C5B42] text-[#1C5B42] px-5 py-2.5 rounded-lg font-medium hover:bg-[#1C5B42] hover:text-white transition-all duration-300 text-sm sm:text-base"
                                        >
                                            View Menu
                                        </button>

                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Slide Indicators */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2 z-20">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            className={`w-2.5 h-2.5 rounded-full border border-[#1C5B42] transition-all duration-300 ${index === currentSlide
                                ? "bg-[#1C5B42] scale-110"
                                : "bg-transparent hover:bg-[#1C5B42]/50"
                                }`}
                        />
                    ))}
                </div>

                {/* Floating animation */}
                <style>
                    {`
      @keyframes float {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-8px); }
      }
      .animate-float {
        animation: float 4s ease-in-out infinite;
      }
    `}
                </style>
            </section>



            {/* Featured Products */}
            <section id="menu" className={`py-16 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
                <div className="container  mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-amber-500 font-medium text-sm">Our Specialties</span>
                        <h2 className="text-2xl font-semibold mt-2 mb-4">Featured Creations</h2>
                        <p className={`text-sm max-w-2xl mx-auto leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Handcrafted shakes and artisanal waffles made with premium ingredients.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {featuredProducts.map((product) => (
                            <div
                                key={product.id}
                                className={`rounded-2xl overflow-hidden shadow-lg transition-all duration-300 transform hover:-translate-y-2 group ${darkMode ? 'bg-gray-700' : 'bg-white'}`}
                            >
                                <div className="h-48 overflow-hidden relative">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute top-3 right-3 border border-[#1C5B42] text-[#1C5B42] px-2 py-1 rounded-full text-xs font-medium">
                                        {product.price}
                                    </div>
                                </div>
                                <div className="p-4">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-lg font-semibold">{product.name}</h3>
                                    </div>
                                    <p className={`text-sm mb-4 leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                                        {product.description}
                                    </p>
                                    <button
                                        className="w-full border border-[#1C5B42] text-[#1C5B42] py-2 rounded-lg font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105 text-sm"
                                        onClick={() => navigate("/menu")}
                                    >
                                        View Menu
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Waffles Section */}
            <section
                id="waffles"
                className={`py-16 relative ${darkMode ? "bg-gray-900" : ""
                    }`}
            >
                <div className="container mx-auto px-6">
                    {/* Section Header */}
                    <div className="text-center mb-10">
                        <span className="text-amber-500 font-semibold text-sm uppercase tracking-wide">
                            Signature Waffles
                        </span>
                        <h2
                            className={`text-xl md:text-2xl font-semibold mt-2 ${darkMode ? "text-white" : "text-gray-900"
                                }`}
                        >
                            Sweet, Crispy & Irresistible
                        </h2>
                        <p
                            className={`max-w-xl mx-auto text-sm mt-3 ${darkMode ? "text-gray-300" : "text-gray-600"
                                }`}
                        >
                            Discover our handcrafted waffles made fresh with love and golden perfection.
                        </p>
                    </div>

                    {/* Waffle Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {waffles.map((waffle) => (
                            <div
                                key={waffle.id}
                                className={`rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 ${darkMode ? "bg-gray-800" : "bg-white"
                                    }`}
                            >
                                <div className="relative h-44 overflow-hidden">
                                    <img
                                        src={waffle.image}
                                        alt={waffle.name}
                                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                                    />
                                    <div className="absolute top-3 right-3 border boder-[#1C5B42] text-[#1C5B42] text-xs px-3 py-1 rounded-full font-medium shadow-sm">
                                        ₹{waffle.price}
                                    </div>
                                </div>
                                <div className="p-5">
                                    <h3
                                        className={`text-lg font-semibold mb-1 ${darkMode ? "text-white" : "text-gray-800"
                                            }`}
                                    >
                                        {waffle.name}
                                    </h3>
                                    <p
                                        className={`text-sm ${darkMode ? "text-gray-300" : "text-gray-600"
                                            }`}
                                    >
                                        {waffle.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* CTA Button */}
                    <div className="text-center mt-12">
                        <button
                            onClick={() => navigate("/menu")}
                            className="px-6 py-2.5 border border-[#1C5B42] hover:bg-amber-600 text-[#1C5B42] font-medium rounded-full shadow-md transition-all duration-300"
                        >
                            Explore More Waffles 🍯
                        </button>
                    </div>
                </div>
            </section>




            {/* About Section */}
            <section id="about" className={`py-16 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row items-center gap-8">
                        <div className="lg:w-1/2">
                            <div className="relative">
                                <img
                                    src="https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                                    alt="Albasha Interior"
                                    className="rounded-2xl shadow-lg w-full"
                                />
                                <div className="absolute -bottom-3 -right-3 w-16 h-16 bg-[#1C5B42] to-orange-500 rounded-xl shadow-lg flex items-center justify-center transform rotate-12">
                                    <span className="text-white text-xl">⭐</span>
                                </div>
                            </div>
                        </div>
                        <div className="lg:w-1/2 lg:pl-8">
                            <span className="text-amber-500 font-medium text-sm">Our Story</span>
                            <h2 className="text-2xl font-semibold mt-2 mb-6">Crafting Sweet Memories</h2>
                            <div className="space-y-4">
                                <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                                    Albasha started with a passion for creating delicious shakes and waffles.
                                    We use only the finest ingredients to deliver exceptional taste experiences.
                                </p>
                                <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                                    Every shake is handcrafted with care, and every waffle is made to order, ensuring freshness
                                    and quality in every bite.
                                </p>
                            </div>
                            <div className="grid grid-cols-3 gap-4 mt-8">
                                <div className={`text-center p-4 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-md`}>
                                    <h3 className="font-bold text-lg text-[#1C5B42]">100+</h3>
                                    <p className={`text-xs ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Daily Customers</p>
                                </div>
                                <div className={`text-center p-4 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-md`}>
                                    <h3 className="font-bold text-lg text-[#1C5B42]">50+</h3>
                                    <p className={`text-xs ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Varieties</p>
                                </div>
                                <div className={`text-center p-4 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-md`}>
                                    <h3 className="font-bold text-lg text-[#1C5B42]">5★</h3>
                                    <p className={`text-xs ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Rating</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Gallery Section */}
            <section
                id="gallery"
                className={`py-12 relative ${darkMode
                    ? 'bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900'
                    : 'bg-gradient-to-b from-white via-amber-50/20 to-white'
                    }`}
            >
                <div className="container mx-auto px-4">
                    {/* Heading */}
                    <div className="text-center mb-8">
                        <span className="text-amber-500 font-semibold text-xs tracking-widest uppercase">
                            Our Creations
                        </span>
                        <h2
                            className={`text-2xl md:text-3xl font-bold mt-2 mb-3 font-raleway ${darkMode ? 'text-white' : 'text-gray-800'
                                }`}
                        >
                            Dive into <span className="text-amber-500">Deliciousness</span>
                        </h2>
                        <div className="w-16 h-1 bg-amber-400 mx-auto rounded-full mb-4"></div>
                        <p
                            className={`text-sm md:text-base max-w-xl mx-auto leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'
                                }`}
                        >
                            Indulge in our waffles and shakes — each crafted with love and loaded with flavor.
                        </p>
                    </div>

                    {/* Gallery Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
                        {galleryImages.map((image, index) => (
                            <div
                                key={index}
                                className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-all duration-500"
                            >
                                <img
                                    src={image}
                                    alt={`Gallery ${index + 1}`}
                                    className="w-full h-48 md:h-56 object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                                />

                                {/* Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-3">
                                    <p className="text-white text-xs md:text-sm font-medium tracking-wide drop-shadow-md">
                                    </p>
                                </div>

                                {/* Border Highlight */}
                                <div className="absolute inset-0 border border-transparent group-hover:border-amber-400 rounded-xl transition-all duration-500"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


            {/* CTA Section */}


            {/* Footer */}
            <footer className={`py-12 ${darkMode ? 'bg-[#1C5B42]' : 'bg-[#1C5B42]'} text-gray-300`}>
                <div className="container mx-auto px-6">
                    {/* Top Section */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
                        {/* Logo + About */}
                        <div>
                            <div className="flex items-center mb-3">
                                <img
                                    src={shakesLogo}
                                    alt="Albasha Logo"
                                    className="w-10 h-10 object-contain hover:scale-110 transition-transform duration-300"
                                />
                                <h3 className="ml-2 text-lg font-semibold text-white">Waffles & shakes</h3>
                            </div>
                            <p className="text-sm leading-relaxed text-gray-400">
                                Premium shakes and waffles made with love. A taste that speaks for itself.
                            </p>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="text-sm font-semibold text-white mb-3">Quick Links</h4>
                            <ul className="space-y-2 text-sm">
                                {navItems.map((item) => (
                                    <li key={item.name}>
                                        <button
                                            onClick={() => handleClick(item)}
                                            className="hover:text-amber-400 transition-colors duration-300"
                                        >
                                            {item.name}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <h4 className="text-sm font-semibold text-white mb-3">Contact Info</h4>
                            <ul className="space-y-2 text-sm">
                                <li>Östra Hamngatan 30-34</li>
                                <li>031-232424</li>
                                <li>Mobile (For Waffle Orders & Inquiries): 0707712425</li>
                            </ul>

                        </div>

                        {/* Opening Hours */}
                        <div>
                            <h4 className="text-sm font-semibold text-white mb-3">Opening Hours</h4>
                            <ul className="space-y-2 text-sm">
                                <li className="flex justify-between">
                                    <span>Mon - Fri</span>
                                    <span className="text-amber-400">08:00 - 20:00</span>
                                </li>
                                <li className="flex justify-between">
                                    <span>Sat - Sun</span>
                                    <span className="text-amber-400">10:00 - 18:00</span>
                                </li>
                            </ul>

                        </div>
                    </div>

                    {/* Google Map */}
                    <div className="mt-10 w-full h-64 overflow-hidden shadow-lg">
                        <iframe
                            title="Albasha Location"
                            src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d2134.8391752281896!2d11.908857977002917!3d57.65122077384557!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zNTfCsDM5JzA0LjQiTiAxMcKwNTQnNDEuMiJF!5e0!3m2!1sen!2sin!4v1759818702773!5m2!1sen!2sin"
                            className="w-full h-full border-0"
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>

                    {/* Divider */}
                    <div className="border-t border-gray-700 mt-10 pt-5 text-center">
                        <p className="text-xs text-gray-500">
                            © {new Date().getFullYear()} <span className="text-white font-medium">Albasha Shakes & Waffles</span>. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>


        </div>
    );
};

export default AlbashaHomepage;