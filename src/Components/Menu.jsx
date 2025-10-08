import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom"; import { FiPlus } from "react-icons/fi";
import strawberry from "../assets/fruits/strawberry.png";
import blueberry from "../assets/fruits/blueberry.png";
import waffle from "../assets/fruits/waffle.png";
import shakesLogo from '../assets/Logo/shakes-logo.png';
import { Phone, Instagram, Music2 } from "lucide-react";



const menuData = {
  pancakes: [
    { name: "Mini Sweet Bites 9 st", description: "nutella, vit choklad, grädde, säsongsfrukter", price: "139 kr" },
    { name: "Mini Clouds 12 st", description: "nutella, mörk choklad, pistagesås, lotussås, pistagekross, oreosmulor, lotussmulor, grädde, säsongsfrukter", price: "149 kr" },
    { name: "American Pancakes Golden Stack", description: "nutella, lotussås, vit choklad, grädde, säsongfrukter", price: "149 kr" }
  ],
  crepes: [
    { name: "Nutella / Lutos / Oreo / Kinder / Kitkat / Rafaello", description: "Alla crepes serveras med grädde, färska frukter och olika säser", price: "129 kr" },
    { name: "Sweet Roll", description: "nutella, vit choklad, mörk choklad, pistagekross, grädde, säsongfrukter", price: "139 kr" },
    { name: "Pistachio Heaven", description: "nutella, pistagesås, pistagekross, grädde, säsongfrukter", price: "139 kr" },
    { name: "Dubai Nights", description: "nutella, kadayiftrådar, pistagesås, pistagekross, grädde, säsongfrukter", price: "179 kr" }
  ],
  belgianWaffles: [
    { name: "Nutella / Lutos / Oreo / Kinder / Kitkat / Rafaello", description: "Alla våfflor serveras med grädde, färska frukter och olika säser", price: "129 kr" },
    { name: "Royal Pistachio", description: "nutella, pistagesås, pistagekross, grädde, säsongfrukter", price: "139 kr" }
  ],
  crispyWaffles: [
    { name: "Jordgubbar", description: "Jordgubbsglass, Jordgubbar, grädde, Jordgubbsås, Jordgubbspärlor, florsocker", price: "89 kr" },
    { name: "Nutella", description: "Vaniliglass, Nutella, Grädde, Chokladkrokant, Ballerinakex, florsocker", price: "89 kr" },
    { name: "Bananasplit", description: "Vaniliglass, Banan, Grädde, Chokladsås, Minimaränger, florsocker", price: "89 kr" },
    { name: "Chokladbrownie", description: "Brownieglass, Grädde, Chokladkrokant, Chokladsås, florsocker", price: "89 kr" },
    { name: "Klassisk Frasvåffla", description: "Med grädde och sylt (Hjortron, Hallon, Florsocker)", price: "89 kr" }
  ],
  bubbleWaffles: [
    { name: "Oreo special", description: "Chokladglass, Grädde, Chokladsås, oreokex", price: "99 kr" },
    { name: "Blåbär", description: "Blåbärsglass, grädde, vit choklad, kokossströssel och blåbär", price: "99 kr" },
    { name: "Pistachio", description: "Pistageglass, pistagesås, pistagekross, grädde", price: "99 kr" },
    { name: "Jordgubbar", description: "Jordgubbsglass, Jordgubbar, grädde, Jordgubbsås", price: "99 kr" }
  ],
  hotDrinks: [
    { name: "Brygg kaffe", description: "", price: "34 kr" },
    { name: "Espresso Dubbel", description: "", price: "35 kr" },
    { name: "Espresso Enkel", description: "", price: "25 kr" },
    { name: "Espresso Macchiato", description: "", price: "35 kr" },
    { name: "Cortado", description: "", price: "45 kr" },
    { name: "Kaffe latte", description: "", price: "53 kr" },
    { name: "Caramel latte", description: "", price: "53 kr" },
    { name: "Cappucino", description: "", price: "49 kr" },
    { name: "Matcha latte", description: "", price: "60 kr" },
    { name: "Chai latte", description: "", price: "53 kr" },
    { name: "Americano", description: "", price: "39 kr" },
    { name: "Varm choklad", description: "", price: "49 kr" },
    { name: "Arabisk kaffe enkel", description: "", price: "30 kr" },
    { name: "Arabisk kaffe dubbel", description: "", price: "40 kr" },
    { name: "Te", description: "", price: "34 kr" }
  ],
  coldDrinks: [
    { name: "Is Latte", description: "", price: "45 kr" },
    { name: "Is americano", description: "", price: "39 kr" },
    { name: "Is chai latte", description: "", price: "53 kr" },
    { name: "Mjölk", description: "", price: "15 kr" }
  ],
  mocktails: [
    { name: "Mohjito", description: "", price: "89 kr" },
    { name: "Lime strawberry Splash", description: "", price: "89 kr" },
    { name: "Mohjito Hallon", description: "", price: "89 kr" },
    { name: "Citrus Passion", description: "", price: "89 kr" },
    { name: "Coconut Twist", description: "", price: "89 kr" },
    { name: "Sour Bliss", description: "", price: "89 kr" }
  ],
  milkshakes: [
    { name: "Avokado", description: "", price: "89 kr" },
    { name: "Mango", description: "", price: "75 kr" },
    { name: "Jordgubb", description: "", price: "75 kr" },
    { name: "Blåbär", description: "", price: "75 kr" },
    { name: "Oreo", description: "", price: "65 kr" },
    { name: "Lutos", description: "", price: "65 kr" }
  ],
  fruitSalads: [
    { name: "Exotisk frukt salad", description: "Färska frukter i bitar, Ashta (arabisk grädde), Honung, nötter, apelsinjuice, Kondenserad mjölk (Nestle), grädde", price: "139 kr" },
    { name: "Dubai Frukt salad", description: "Färska frukter i bitar, kadayiftrådar, nutella, pistagesås, apelsinjuice, nötter, grädde", price: "139 kr" }
  ],
  emperor: [
    { name: "Avokado Emperor", description: "Färska frukter i bitar, Avokado milkshake, honung, nötter, grädde, Ashta (arabisk grädde)", price: "139 kr" },
    { name: "Jordgubb Emperor", description: "Färska frukter i bitar, jordgubb milkshake, honung, nötter, grädde, Ashta (arabisk grädde)", price: "129 kr" },
    { name: "Banan Emperor", description: "Färska frukter i bitar, Bananmilkshake, honung, nötter, grädde, Ashta (arabisk grädde)", price: "129 kr" }
  ],
  dubaiCap: [
    { name: "Dubai cap", description: "Färska jordgubbar, nutella, kadayiftrådar, pistagesås, pistagekross", price: "109 kr" }
  ]
};

