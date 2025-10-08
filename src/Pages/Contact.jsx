import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom"; import { FiPlus } from "react-icons/fi";import { Instagram, Music2, Phone, Mail } from 'lucide-react';
import shakesLogo from '../assets/Logo/shakes-logo.png';

const ContactPage = () => {
       const [isMenuOpen, setIsMenuOpen] = useState(false);
       const [darkMode, setDarkMode] = useState(false);
       const navigate = useNavigate();


  const navItems = [
    { name: "Hem", type: "route", path: "/" },
    { name: "Meny", type: "route", path: "/menu" },
    { name: "Om oss", type: "route", path: "/about" },
    { name: "Kontakt", type: "route", path: "/contact" },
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
    <div className="relative poppins-regular min-h-screen bg-white">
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
                        {[
                            { name: "Hem", path: "/" },
                            { name: "Meny", path: "/menu" },
                            { name: "Om oss", path: "/about" },
                            { name: "Kontakt", path: "/contact" },
                        ].map((item) => (
                            <Link
                                key={item.name}
                                to={item.path}
                                className="text-sm font-medium text-[#1C5B42] hover:text-[#4C8A69] transition-colors relative group"
                            >
                                {item.name}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#1C5B42] transition-all group-hover:w-full"></span>
                            </Link>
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
                            {["Hem", "Meny", "Om oss", "Kontakt"].map((item) => {
                                let path = "#"; // default path

                                if (item === "Hem") path = "/";
                                else if (item === "Meny") path = "/menu";
                                else if (item === "Om oss") path = "/about";
                                else if (item === "Kontakt") path = "/contact";

                                return (
                                    <Link
                                        key={item}
                                        to={path}
                                        className="text-[#1C5B42] font-medium text-sm py-2 hover:text-[#4C8A69] transition-colors"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        {item}
                                    </Link>
                                );
                            })}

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
                           
                        </div>
                    </div>
                )}
            </header>

      {/* Page Content */}
      <main className="pt-[120px] pb-12">
        <section className="max-w-6xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1C5B42] mb-3">Get in Touch</h2>
            <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto">
              We'd love to hear from you! Whether you have questions about our menu, locations, or want to collaborate, feel free to reach out.
            </p>
          </div>

          {/* Contact Info & Form */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-3xl p-8 shadow-lg space-y-6">
              <h3 className="text-2xl font-semibold text-[#1C5B42]">Contact Information</h3>
              <p className="text-gray-700">Reach us via phone, email, or social media!</p>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Phone className="text-[#1C5B42]" />
                  <span className="text-gray-700">031-232424</span>
                </div>
              
                <div className="flex items-center space-x-3">
                  <Instagram className="text-[#1C5B42]" />
                  <a href="https://www.instagram.com/wafflesandshakes.swe" className="text-gray-700 hover:text-[#4C8A69] transition-colors">
                    @wafflesandshakes.swe
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <Music2 className="text-[#1C5B42]" />
                  <a href="https://www.tiktok.com/@wafflesandshakes" className="text-gray-700 hover:text-[#4C8A69] transition-colors">
                    @wafflesandshakes
                  </a>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="text-lg font-semibold text-[#1C5B42] mb-2">Opening Hours</h4>
                <ul className="text-gray-700 space-y-1">
                  <li className="flex justify-between"><span>Mon - Fri</span><span>08:00 - 20:00</span></li>
                  <li className="flex justify-between"><span>Sat - Sun</span><span>10:00 - 18:00</span></li>
                </ul>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <h3 className="text-2xl font-semibold text-[#1C5B42] mb-6">Send us a Message</h3>
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#1C5B42]"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#1C5B42]"
                />
                <textarea
                  placeholder="Your Message"
                  rows={5}
                  className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#1C5B42]"
                ></textarea>
                <button
                  type="submit"
                  className="w-full bg-[#1C5B42] text-white font-semibold py-2 px-5 rounded-full hover:bg-[#164A35] transition-all duration-300 hover:shadow-lg"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>

          {/* Map Section */}
         
        </section>
      </main>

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
                                    <h3 className="ml-2 text-lg font-semibold text-white">Waffles & Shakes</h3>
                                </div>
                                <p className="text-sm leading-relaxed text-gray-400">
                                    Premium milkshakes och våfflor gjorda med kärlek. En smak som talar för sig själv.
                                </p>
                            </div>
    
                            {/* Quick Links */}
                            <div>
                                <h4 className="text-sm font-semibold text-white mb-3">Snabblänkar</h4>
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
                                <h4 className="text-sm font-semibold text-white mb-3">Kontaktinformation</h4>
                                <ul className="space-y-2 text-sm">
                                    <li>Östra Hamngatan 30-34</li>
                                    <li>031-232424</li>
                                    <li>Mobil (För våffelbeställningar & förfrågningar): 0707712425</li>
                                </ul>
                            </div>
    
                            {/* Opening Hours */}
                            <div>
                                <h4 className="text-sm font-semibold text-white mb-3">Öppettider</h4>
                                <ul className="space-y-2 text-sm">
                                    <li className="flex justify-between">
                                        <span>Mån - Fre</span>
                                        <span className="text-amber-400">08:00 - 20:00</span>
                                    </li>
                                    <li className="flex justify-between">
                                        <span>Lör - Sön</span>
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
                                © {new Date().getFullYear()} <span className="text-white font-medium">Albasha Milkshakes & Våfflor</span>. Alla rättigheter förbehållna.
                            </p>
                        </div>
                    </div>
                </footer>
    </div>
  );
};

export default ContactPage;
