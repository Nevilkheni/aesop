"use client";
import { useState, useEffect } from "react";
import { RiArrowDownSLine } from "react-icons/ri";
import { RiArrowDropLeftLine } from "react-icons/ri";
import { RiArrowDropRightLine } from "react-icons/ri";

export default function Sidebar({ menuOpen, setMenuOpen }) {
  const [openItems, setOpenItems] = useState({});
  const [openSubItems, setOpenSubItems] = useState({});
  const [languageOpen, setLanguageOpen] = useState(false);

  const [changelgOpen, setSearchOpen] = useState(false);

  const toggleItem = (index) => {
    setOpenItems((prev) => ({
      [index]: !prev[index],
    }));
    setOpenSubItems({});
  };

  const toggleSubItem = (parentIndex, subIndex) => {
    setOpenSubItems((prev) => ({
      [parentIndex]: prev[parentIndex] === subIndex ? null : subIndex,
    }));
  };

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <div
      className={`fixed top-15 right-0 h-full w-full cursor-pointer bg-[#fffef2] shadow-lg z-50 transform transition-transform duration-300 flex flex-col border-y-1 border-gray-200 pb-14
      ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
    >
      <div className="overflow-y-auto flex-1">
        <div className="border-b border-gray-200">
          <button
            onClick={() => toggleItem(0)}
            className="w-full px-5 flex items-center justify-between py-3.5 text-left text-black text-sm font-normal hover:font-semibold transition"
          >
            New & Notable
            <RiArrowDownSLine
              className={`h-5 w-5 transition-transform duration-300 cursor-pointer ${
                openItems[0] ? "rotate-180" : ""
              }`}
            />
          </button>
          {openItems[0] && (
            <div className="pl-6 pr-3 pb-3 text-sm bg-[#f6f5e8] text-black space-y-6 py-4">
              <div>
                <button
                  onClick={() => toggleSubItem(0, 0)}
                  className="w-full flex justify-between items-center py-1 text-left hover:text-black cursor-pointer"
                >
                  New additions
                  <RiArrowDownSLine
                    className={`h-4 w-4 transition-transform duration-300 ${
                      openSubItems[0] === 0 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openSubItems[0] === 0 && (
                  <div className="ml-6 mt-3 space-y-7 py-2 text-black">
                    <p className="hover:text-black cursor-pointer">
                      Evergreen Exhilaration
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      Lucent Facial Refiner
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      Eleos Nourishing Body CleanserF
                    </p>
                  </div>
                )}
              </div>

              <div>
                <button
                  onClick={() => toggleSubItem(0, 1)}
                  className="w-full flex justify-between items-center py-1 text-left hover:text-black cursor-pointer"
                >
                  Notable formulations
                  <RiArrowDownSLine
                    className={`h-4 w-4 transition-transform duration-300 ${
                      openSubItems[0] === 1 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openSubItems[0] === 1 && (
                  <div className="ml-6 mt-3 space-y-7 py-2 text-black">
                    <p className="hover:text-black cursor-pointer">
                      Resurrection Aromatique Hand Wash
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      Resurrection Aromatique Hand Balm
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      Post-Poo Drops
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      Geranium Leaf Body Cleanser
                    </p>
                  </div>
                )}
              </div>

              <p className="hover:text-black cursor-pointer">
                Explore Recommendations
              </p>
              <p className="hover:text-black cursor-pointer">Evergreen Party</p>
            </div>
          )}
        </div>

        <div className="border-b border-gray-200">
          <button
            onClick={() => toggleItem(1)}
            className="w-full px-5 flex items-center justify-between py-3.5 text-left text-black text-sm font-normal hover:font-semibold transition"
          >
            Skin Care
            <RiArrowDownSLine
              className={`h-5 w-5 transition-transform duration-300 cursor-pointer ${
                openItems[1] ? "rotate-180" : ""
              }`}
            />
          </button>
          {openItems[1] && (
            <div className="pl-6 pr-3 pb-3 text-sm bg-[#f6f5e8] text-black space-y-6 py-4">
              <div>
                <button
                  onClick={() => toggleSubItem(1, 0)}
                  className="w-full flex justify-between items-center py-1 text-left hover:text-black cursor-pointer"
                >
                  Discover Skin Care
                  <RiArrowDownSLine
                    className={`h-4 w-4 transition-transform duration-300 ${
                      openSubItems[1] === 0 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openSubItems[1] === 0 && (
                  <div className="ml-6 mt-3 space-y-7 py-2 text-black">
                    <p className="hover:text-black cursor-pointer">
                      Cleansers & Exfoliants
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      Treat & Masque
                    </p>
                    <p className="hover:text-black cursor-pointer">Toners</p>
                    <p className="hover:text-black cursor-pointer">
                      Hydrators & Moisturisers
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      Eye & Lip Care
                    </p>
                    <p className="hover:text-black cursor-pointer">Shaving</p>
                    <p className="hover:text-black cursor-pointer">Sun Care</p>
                    <p className="hover:text-black cursor-pointer">
                      Skin Care Kits
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      See all Skin CareF
                    </p>
                  </div>
                )}
              </div>

              <div>
                <button
                  onClick={() => toggleSubItem(1, 1)}
                  className="w-full flex justify-between items-center py-1 text-left hover:text-black cursor-pointer"
                >
                  Skin type or concern
                  <RiArrowDownSLine
                    className={`h-4 w-4 transition-transform duration-300 ${
                      openSubItems[1] === 1 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openSubItems[1] === 1 && (
                  <div className="ml-6 mt-3 space-y-7 py-2 text-black">
                    <p className="hover:text-black cursor-pointer">Normal</p>
                    <p className="hover:text-black cursor-pointer">Dry</p>
                    <p className="hover:text-black cursor-pointer">Oily</p>
                    <p className="hover:text-black cursor-pointer">
                      Combination
                    </p>
                    <p className="hover:text-black cursor-pointer">Mature</p>
                    <p className="hover:text-black cursor-pointer">Congested</p>
                  </div>
                )}
              </div>

              <div>
                <button
                  onClick={() => toggleSubItem(1, 2)}
                  className="w-full flex justify-between items-center py-1 text-left hover:text-black cursor-pointer"
                >
                  Seasonal Skin Care
                  <RiArrowDownSLine
                    className={`h-4 w-4 transition-transform duration-300 ${
                      openSubItems[1] === 2 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openSubItems[1] === 2 && (
                  <div className="ml-6 mt-3 space-y-7 py-2 text-black">
                    <p className="hover:text-black cursor-pointer">Summer</p>
                    <p className="hover:text-black cursor-pointer">Winter</p>
                  </div>
                )}
              </div>

              <p className="hover:text-black cursor-pointer">
                Explore skin care
              </p>
              <p className="hover:text-black cursor-pointer">
                Understanding your skin
              </p>
            </div>
          )}
        </div>

        <div className="border-b border-gray-200">
          <button
            onClick={() => toggleItem(2)}
            className="w-full px-5 flex items-center justify-between py-3.5 text-left text-black text-sm font-normal hover:font-semibold transition"
          >
            Hand & Body
            <RiArrowDownSLine
              className={`h-5 w-5 transition-transform duration-300 cursor-pointer ${
                openItems[2] ? "rotate-180" : ""
              }`}
            />
          </button>
          {openItems[2] && (
            <div className="pl-6 pr-3 pb-3 text-sm bg-[#f6f5e8] text-black space-y-6 py-4">
              <div>
                <button
                  onClick={() => toggleSubItem(2, 0)}
                  className="w-full flex justify-between items-center py-1 text-left hover:text-black cursor-pointer"
                >
                  Discover Hand & Body
                  <RiArrowDownSLine
                    className={`h-4 w-4 transition-transform duration-300 ${
                      openSubItems[2] === 0 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openSubItems[2] === 0 && (
                  <div className="ml-6 mt-3 space-y-7 py-2 text-black">
                    <p className="hover:text-black cursor-pointer">
                      Hand Washes & Balms
                    </p>
                    <p className="hover:text-black cursor-pointer">Bar Soaps</p>
                    <p className="hover:text-black cursor-pointer">
                      Body Cleansers & Scrubs
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      Body Balms & Oils
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      Oral Care & Deodorants
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      See all Hand & Body
                    </p>
                  </div>
                )}
              </div>

              <div>
                <button
                  onClick={() => toggleSubItem(2, 1)}
                  className="w-full flex justify-between items-center py-1 text-left hover:text-black cursor-pointer"
                >
                  Daily essentials
                  <RiArrowDownSLine
                    className={`h-4 w-4 transition-transform duration-300 ${
                      openSubItems[2] === 1 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openSubItems[2] === 1 && (
                  <div className="ml-6 mt-3 space-y-7 py-2 text-black">
                    <p className="hover:text-black cursor-pointer">Déodorant</p>
                    <p className="hover:text-black cursor-pointer">
                      Herbal Deodorant Roll-On
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      Resurrection Rinse-Free Hand Mist
                    </p>
                  </div>
                )}
              </div>

              <p className="hover:text-black cursor-pointer">
                Explore hands & body
              </p>
            </div>
          )}
        </div>

        <div className="border-b border-gray-200">
          <button
            onClick={() => toggleItem(3)}
            className="w-full px-5 flex items-center justify-between py-3.5 text-left text-black text-sm font-normal hover:font-semibold transition"
          >
            Fragrance
            <RiArrowDownSLine
              className={`h-5 w-5 transition-transform duration-300 cursor-pointer ${
                openItems[3] ? "rotate-180" : ""
              }`}
            />
          </button>
          {openItems[3] && (
            <div className="pl-6 pr-3 pb-3 text-sm bg-[#f6f5e8] text-black space-y-6 py-4">
              <div>
                <button
                  onClick={() => toggleSubItem(3, 0)}
                  className="w-full flex justify-between items-center py-1 text-left hover:text-black cursor-pointer"
                >
                  Discover Fragrance
                  <RiArrowDownSLine
                    className={`h-4 w-4 transition-transform duration-300 ${
                      openSubItems[3] === 0 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openSubItems[3] === 0 && (
                  <div className="ml-6 mt-3 space-y-7 py-2 text-black">
                    <p className="hover:text-black cursor-pointer">Floral</p>
                    <p className="hover:text-black cursor-pointer">Fresh</p>
                    <p className="hover:text-black cursor-pointer">Opulent</p>
                    <p className="hover:text-black cursor-pointer">
                      See all Fragrance
                    </p>
                  </div>
                )}
              </div>

              <div>
                <button
                  onClick={() => toggleSubItem(3, 1)}
                  className="w-full flex justify-between items-center py-1 text-left hover:text-black cursor-pointer"
                >
                  Recent addition
                  <RiArrowDownSLine
                    className={`h-4 w-4 transition-transform duration-300 ${
                      openSubItems[3] === 1 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openSubItems[3] === 1 && (
                  <div className="ml-6 mt-3 space-y-7 py-2 text-black">
                    <p className="hover:text-black cursor-pointer">
                      Aurner Eau de Parfum
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      Fragrance Anthology Volume I
                    </p>
                  </div>
                )}
              </div>

              <p className="hover:text-black cursor-pointer">
                Find your ideal fragrance
              </p>
              <p className="hover:text-black cursor-pointer">
                Explore Fragrance
              </p>
            </div>
          )}
        </div>

        <div className="border-b border-gray-200">
          <button
            onClick={() => toggleItem(4)}
            className="w-full px-5 flex items-center justify-between py-3.5 text-left text-black text-sm font-normal hover:font-semibold transition"
          >
            Home
            <RiArrowDownSLine
              className={`h-5 w-5 transition-transform duration-300 cursor-pointer ${
                openItems[4] ? "rotate-180" : ""
              }`}
            />
          </button>
          {openItems[4] && (
            <div className="pl-6 pr-3 pb-3 text-sm bg-[#f6f5e8] text-black space-y-6 py-4">
              <div>
                <button
                  onClick={() => toggleSubItem(4, 0)}
                  className="w-full flex justify-between items-center py-1 text-left hover:text-black cursor-pointer"
                >
                  Discover Home
                  <RiArrowDownSLine
                    className={`h-4 w-4 transition-transform duration-300 ${
                      openSubItems[4] === 0 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openSubItems[4] === 0 && (
                  <div className="ml-6 mt-3 space-y-7 py-2 text-black">
                    <p className="hover:text-black cursor-pointer">
                      Room Sprays
                    </p>
                    <p className="hover:text-black cursor-pointer">Incense</p>
                    <p className="hover:text-black cursor-pointer">Candles</p>
                    <p className="hover:text-black cursor-pointer">
                      Oil Burner Blends
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      Design Objects
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      Bathroom Deodorisers & Pets
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      See all Home
                    </p>
                  </div>
                )}
              </div>

              <div>
                <button
                  onClick={() => toggleSubItem(4, 1)}
                  className="w-full flex justify-between items-center py-1 text-left hover:text-black cursor-pointer"
                >
                  Aromatic offerings
                  <RiArrowDownSLine
                    className={`h-4 w-4 transition-transform duration-300 ${
                      openSubItems[4] === 1 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openSubItems[4] === 1 && (
                  <div className="ml-6 mt-3 space-y-7 py-2 text-black">
                    <p className="hover:text-black cursor-pointer">
                      Post-Poo Drops
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      States of Being: Aromatique Room Spray Trio
                    </p>
                  </div>
                )}
              </div>

              <p className="hover:text-black cursor-pointer">
                WellExplore Homeness
              </p>
            </div>
          )}
        </div>

        <div className="border-b border-gray-200">
          <button
            onClick={() => toggleItem(5)}
            className="w-full px-5 flex items-center justify-between py-3.5 text-left text-black text-sm font-normal hover:font-semibold transition"
          >
            Hair
            <RiArrowDownSLine
              className={`h-5 w-5 transition-transform duration-300 cursor-pointer ${
                openItems[5] ? "rotate-180" : ""
              }`}
            />
          </button>
          {openItems[5] && (
            <div className="pl-6 pr-3 pb-3 text-sm bg-[#f6f5e8] text-black space-y-6 py-4">
              <div>
                <button
                  onClick={() => toggleSubItem(5, 0)}
                  className="w-full flex justify-between items-center py-1 text-left hover:text-black cursor-pointer"
                >
                  Discover Hair
                  <RiArrowDownSLine
                    className={`h-4 w-4 transition-transform duration-300 ${
                      openSubItems[5] === 0 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openSubItems[5] === 0 && (
                  <div className="ml-6 mt-3 space-y-7 py-2 text-black">
                    <p className="hover:text-black cursor-pointer">
                      Shampoo & Conditioner
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      Hair Treatments
                    </p>
                    <p className="hover:text-black cursor-pointer">Grooming</p>
                    <p className="hover:text-black cursor-pointer">
                      See all Hair
                    </p>
                  </div>
                )}
              </div>

              <div>
                <button
                  onClick={() => toggleSubItem(5, 1)}
                  className="w-full flex justify-between items-center py-1 text-left hover:text-black cursor-pointer"
                >
                  Bathroom staples
                  <RiArrowDownSLine
                    className={`h-4 w-4 transition-transform duration-300 ${
                      openSubItems[5] === 1 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openSubItems[5] === 1 && (
                  <div className="ml-6 mt-3 space-y-7 py-2 text-black">
                    <p className="hover:text-black cursor-pointer">Shampoo</p>
                    <p className="hover:text-black cursor-pointer">
                      Conditioner
                    </p>
                  </div>
                )}
              </div>

              <p className="hover:text-black cursor-pointer">Explore hair</p>
            </div>
          )}
        </div>

        <div className="border-b border-gray-200">
          <button
            onClick={() => toggleItem(6)}
            className="w-full px-5 flex items-center justify-between py-3.5 text-left text-black text-sm font-normal hover:font-semibold transition"
          >
            Travel
            <RiArrowDownSLine
              className={`h-5 w-5 transition-transform duration-300 cursor-pointer ${
                openItems[6] ? "rotate-180" : ""
              }`}
            />
          </button>
          {openItems[6] && (
            <div className="pl-6 pr-3 pb-3 text-sm bg-[#f6f5e8] text-black space-y-6 py-4">
              <div>
                <button
                  onClick={() => toggleSubItem(6, 0)}
                  className="w-full flex justify-between items-center py-1 text-left hover:text-black cursor-pointer"
                >
                  Discover Kits & Travel
                  <RiArrowDownSLine
                    className={`h-4 w-4 transition-transform duration-300 ${
                      openSubItems[6] === 0 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openSubItems[6] === 0 && (
                  <div className="ml-6 mt-3 space-y-7 py-2 text-black">
                    <p className="hover:text-black cursor-pointer">
                      In-flight essentials
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      For the commute
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      Travel Kit
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      All Travel
                    </p>
                  </div>
                )}
              </div>

              <div>
                <button
                  onClick={() => toggleSubItem(6, 1)}
                  className="w-full flex justify-between items-center py-1 text-left hover:text-black cursor-pointer"
                >
                  Travel companions
                  <RiArrowDownSLine
                    className={`h-4 w-4 transition-transform duration-300 ${
                      openSubItems[6] === 1 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openSubItems[6] === 1 && (
                  <div className="ml-6 mt-3 space-y-7 py-2 text-black">
                    <p className="hover:text-black cursor-pointer">Departure</p>
                    <p className="hover:text-black cursor-pointer">Arrival</p>
                  </div>
                )}
              </div>

              <p className="hover:text-black cursor-pointer">Explore Travel</p>
            </div>
          )}
        </div>

        <div className="border-b border-gray-200">
          <button
            onClick={() => toggleItem(7)}
            className="w-full px-5 flex items-center justify-between py-3.5 text-left text-black text-sm font-normal hover:font-semibold transition"
          >
            Gifts
            <RiArrowDownSLine
              className={`h-5 w-5 transition-transform duration-300 cursor-pointer ${
                openItems[7] ? "rotate-180" : ""
              }`}
            />
          </button>
          {openItems[7] && (
            <div className="pl-6 pr-3 pb-3 text-sm bg-[#f6f5e8] text-black space-y-6 py-4">
              <div>
                <button
                  onClick={() => toggleSubItem(7, 0)}
                  className="w-full flex justify-between items-center py-1 text-left hover:text-black cursor-pointer"
                >
                  Discover Gifts
                  <RiArrowDownSLine
                    className={`h-4 w-4 transition-transform duration-300 ${
                      openSubItems[7] === 0 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openSubItems[7] === 0 && (
                  <div className="ml-6 mt-3 space-y-7 py-2 text-black">
                    <p className="hover:text-black cursor-pointer">
                      Favourite formulations
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      Gifts for home
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      Gifts for travel
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      See all Gifts
                    </p>
                  </div>
                )}
              </div>

              <div>
                <button
                  onClick={() => toggleSubItem(7, 1)}
                  className="w-full flex justify-between items-center py-1 text-left hover:text-black cursor-pointer"
                >
                  Favoured gifts
                  <RiArrowDownSLine
                    className={`h-4 w-4 transition-transform duration-300 ${
                      openSubItems[7] === 1 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openSubItems[7] === 1 && (
                  <div className="ml-6 mt-3 space-y-7 py-2 text-black">
                    <p className="hover:text-black cursor-pointer">
                      Fragrance Anthology Volume I
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      Brass Oil Burner
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      Moroccan Neroli Shaving Duet
                    </p>
                  </div>
                )}
              </div>

              <p className="hover:text-black cursor-pointer">Discover Gifts</p>
            </div>
          )}
        </div>

        <div className="border-b border-gray-200">
          <button
            onClick={() => toggleItem(8)}
            className="w-full px-5 flex items-center justify-between py-3.5 text-left text-black text-sm font-normal hover:font-semibold transition"
          >
            Library
            <RiArrowDownSLine
              className={`h-5 w-5 transition-transform duration-300 cursor-pointer ${
                openItems[8] ? "rotate-180" : ""
              }`}
            />
          </button>
          {openItems[8] && (
            <div className="pl-6 pr-3 pb-3 text-sm bg-[#f6f5e8] text-black space-y-6 py-4">
              <div>
                <button
                  onClick={() => toggleSubItem(8, 0)}
                  className="w-full flex justify-between items-center py-1 text-left hover:text-black cursor-pointer"
                >
                  Category
                  <RiArrowDownSLine
                    className={`h-4 w-4 transition-transform duration-300 ${
                      openSubItems[8] === 0 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openSubItems[8] === 0 && (
                  <div className="ml-6 mt-3 space-y-7 py-2 text-black">
                    <p className="hover:text-black cursor-pointer">
                      Products and guides
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      Literature and culture
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      Architecture and design
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      Sound and vision
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      See all articles
                    </p>
                  </div>
                )}
              </div>

              <div>
                <button
                  onClick={() => toggleSubItem(8, 1)}
                  className="w-full flex justify-between items-center py-1 text-left hover:text-black cursor-pointer"
                >
                  About
                  <RiArrowDownSLine
                    className={`h-4 w-4 transition-transform duration-300 ${
                      openSubItems[8] === 1 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openSubItems[8] === 1 && (
                  <div className="ml-6 mt-3 space-y-7 py-2 text-black">
                    <p className="hover:text-black cursor-pointer">Our story</p>
                    <p className="hover:text-black cursor-pointer">
                      Design approach
                    </p>
                    <p className="hover:text-black cursor-pointer">
                      Product philosophy
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="border-b border-gray-200">
          <button
            onClick={() => toggleItem(9)}
            className="w-full px-5 flex items-center justify-between py-3.5 text-left text-black text-sm font-normal hover:font-semibold transition"
          >
            Experience
            <RiArrowDownSLine
              className={`h-5 w-5 transition-transform duration-300 cursor-pointer ${
                openItems[9] ? "rotate-180" : ""
              }`}
            />
          </button>
          {openItems[9] && (
            <div className="pl-6 pr-3 pb-3 text-sm bg-[#f6f5e8] text-black space-y-6 py-4">
              <p className="hover:text-black cursor-pointer">Online services</p>
              <p className="hover:text-black cursor-pointer">
                Facial appointments
              </p>
              <p className="hover:text-black cursor-pointer">Corporate gifts</p>
            </div>
          )}
        </div>

        <div className="border-b border-gray-200">
          <button
            onClick={() => toggleItem(10)}
            className="w-full px-5 flex items-center justify-between py-3.5 text-left text-black text-sm font-normal hover:font-semibold transition"
          >
            Contact Us
          </button>
        </div>
        <div className="border-b border-gray-200">
          <button
            onClick={() => setLanguageOpen(true)}
            className="w-full px-5 flex items-center justify-between py-3.5 text-left text-black text-sm font-normal hover:font-semibold transition"
          >
            EN
            <RiArrowDropRightLine
              className={`h-5 w-5 transition-transform duration-300 cursor-pointer ${
                changelgOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {changelgOpen && (
            <div className="fixed inset-0 bg-[#fffef2] z-[100]  h-screen w-screen">
              <button
                onClick={() => setLanguageOpen(false)}
                className="text-start p-4 text-sm flex cursor-pointer"
              >
                <RiArrowDropLeftLine className="my-auto text-2xl" /> Back
              </button>
              <div className="w-full bg-[#f6f5e8] border-b p-4 text-md underline cursor-pointer">
                AN
              </div>
              <div className="w-full bg-[#f6f5e8] border-b p-4 text-md underline cursor-pointer">
                EN
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
