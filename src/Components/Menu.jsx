import React, { useState } from "react";
import { FiPlus } from "react-icons/fi";
import strawberry from "../assets/fruits/strawberry.png";
import blueberry from "../assets/fruits/blueberry.png";
import waffle from "../assets/fruits/waffle.png";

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
  const [activeCategory, setActiveCategory] = useState("belgianWaffles");
  const [activeSubFilter, setActiveSubFilter] = useState("Belgian Waffles");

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
    <section className="bg-[#1C5B42] poppins-regular min-h-screen font-sans px-2 py-8 relative overflow-hidden">
      {/* Top Navigation */}
      <nav className="flex justify-center gap-4 font-medium text-white mb-10 text-sm md:text-base flex-wrap">
        {categories.map((category) => (
          <button
            key={category.key}
            onClick={() => handleCategoryClick(category.key)}
            className={`hover:text-yellow-500 whitespace-nowrap px-3 py-1 rounded-full transition-colors ${
              activeCategory === category.key 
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
              className={`px-3 py-1 rounded-full font-medium transition-colors ${
                activeSubFilter === filter.label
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
              <button className="mt-2 bg-[#eef1fb] p-1.5 rounded-full hover:bg-yellow-100 transition">
                <FiPlus size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WafflesMenu;