const WafflesMenu = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("belgianWaffles");
  const [activeSubFilter, setActiveSubFilter] = useState("Belgian Waffles");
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

  const categories = [
    { key: "pancakes", label: "PANCAKES" },
    { key: "crepes", label: "CREPES" },
    { key: "belgianWaffles", label: "BELGIAN WAFFLES" },
    { key: "crispyWaffles", label: "FRASVÅFFLA(CRISPY)" },
    { key: "bubbleWaffles", label: "BUBBLEVÅFFLA(BUBBLE WAFFLE)" },
    { key: "hotDrinks", label: "VARMA DRYCKER" },
    { key: "coldDrinks", label: "KALLA DRYCKER" },
    { key: "mocktails", label: "MOCKTAIL" },
    { key: "milkshakes", label: "MILKSHAKE" },
    { key: "fruitSalads", label: "FRUKT SALAD" },
    { key: "emperor", label: "EMPEROR" },
    { key: "dubaiCap", label: "DUBAI CAP" }
  ];

  const subFilters = [
    { key: "belgianWaffles", label: "Belgian Waffles" },
    { key: "crispyWaffles", label: "Crispy Waffles" },
    { key: "bubbleWaffles", label: "Bubble Waffles" }
  ];

  const handleCategoryClick = (categoryKey) => {
    setActiveCategory(categoryKey);
    if (["belgianWaffles", "crispyWaffles", "bubbleWaffles"].includes(categoryKey)) {
      setActiveSubFilter(categoryKey === "belgianWaffles" ? "Belgian Waffles" :
        categoryKey === "crispyWaffles" ? "Crispy Waffles" : "Bubble Waffles");
    }
  };

  const handleSubFilterClick = (filter) => {
    setActiveSubFilter(filter.label);
    setActiveCategory(filter.key);
  };

  const showSubFilters = ["belgianWaffles", "crispyWaffles", "bubbleWaffles"].includes(activeCategory);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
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

      {/* Main Content */}
      <main className="flex-grow pt-20">
        <section className="bg-[#1C5B42] poppins-regular min-h-screen font-sans px-2 py-8 relative overflow-hidden">
          {/* Top Navigation */}
          <nav className="flex justify-center gap-4 font-medium text-white mb-10 text-sm md:text-base flex-wrap">
            {categories.map((category) => (
              <button
                key={category.key}
                onClick={() => handleCategoryClick(category.key)}
                className={`hover:text-yellow-500 whitespace-nowrap px-3 py-1 rounded-full transition-colors ${activeCategory === category.key
                  ? "bg-white text-[#CEAD41] border border-[#CEAD41] border-b-[4px] font-semibold"
                  : ""
                  }`}
              >
                {category.label}
              </button>
            ))}
          </nav>

          {/* Sub Filters */}
          {showSubFilters && (
            <div className="max-w-4xl mx-auto flex justify-start gap-2 mb-8 text-sm px-2 md:px-0">
              {subFilters.map((filter) => (
                <button
                  key={filter.key}
                  onClick={() => handleSubFilterClick(filter)}
                  className={`px-3 py-1 rounded-full font-medium transition-colors ${activeSubFilter === filter.label
                    ? "bg-[#CEAD41] text-white"
                    : "border border-[#CEAD41] text-[#CEAD41]"
                    }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          )}

          {/* Fruit Decorations */}
          <img
            src={strawberry}
            alt="strawberry"
            className="hidden md:block absolute top-30 left-[4%] w-18 md:w-28 lg:w-32 opacity-90"
          />
          <img
            src={blueberry}
            alt="blueberry"
            className="hidden md:block absolute top-32 right-[8%] w-24 md:w-32 lg:w-36 opacity-90"
          />
          <img
            src={waffle}
            alt="waffle"
            className="hidden md:block absolute bottom-6 right-[8%] w-40 md:w-40 lg:w-60 opacity-95"
          />

          {/* Menu Grid */}
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
            {menuData[activeCategory]?.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-sm px-4 py-3 flex justify-between items-center transition-all 
                           border-t border-r border-b border-[#889DE3] border-l-[5px] border-l-[#889DE3] hover:shadow-md"
              >
                <div className="flex-1">
                  <h3 className="text-base font-semibold text-gray-800">{item.name}</h3>
                  <p className="text-gray-600 text-xs mt-1">{item.description}</p>
                </div>
                <div className="flex flex-col items-end ml-4">
                  <span className="font-semibold text-[#1E1E1E] text-sm whitespace-nowrap">
                    {item.price}
                  </span>
                 
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className={`py-12 ${darkMode ? 'bg-[#1C5B42]' : 'bg-[#1C5B42]'} text-gray-300`}>
        <div className="container poppins-regular mx-auto px-6">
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

export default WafflesMenu;