import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import shakesLogo from '../assets/Logo/shakes-logo.png';
import { Phone, Instagram, Music2 } from "lucide-react";



const AboutSection = () => {
      const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [darkMode, setDarkMode] = useState(false);
    const navigate = useNavigate();


    // Auto slide functionality
 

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
    <section className="relative py-6 poppins-regular bg-white overflow-hidden">

       <header className="fixed poppins-regular top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm transition-all duration-300">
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
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-green-50 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-50 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-lime-50 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mt-20 mb-16">
          <h1 className="text-3xl md:text-4xl font-bold text-[#1C5B42] mb-6">
            Our Story
          </h1>
          <div className="w-32 h-1 bg-[#1C5B42] mx-auto rounded-full mb-4"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From a humble beginning to becoming your favorite neighborhood destination for artisanal waffles and handcrafted shakes.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center mb-8">
          {/* Image Stack */}
          <div className="relative max-w-md mx-auto lg:mx-0">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
              <img
                src="https://images.unsplash.com/photo-1562376552-7d13ac19d8a9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
                alt="Artisanal Waffles"
                className="w-full h-64 object-cover md:h-72 lg:h-80"
              />
            </div>

            <div className="absolute top-5 -left-5 z-0 rounded-2xl overflow-hidden shadow-lg transform -rotate-4">
              <img
                src="https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
                alt="Handcrafted Shakes"
                className="w-full h-52 object-cover md:h-60 lg:h-64"
              />
            </div>

            <div className="absolute -bottom-3 -right-3 w-20 h-20 bg-[#1C5B42] rounded-full opacity-20 animate-pulse"></div>
          </div>

          {/* Text Content */}
          <div className="space-y-4 text-center lg:text-left">
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900 leading-snug">
              Crafting Sweet Memories, One Waffle at a Time
            </h2>

            <p className="text-base md:text-md text-gray-600 leading-relaxed">
              What began as a humble food cart in downtown has blossomed into your favorite
              neighborhood sanctuary for extraordinary waffles and hand-spun shakes. Our passion
              for perfection drives us to create unforgettable experiences in every bite.
            </p>

            <div className="space-y-2">
              <div className="flex items-center justify-center lg:justify-start space-x-2">
                <div className="w-2 h-2 bg-[#1C5B42] rounded-full"></div>
                <span className="text-gray-700 text-sm md:text-base">
                  100% organic, locally sourced ingredients
                </span>
              </div>
              <div className="flex items-center justify-center lg:justify-start space-x-2">
                <div className="w-2 h-2 bg-[#1C5B42] rounded-full"></div>
                <span className="text-gray-700 text-sm md:text-base">
                  Made fresh to order, never pre-made
                </span>
              </div>
              <div className="flex items-center justify-center lg:justify-start space-x-2">
                <div className="w-2 h-2 bg-[#1C5B42] rounded-full"></div>
                <span className="text-gray-700 text-sm md:text-base">
                  Family recipes with a modern twist
                </span>
              </div>
            </div>

            <button className="group relative bg-[#1C5B42] hover:bg-[#164A35] text-white font-semibold py-2 px-5 rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
              <span className="relative z-10">Discover Our Menu</span>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 rounded-full transition-opacity duration-300"></div>
            </button>
          </div>
        </div>


        {/* Stats Section */}
        <div className="bg-[#1C5B42] rounded-2xl p-5 md:p-8 text-white mb-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold mb-1">50K+</div>
              <div className="text-green-100 text-sm md:text-base">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold mb-1">75+</div>
              <div className="text-green-100 text-sm md:text-base">Unique Flavors</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold mb-1">5</div>
              <div className="text-green-100 text-sm md:text-base">Local Locations</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold mb-1">100%</div>
              <div className="text-green-100 text-sm md:text-base">Fresh Daily</div>
            </div>
          </div>
        </div>

        {/* Our Journey */}
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1C5B42] mb-8">Our Journey</h2>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-green-100"></div>

            {/* Timeline items */}
            <div className="space-y-8">
              {/* Item 1 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-6 mb-4 md:mb-0 md:text-right">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-1">2015</h3>
                  <h4 className="text-lg md:text-xl font-semibold text-[#1C5B42] mb-2">The Beginning</h4>
                  <p className="text-gray-600 text-sm md:text-base">
                    Started as a small food cart in downtown, serving classic Belgian waffles and homemade shakes.
                  </p>
                </div>
                <div className="w-5 h-5 rounded-full bg-[#1C5B42] border-3 border-white shadow-lg z-10"></div>
                <div className="md:w-1/2 md:pl-6 mt-4 md:mt-0">
                  <img
                    src="https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                    alt="Food cart beginning"
                    className="rounded-lg shadow-md w-full h-40 object-cover md:h-48"
                  />
                </div>
              </div>

              {/* Item 2 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-6 mb-4 md:mb-0 order-2 md:order-1">
                  <img
                    src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                    alt="First store opening"
                    className="rounded-lg shadow-md w-full h-40 object-cover md:h-48"
                  />
                </div>
                <div className="w-5 h-5 rounded-full bg-[#1C5B42] border-3 border-white shadow-lg z-10 order-1 md:order-2"></div>
                <div className="md:w-1/2 md:pl-6 mt-4 md:mt-0 order-3">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-1">2017</h3>
                  <h4 className="text-lg md:text-xl font-semibold text-[#1C5B42] mb-2">First Store Opening</h4>
                  <p className="text-gray-600 text-sm md:text-base">
                    Opened our first brick-and-mortar location, expanding our menu with seasonal specialties.
                  </p>
                </div>
              </div>

              {/* Item 3 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-6 mb-4 md:mb-0 md:text-right">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-1">2020</h3>
                  <h4 className="text-lg md:text-xl font-semibold text-[#1C5B42] mb-2">Community Recognition</h4>
                  <p className="text-gray-600 text-sm md:text-base">
                    Voted "Best Dessert Spot" and recognized for sourcing ingredients from local farmers.
                  </p>
                </div>
                <div className="w-5 h-5 rounded-full bg-[#1C5B42] border-3 border-white shadow-lg z-10"></div>
                <div className="md:w-1/2 md:pl-6 mt-4 md:mt-0">
                  <img
                    src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                    alt="Awards and recognition"
                    className="rounded-lg shadow-md w-full h-40 object-cover md:h-48"
                  />
                </div>
              </div>

              {/* Item 4 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-6 mb-4 md:mb-0 order-2 md:order-1">
                  <img
                    src="https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                    alt="Fifth location opening"
                    className="rounded-lg shadow-md w-full h-40 object-cover md:h-48"
                  />
                </div>
                <div className="w-5 h-5 rounded-full bg-[#1C5B42] border-3 border-white shadow-lg z-10 order-1 md:order-2"></div>
                <div className="md:w-1/2 md:pl-6 mt-4 md:mt-0 order-3">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-1">2023</h3>
                  <h4 className="text-lg md:text-xl font-semibold text-[#1C5B42] mb-2">Expanding Horizons</h4>
                  <p className="text-gray-600 text-sm md:text-base">
                    Opened our fifth location and launched our recipe book, continuing to innovate our menu.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>


        {/* Values Section */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-3xl p-6 md:p-8 shadow-lg mb-12">
          <h3 className="text-2xl md:text-3xl font-bold text-center text-[#1C5B42] mb-8">Our Promise to You</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center group hover:transform hover:scale-105 transition-all duration-300">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-md flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
                <span className="text-2xl">🌱</span>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Quality First</h4>
              <p className="text-gray-600 text-sm md:text-base">We source only the finest organic ingredients for every creation</p>
            </div>

            <div className="text-center group hover:transform hover:scale-105 transition-all duration-300">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-md flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
                <span className="text-2xl">✨</span>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Creative Excellence</h4>
              <p className="text-gray-600 text-sm md:text-base">Innovative recipes that push the boundaries of flavor</p>
            </div>

            <div className="text-center group hover:transform hover:scale-105 transition-all duration-300">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-md flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
                <span className="text-2xl">❤️</span>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Community Love</h4>
              <p className="text-gray-600 text-sm md:text-base">Supporting local farmers and creating joyful moments together</p>
            </div>
          </div>


        </div>

        


      </div>
      <section>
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
        
      </section>

      {/* Custom animations */}
      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  );
};

export default AboutSection;