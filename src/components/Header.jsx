"use client";
import { useState, useEffect } from "react";
import { IoIosMenu } from "react-icons/io";
import { LiaShoppingBagSolid } from "react-icons/lia";
import { ChevronDown, MapPin } from "lucide-react";
import { GiSmartphone } from "react-icons/gi";
import { MdOutlineEmail } from "react-icons/md";
import { FiX } from "react-icons/fi";
import { FiSearch } from "react-icons/fi";
import { HiMiniMagnifyingGlass } from "react-icons/hi2";

import Sidebar from "./Sidebar";

export default function Navbar() {
  const [langOpen, setLangOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [open, setOpen] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [localSearchOpen, setLocalSearchOpen] = useState(false);

  const [showHeaderOne, setShowHeaderOne] = useState(false);

  const handleToggle = () => setOpen(!open);

  const controlNavbar = () => {
    if (typeof window !== "undefined") {
      const currentScrollY = window.scrollY;
      const scrollDirection = currentScrollY > lastScrollY ? "down" : "up";

      if (currentScrollY === 0) {
        setIsVisible(true);
        setShowHeaderOne(false);
        setIsAtTop(true);
      } else if (scrollDirection === "down") {
        setIsVisible(false);
        setShowHeaderOne(false);
        setIsAtTop(false);
      } else if (scrollDirection === "up" && currentScrollY > 50) {
        setIsVisible(false);
        setShowHeaderOne(true);
        setIsAtTop(false);
      }

      setLastScrollY(currentScrollY);
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.addEventListener("scroll", controlNavbar, { passive: true });

      return () => window.removeEventListener("scroll", controlNavbar);
    }
  }, [lastScrollY]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1280px)");

    const handleResize = () => {
      if (mediaQuery.matches) setMenuOpen(false);
    };

    handleResize();
    mediaQuery.addEventListener("change", handleResize);
    return () => mediaQuery.removeEventListener("change", handleResize);
  }, []);

  const getNavbarAppearance = () => {
    if (open || menuOpen) {
      return {
        bgColor: "bg-[#fffef2]",
        textColor: "text-black",
        shadow: "shadow",
      };
    }

    if (isAtTop && !isHovered) {
      return { bgColor: "bg-transparent", textColor: "text-white", shadow: "" };
    }

    return {
      bgColor: "bg-[#fffef2]",
      textColor: "text-black",
      shadow: "shadow",
    };
  };

  const navbarAppearance = getNavbarAppearance();

  return (
    <div>
      <header className="fixed top-0  left-0 w-full z-50">
        <div
          className={`xl:hidden transition-transform  ease-in-out
          ${isVisible ? "translate-y-0 duration-0" : "-translate-y-full duration-300"}`}
        >
          <div
            className={`flex h-auto items-center justify-start pt-1 md:pt-0
            ${navbarAppearance.bgColor} ${navbarAppearance.textColor} ${navbarAppearance.shadow}`}
            onMouseEnter={() => !open && !menuOpen && setIsHovered(true)}
            onMouseLeave={() => !open && !menuOpen && setIsHovered(false)}
          >
            <h1 className="text-xl pl-4 items-center md:p-4 md:m-0">Aēsop</h1>
            <div className="flex text-xl md:text-2xl ml-auto pr-4">
              <HiMiniMagnifyingGlass
                className="m-4 md:mx-4 cursor-pointer"
                onClick={() => setSearchOpen(true)}
              />
              <MapPin className="m-4 md:mx-3 cursor-pointer" />
              <LiaShoppingBagSolid className="m-4 md:mx-4 cursor-pointer" />
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="xl:hidden"
              >
                {menuOpen ? (
                  <FiX className="m-4 md:mx-4 cursor-pointer" />
                ) : (
                  <IoIosMenu className="m-4 md:mx-4 cursor-pointer" />
                )}
              </button>
            </div>
          </div>
        </div>

        <Sidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

        {searchOpen && (
          <div className="fixed inset-0 bg-[#fffef2] z-[100] flex flex-col h-screen w-screen">
            <div className="flex items-center justify-between px-6 py-4 border-gray-200">
              <div className="flex items-center w-full max-w-2xl">
                <FiSearch className="text-xl text-gray-700 mr-3" />
                <input
                  type="text"
                  placeholder="I'm looking for..."
                  className="w-full bg-transparent text-lg outline-none placeholder-gray-600"
                  autoFocus
                />
              </div>
              <button onClick={() => setSearchOpen(false)}>
                <FiX className="text-2xl cursor-pointer text-gray-800" />
              </button>
            </div>
          </div>
        )}

        <div
          className={`hidden xl:block transition-transform duration-300 ease-in-out
          ${isVisible ? "translate-y-0" : "-translate-y-full"}`}
        >
          <div
            className={`${navbarAppearance.bgColor} ${navbarAppearance.textColor} ${navbarAppearance.shadow}`}
            onMouseEnter={() => !open && setIsHovered(true)}
            onMouseLeave={() => !open && setIsHovered(false)}
          >
            <div className="mx-12 pt-4">
              <a
                href="/"
                className="text-5xl left-1/2 cursor-pointer -translate-x-1/2 font-serif absolute text-center lg:text-[50px]"
              >
                Aēsop
              </a>

              <div className="w-full mx-auto pt-6 pb-3 flex items-center gap-6">
                <div className="relative">
                  <button
                    onClick={() => setLangOpen(!langOpen)}
                    className="flex items-center gap-4 px-4 py-2 text-sm border-transparent hover:border-black transition-colors duration-300"
                  >
                    EN <ChevronDown size={14} />
                  </button>
                  {langOpen && (
                    <div className="absolute bg-[#fffef2] w-18 text-sm rounded shadow text-black z-50">
                      <button className="w-full text-left px-4 py-2 hover:bg-gray-100">
                        EN
                      </button>
                    </div>
                  )}
                </div>

                <a href="#" className="text-xs font-bold p-1 hover:underline">
                  Stores
                </a>

                <a href="#" className="relative text-xs font-bold p-1 group">
                  Contact Us
                  <span className="absolute left-50 top-full mt-2 -translate-x-1/2 w-auto text-xs text-black shadow-md border-t-1 bg-[#fffef2] rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none group-hover:pointer-events-auto flex p-10">
                    <div className="w-[300px] border-r border-gray-300 pr-6">
                      <h3 className="text-sm font-semibold mb-4 w-sm">
                        Answer For You
                      </h3>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li>FAQ</li>
                        <li>Shipping & Returns</li>
                        <li>Why buy online</li>
                      </ul>
                    </div>
                    <div className="w-[350px] pl-10">
                      <h3 className="text-sm font-semibold">Contact Us</h3>
                      <div className="space-y-2 text-sm text-gray-600">
                        <p className="flex items-center">
                          <span className="mr-2">
                            <GiSmartphone />
                          </span>
                          Call (852) 2652 4445
                        </p>
                        <p>10:00am – 6:00pm (Mon–Sun)</p>
                        <p className="flex items-center">
                          <span className="mr-2">
                            <MdOutlineEmail />
                          </span>
                          Email
                        </p>
                        <p>contact@support.aesop.com.hk</p>
                      </div>
                    </div>
                  </span>
                </a>

                <a
                  href="#"
                  className="text-sm ml-auto font-medium hover:underline"
                >
                  MyCart(0)
                </a>
              </div>

              <nav className="mx-auto max-w-[1150px] gap-6 items-center text-[10px] font-medium">
                <div className=" flex justify-between  text-center text-sm mx-auto">
                  <div className=" justify-center w-full gap-1 flex ">
                    <div className="group text-left">
                      <button className="p-4 cursor-pointer flex items-center  gap-1  font-medium border-b-3 border-transparent hover:border-black hover:font-bold transition-all ">
                        New & Notable
                      </button>
                      <div className="absolute left-0 right-0 top-full text-sm opacity-0 invisible bg-[#fffef2] text-black group-hover:opacity-100 group-hover:visible z-50">
                        <div className="mx-auto max-w-7xl w-full px-12 grid grid-cols-4 gap-6 py-6 max-md:grid-cols-2 max-sm:grid-cols-1">
                          <div>
                            <p className="font-bold text-md">New additions</p>
                            <a href="#" className="block py-1 hover:underline">
                              Evergreen Exhilaration
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Lucent Facial Refiner
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Eleos Nourishing Body Cleanser
                            </a>
                          </div>

                          <div>
                            <p className="font-bold text-md">
                              Notable formulations
                            </p>
                            <a href="#" className="block py-1 hover:underline">
                              Resurrection Aromatique Hand Wash
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Resurrection Aromatique Hand Balm
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Post-Poo Drops
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Geranium Leaf Body Cleanser
                            </a>
                          </div>

                          <div className="hover:underline">
                            <img
                              src="https://aesop.eshops.hk/uploads/nav/Aesop_Category_Page_New_and_Notable_Primary_Mobile_1088x1088px.jpg"
                              alt="New and notable products"
                            />
                            <a
                              href="#"
                              className="font-bold text-black text-md"
                            >
                              Explore Recommendations
                            </a>
                          </div>
                          <div className="hover:underline">
                            <img
                              src="https://aesop.eshops.hk/uploads/nav/top-nav-geranium-leaf.jpg"
                              alt="Geranium leaf products"
                            />
                            <a
                              href="#"
                              className="font-bold text-black text-md"
                            >
                              Evergreen Party
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="group text-left">
                      <button className="p-4 cursor-pointer flex items-center  gap-1  font-medium border-b-3 border-transparent hover:border-black hover:font-bold transition-all ">
                        Skin care
                      </button>
                      <div className="absolute text-sm left-0 right-0 top-full opacity-0 invisible group-hover:opacity-100 group-hover:visible z-50 bg-[#fffef2] text-black">
                        <div className="mx-auto max-w-7xl w-full px-12 grid grid-cols-5 gap-4 py-6 max-md:grid-cols-2 max-sm:grid-cols-1">
                          <div>
                            <p className="font-bold text-md">
                              Discover Skin Care
                            </p>
                            <a href="#" className="block py-1 hover:underline">
                              Cleansers & Exfoliants
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Treat & Masque
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Toners
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Hydrators & Moisturisers
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Eye & Lip Care
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Shaving
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Sun Care
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Skin Care Kits
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              See all Skin Care
                            </a>
                          </div>

                          <div>
                            <p className="font-bold text-md">
                              Skin type or concern
                            </p>
                            <a href="#" className="block py-1 hover:underline">
                              Normal
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Dry
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Oily
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Combination
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Sensitive
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Mature
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Congested
                            </a>
                          </div>
                          <div>
                            <p className="font-bold text-md">
                              Seasonal Skin Care
                            </p>
                            <a href="#" className="block py-1 hover:underline">
                              Summer
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Winter
                            </a>
                          </div>
                          <div className="hover:underline">
                            <img
                              src="https://aesop.eshops.hk/uploads/nav/Discover-Skin-Care.png"
                              alt="Discover skin care"
                            />
                            <a
                              href="#"
                              className="font-bold text-black text-md"
                            >
                              Explore skin care
                            </a>
                          </div>
                          <div className="hover:underline">
                            <img
                              src="https://aesop.eshops.hk/uploads/nav/skin-type-finder.png"
                              alt="Skin type finder"
                            />
                            <a
                              href="#"
                              className="font-bold text-black text-md"
                            >
                              Understanding your skin
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="group text-left">
                      <button className="p-4 cursor-pointer flex items-center  gap-1  font-medium border-b-3 border-transparent hover:border-black hover:font-bold transition-all ">
                        Hand & Body
                      </button>
                      <div className="text-sm absolute left-0 right-0 top-full opacity-0 invisible group-hover:opacity-100 group-hover:visible z-50 bg-[#fffef2] text-black">
                        <div className="mx-auto max-w-7xl w-full px-12 grid grid-cols-4 gap-6 py-6 max-md:grid-cols-2 max-sm:grid-cols-1">
                          <div>
                            <p className="font-bold text-md">
                              Discover Hand & Body
                            </p>
                            <a href="#" className="block py-1 hover:underline">
                              Hand Washes & Balms
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Treat & Masque
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Body Cleansers & Scrubs
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Body Balms & Oils
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Oral Care & Deodorants
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Hand and body combination
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              See all Hand & Body
                            </a>
                          </div>

                          <div>
                            <p className="font-bold text-md">
                              Daily essentials
                            </p>
                            <a href="#" className="block py-1 hover:underline">
                              Deodorant
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Herbal Deodorant Roll-On
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Resurrection Rinse-Free Hand Mist
                            </a>
                          </div>
                          <div className="hover:underline">
                            <img
                              src="https://aesop.eshops.hk/uploads/nav/Discover_Hand_and_Body_1400x1000.jpg"
                              alt="Hand and body products"
                            />
                            <a
                              href="#"
                              className="font-bold text-black text-md"
                            >
                              Explore hands & body
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="group text-left">
                      <button className="p-4 cursor-pointer flex items-center  gap-1  font-medium border-b-3 border-transparent hover:border-black hover:font-bold transition-all ">
                        Fragrance
                      </button>
                      <div className="text-sm absolute left-0 right-0 top-full opacity-0 invisible group-hover:opacity-100 group-hover:visible z-50 bg-[#fffef2] text-black">
                        <div className="mx-auto max-w-7xl w-full px-12 grid grid-cols-5 gap-4 py-6 max-md:grid-cols-2 max-sm:grid-cols-1">
                          <div>
                            <p className="font-bold text-md">
                              Discover Fragrance
                            </p>
                            <a href="#" className="block py-1 hover:underline">
                              Floral
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Fresh
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Woody
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Opulent
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              See all Fragrance
                            </a>
                          </div>

                          <div>
                            <p className="font-bold text-md">
                              Fragrance families
                            </p>
                            <a href="#" className="block py-1 hover:underline">
                              Floral
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Citrus
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Woody
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Spicy
                            </a>
                          </div>
                          <div>
                            <p className="font-bold text-md">Recent addition</p>
                            <a href="#" className="block py-1 hover:underline">
                              Aurner Eau de Parfum
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Fragrance Anthology Volume I
                            </a>
                          </div>

                          <div className="hover:underline">
                            <img
                              src="https://aesop.eshops.hk/uploads/nav/Aesop_Fragrance_Finder_2000x2000.jpg"
                              alt="Fragrance finder"
                            />
                            <a
                              href="#"
                              className="font-bold text-black text-md"
                            >
                              Find your ideal fragrance
                            </a>
                          </div>

                          <div className="hover:underline">
                            <img
                              src="https://aesop.eshops.hk/uploads/nav/discover-fragrance.png"
                              alt="Discover fragrance"
                            />
                            <a
                              href="#"
                              className="font-bold text-black text-md"
                            >
                              Explore Fragrance
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="group text-left">
                      <button className="p-4 cursor-pointer flex items-center  gap-1  font-medium border-b-3 border-transparent hover:border-black hover:font-bold transition-all ">
                        Home
                      </button>
                      <div className="text-sm absolute left-0 right-0 top-full opacity-0 invisible group-hover:opacity-100 group-hover:visible z-50 bg-[#fffef2] text-black">
                        <div className="mx-auto max-w-7xl w-full px-12 grid grid-cols-4 gap-6 py-6 max-md:grid-cols-2 max-sm:grid-cols-1">
                          <div>
                            <p className="font-bold text-md">Discover Home</p>
                            <a href="#" className="block py-1 hover:underline">
                              Room Sprays
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Incense
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Candles
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Oil Burner Blends
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Design Objects
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Bathroom Deodorisers & Pets
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              See all Home
                            </a>
                          </div>

                          <div>
                            <p className="font-bold text-md">
                              Aromatic offerings
                            </p>
                            <a href="#" className="block py-1 hover:underline">
                              Post-Poo Drops
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              States of Being: Aromatique Room Spray Trio
                            </a>
                          </div>
                          <div className="hover:underline">
                            <img
                              src="https://aesop.eshops.hk/uploads/nav/Discover_Home_1400x1000.jpg"
                              alt="Home products"
                            />
                            <a
                              href="#"
                              className="font-bold text-black text-md"
                            >
                              Explore Home
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="group text-left">
                      <button className="p-4 cursor-pointer flex items-center  gap-1  font-medium border-b-3 border-transparent hover:border-black hover:font-bold transition-all ">
                        Hair
                      </button>
                      <div className="absolute text-sm left-0 right-0 top-full opacity-0 invisible group-hover:opacity-100 group-hover:visible z-50 bg-[#fffef2] text-black">
                        <div className="mx-auto max-w-7xl w-full px-12 grid grid-cols-4 gap-6 py-6 max-md:grid-cols-2 max-sm:grid-cols-1">
                          <div>
                            <p className="font-bold text-md">Discover Hair</p>
                            <a href="#" className="block py-1 hover:underline">
                              Shampoo & Conditioner
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Hair Treatments
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Grooming
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              See all Hair
                            </a>
                          </div>

                          <div>
                            <p className="font-bold text-md">
                              Bathroom staples
                            </p>
                            <a href="#" className="block py-1 hover:underline">
                              Shampoo
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Conditioner
                            </a>
                          </div>

                          <img
                            src="https://aesop.eshops.hk/uploads/nav/Hair_discover.jpg"
                            alt="Hair products"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="group text-left">
                      <button className="p-4 cursor-pointer flex items-center  gap-1  font-medium border-b-3 border-transparent hover:border-black hover:font-bold transition-all ">
                        Travel
                      </button>
                      <div className="absolute text-sm left-0 right-0 top-full opacity-0 invisible group-hover:opacity-100 group-hover:visible z-50 bg-[#fffef2] text-black">
                        <div className="mx-auto max-w-7xl w-full px-12 grid grid-cols-4 gap-6 py-6 max-md:grid-cols-2 max-sm:grid-cols-1">
                          <div>
                            <p className="font-bold text-md">
                              Discover Kits & Travel
                            </p>
                            <a href="#" className="block py-1 hover:underline">
                              In-flight essentials
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              For the commute
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Travel Kit
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              See all Travel
                            </a>
                          </div>

                          <div>
                            <p className="font-bold text-md">
                              Travel companions
                            </p>
                            <a href="#" className="block py-1 hover:underline">
                              Departure
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Arrival
                            </a>
                          </div>
                          <div className="hover:underline">
                            <img
                              src="https://aesop.eshops.hk/uploads/nav/Discover-Kits-and-Travel.jpg"
                              alt="Travel kits"
                            />
                            <a
                              href="#"
                              className="font-bold text-black text-md"
                            >
                              Explore Travel
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="group text-left">
                      <button className="p-4 cursor-pointer flex items-center  gap-1  font-medium border-b-3 border-transparent hover:border-black hover:font-bold transition-all ">
                        Gifts
                      </button>
                      <div className="absolute text-sm left-0 right-0 top-full opacity-0 invisible group-hover:opacity-100 group-hover:visible z-50 bg-[#fffef2] text-black">
                        <div className="mx-auto max-w-7xl w-full px-12 grid grid-cols-4 gap-6 py-6 max-md:grid-cols-2 max-sm:grid-cols-1">
                          <div>
                            <p className="font-bold text-md">Discover Gifts</p>
                            <a href="#" className="block py-1 hover:underline">
                              Favourite formulations
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Gifts for home
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Gifts for travel
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              See all Gifts
                            </a>
                          </div>

                          <div>
                            <p className="font-bold text-md">Favoured gifts</p>
                            <a href="#" className="block py-1 hover:underline">
                              Fragrance Anthology Volume I
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Brass Oil Burner
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Moroccan Neroli Shaving Duet
                            </a>
                          </div>

                          <div className="hover:underline">
                            <img
                              src="https://aesop.eshops.hk/uploads/nav/20250805b-Discover-Kits-and-Travel.jpg"
                              alt="Gift ideas"
                            />
                            <a
                              href="#"
                              className="font-bold text-black text-md"
                            >
                              Discover Gifts
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="group text-left">
                      <button className="p-4 cursor-pointer flex items-center  gap-1  font-medium border-b-3 border-transparent hover:border-black hover:font-bold transition-all ">
                        Library
                      </button>
                      <div className="absolute text-sm left-0 right-0 top-full opacity-0 invisible group-hover:opacity-100 group-hover:visible z-50 bg-[#fffef2] text-black">
                        <div className="mx-auto max-w-7xl w-full px-12 grid grid-cols-5 gap-6 py-6 max-md:grid-cols-2 max-sm:grid-cols-1">
                          <div>
                            <p className="font-bold text-md">Category</p>
                            <a href="#" className="block py-1 hover:underline">
                              Products and guides
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Literature and culture
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Architecture and design
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Sound and vision
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              See all articles
                            </a>
                          </div>

                          <div>
                            <p className="font-bold text-md">About</p>
                            <a href="#" className="block py-1 hover:underline">
                              Our story
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Design approach
                            </a>
                            <a href="#" className="block py-1 hover:underline">
                              Product philosophy
                            </a>
                          </div>
                        </div>
                        <div className="grid  grid-cols-3 gap-5 max-w-6xl border-t-1 py-5 font-light  mx-auto">
                          <div className="space-y-2">
                            <img
                              src="https://www.aesop.com.hk/cache/3cda889784a05a3820d118c5e734d595/assets/images/Aesop_An_Introduction_to_Skin_Types_Web_Primary_Full_Bleed_Desktop_2880x580.jpg@0.webp"
                              alt="Travel kits"
                            />
                            <p>Literature</p>
                            <p>
                              Above Us, Steorra Eau de Parfum: celestial
                              literature
                            </p>
                            <p className="text-xs">Three-minute read</p>
                          </div>
                          <div className="space-y-2">
                            <img
                              className="h-[200px] min-w-full object-cover"
                              src="https://www.aesop.com.hk/cache/3cda889784a05a3820d118c5e734d595/assets/images/Aesop_Othertopias_2023_Web_Athenaeum_Thumbnail_Vertical_Desktop_1080x1920px.jpg@0.webp"
                              alt="Travel kits"
                            />
                            <p>Lessons from the lab</p>
                            <p>
                              Ouranon Eau de Parfum: the final chapter of
                              Othertopias
                            </p>
                            <p className="text-xs">One-minute read</p>
                          </div>
                          <div className="space-y-2">
                            <img
                              src="https://www.aesop.com.hk/cache/3cda889784a05a3820d118c5e734d595/assets/images/Aesop_Bar_Soaps_2023_Web_Athenaeum_Thumbnail_Horizontal_Desktop_1920x1080px.jpg@0.webp"
                              alt="Travel kits"
                            />
                            <p>Lessons from the lab</p>
                            <p>Bath time for rown-u s: Aeso Bar Soa s</p>
                            <p className="text-xs">One-minute read</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="group text-left">
                      <button className="p-4 flex cursor-pointer items-center  gap-1  font-medium border-b-3 border-transparent hover:border-black hover:font-bold transition-all ">
                        Experience
                      </button>
                      <div className="absolute text-sm left-0 right-0 top-full opacity-0 invisible group-hover:opacity-100 group-hover:visible z-50 bg-[#fffef2] text-black">
                        <div className="mx-auto max-w-7xl w-full px-12 grid grid-cols-4 gap-6 py-6 max-md:grid-cols-2 max-sm:grid-cols-1">
                          <div className="hover:underline">
                            <img
                              src="https://aesop.eshops.hk/uploads/nav/Aesop-boxes.png"
                              alt="Aesop boxes"
                            />
                            <a
                              href="#"
                              className="font-bold text-black text-md"
                            >
                              Online services
                            </a>
                          </div>
                          <div className="hover:underline">
                            <img
                              src="https://aesop.eshops.hk/uploads/nav/Aesop-Facial-Appointments.png"
                              alt="Facial appointments"
                            />
                            <a
                              href="#"
                              className="font-bold text-black text-md"
                            >
                              Facial appointments
                            </a>
                          </div>
                          <div className="hover:underline">
                            <img
                              src="https://aesop.eshops.hk/uploads/nav/Aesop-Corporate-Gifts.png"
                              alt="Corporate gifts"
                            />
                            <a
                              href="#"
                              className="font-bold text-black text-md"
                            >
                              Corporate gifts
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="relative">
                    <button
                      onClick={handleToggle}
                      className={`flex items-center gap-2 w-34 m-auto py-6 cursor-pointer text-sm font-semibold transition-colors duration-300
          ${
            open
              ? "border-l-2 border-gray-300 border-t-0 border-r-0 border-b-0"
              : "border border-gray-300 hover:border-l-2 hover:border-t-0 hover:border-r-0 hover:border-b-0"
          } 
        `}
                    >
                      <span className="fixed px-4">
                        {!open ? <FiSearch /> : <FiX />}
                      </span>
                      <span className="fixed text-[15px] font-bold px-10">
                        {!open ? "Search..." : "Close"}
                      </span>
                    </button>

                    {open && (
                      <div className="fixed right-0 top-full w-screen min-w-full z-50 bg-[#fffef2] text-black shadow-lg">
                        <div className="flex w-full max-w-6xl mx-auto py-4 justify-between items-center">
                          <input
                            type="search"
                            name="search"
                            id="search"
                            placeholder="I'm looking for..."
                            className="text-2xl font-semibold text-gray-900 outline-none w-full"
                          />
                          <FiSearch className="text-2xl text-gray-900 ml-4 shrink-0" />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </header>

      <header
        className={`xl:block hidden w-full border-b border-gray-200 bg-[#fdfcf5] fixed top-0 z-100 
        transform transition-transform  ease-in-out
        ${showHeaderOne ? "translate-y-0 duration-300": "-translate-y-full duration-0 "}`}
      >
        <div className="flex px-8 justify-between items-center">
          <a
            href="#"
            className="text-4xl font-serif tracking-wide text-black cursor-pointer"
          >
            Aēsop
          </a>
          <nav className="flex gap-1 text-black cursor-pointer text-sm font-medium">
            <div className=" justify-center w-full gap-1 flex ">
              <div className="group text-left">
                <button className="p-4 cursor-pointer flex items-center  gap-1  font-medium border-b-3 border-transparent hover:border-black hover:font-bold transition-all ">
                  New & Notable
                </button>
                <div className="absolute left-0 right-0 top-full text-sm opacity-0 invisible bg-[#fffef2] text-black group-hover:opacity-100 group-hover:visible z-50">
                  <div className="mx-auto max-w-7xl w-full px-12 grid grid-cols-4 gap-6 py-6 max-md:grid-cols-2 max-sm:grid-cols-1">
                    <div>
                      <p className="font-bold text-md">New additions</p>
                      <a href="#" className="block py-1 hover:underline">
                        Evergreen Exhilaration
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Lucent Facial Refiner
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Eleos Nourishing Body Cleanser
                      </a>
                    </div>

                    <div>
                      <p className="font-bold text-md">Notable formulations</p>
                      <a href="#" className="block py-1 hover:underline">
                        Resurrection Aromatique Hand Wash
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Resurrection Aromatique Hand Balm
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Post-Poo Drops
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Geranium Leaf Body Cleanser
                      </a>
                    </div>

                    <div className="hover:underline">
                      <img
                        src="https://aesop.eshops.hk/uploads/nav/Aesop_Category_Page_New_and_Notable_Primary_Mobile_1088x1088px.jpg"
                        alt="New and notable products"
                      />
                      <a href="#" className="font-bold text-black text-md">
                        Explore Recommendations
                      </a>
                    </div>
                    <div className="hover:underline">
                      <img
                        src="https://aesop.eshops.hk/uploads/nav/top-nav-geranium-leaf.jpg"
                        alt="Geranium leaf products"
                      />
                      <a href="#" className="font-bold text-black text-md">
                        Evergreen Party
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="group text-left">
                <button className="p-4 cursor-pointer flex items-center  gap-1  font-medium border-b-3 border-transparent hover:border-black hover:font-bold transition-all ">
                  Skin care
                </button>
                <div className="absolute text-sm left-0 right-0 top-full opacity-0 invisible group-hover:opacity-100 group-hover:visible z-50 bg-[#fffef2] text-black">
                  <div className="mx-auto max-w-7xl w-full px-12 grid grid-cols-5 gap-4 py-6 max-md:grid-cols-2 max-sm:grid-cols-1">
                    <div>
                      <p className="font-bold text-md">Discover Skin Care</p>
                      <a href="#" className="block py-1 hover:underline">
                        Cleansers & Exfoliants
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Treat & Masque
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Toners
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Hydrators & Moisturisers
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Eye & Lip Care
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Shaving
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Sun Care
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Skin Care Kits
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        See all Skin Care
                      </a>
                    </div>

                    <div>
                      <p className="font-bold text-md">Skin type or concern</p>
                      <a href="#" className="block py-1 hover:underline">
                        Normal
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Dry
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Oily
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Combination
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Sensitive
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Mature
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Congested
                      </a>
                    </div>
                    <div>
                      <p className="font-bold text-md">Seasonal Skin Care</p>
                      <a href="#" className="block py-1 hover:underline">
                        Summer
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Winter
                      </a>
                    </div>
                    <div className="hover:underline">
                      <img
                        src="https://aesop.eshops.hk/uploads/nav/Discover-Skin-Care.png"
                        alt="Discover skin care"
                      />
                      <a href="#" className="font-bold text-black text-md">
                        Explore skin care
                      </a>
                    </div>
                    <div className="hover:underline">
                      <img
                        src="https://aesop.eshops.hk/uploads/nav/skin-type-finder.png"
                        alt="Skin type finder"
                      />
                      <a href="#" className="font-bold text-black text-md">
                        Understanding your skin
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="group text-left">
                <button className="p-4 flex cursor-pointer items-center  gap-1  font-medium border-b-3 border-transparent hover:border-black hover:font-bold transition-all ">
                  Hand & Body
                </button>
                <div className="text-sm absolute left-0 right-0 top-full opacity-0 invisible group-hover:opacity-100 group-hover:visible z-50 bg-[#fffef2] text-black">
                  <div className="mx-auto max-w-7xl w-full px-12 grid grid-cols-4 gap-6 py-6 max-md:grid-cols-2 max-sm:grid-cols-1">
                    <div>
                      <p className="font-bold text-md">Discover Hand & Body</p>
                      <a href="#" className="block py-1 hover:underline">
                        Hand Washes & Balms
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Treat & Masque
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Body Cleansers & Scrubs
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Body Balms & Oils
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Oral Care & Deodorants
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Hand and body combination
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        See all Hand & Body
                      </a>
                    </div>

                    <div>
                      <p className="font-bold text-md">Daily essentials</p>
                      <a href="#" className="block py-1 hover:underline">
                        Deodorant
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Herbal Deodorant Roll-On
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Resurrection Rinse-Free Hand Mist
                      </a>
                    </div>
                    <div className="hover:underline">
                      <img
                        src="https://aesop.eshops.hk/uploads/nav/Discover_Hand_and_Body_1400x1000.jpg"
                        alt="Hand and body products"
                      />
                      <a href="#" className="font-bold text-black text-md">
                        Explore hands & body
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="group text-left">
                <button className="p-4 flex items-center  cursor-pointer gap-1  font-medium border-b-3 border-transparent hover:border-black hover:font-bold transition-all ">
                  Fragrance
                </button>
                <div className="text-sm absolute left-0 right-0 top-full opacity-0 invisible group-hover:opacity-100 group-hover:visible z-50 bg-[#fffef2] text-black">
                  <div className="mx-auto max-w-7xl w-full px-12 grid grid-cols-5 gap-4 py-6 max-md:grid-cols-2 max-sm:grid-cols-1">
                    <div>
                      <p className="font-bold text-md">Discover Fragrance</p>
                      <a href="#" className="block py-1 hover:underline">
                        Floral
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Fresh
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Woody
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Opulent
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        See all Fragrance
                      </a>
                    </div>

                    <div>
                      <p className="font-bold text-md">Fragrance families</p>
                      <a href="#" className="block py-1 hover:underline">
                        Floral
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Citrus
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Woody
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Spicy
                      </a>
                    </div>
                    <div>
                      <p className="font-bold text-md">Recent addition</p>
                      <a href="#" className="block py-1 hover:underline">
                        Aurner Eau de Parfum
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Fragrance Anthology Volume I
                      </a>
                    </div>

                    <div className="hover:underline">
                      <img
                        src="https://aesop.eshops.hk/uploads/nav/Aesop_Fragrance_Finder_2000x2000.jpg"
                        alt="Fragrance finder"
                      />
                      <a href="#" className="font-bold text-black text-md">
                        Find your ideal fragrance
                      </a>
                    </div>

                    <div className="hover:underline">
                      <img
                        src="https://aesop.eshops.hk/uploads/nav/discover-fragrance.png"
                        alt="Discover fragrance"
                      />
                      <a href="#" className="font-bold text-black text-md">
                        Explore Fragrance
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="group text-left">
                <button className="p-4 flex items-center  gap-1 cursor-pointer  font-medium border-b-3 border-transparent hover:border-black hover:font-bold transition-all ">
                  Home
                </button>
                <div className="text-sm absolute left-0 right-0 top-full opacity-0 invisible group-hover:opacity-100 group-hover:visible z-50 bg-[#fffef2] text-black">
                  <div className="mx-auto max-w-7xl w-full px-12 grid grid-cols-4 gap-6 py-6 max-md:grid-cols-2 max-sm:grid-cols-1">
                    <div>
                      <p className="font-bold text-md">Discover Home</p>
                      <a href="#" className="block py-1 hover:underline">
                        Room Sprays
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Incense
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Candles
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Oil Burner Blends
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Design Objects
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Bathroom Deodorisers & Pets
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        See all Home
                      </a>
                    </div>

                    <div>
                      <p className="font-bold text-md">Aromatic offerings</p>
                      <a href="#" className="block py-1 hover:underline">
                        Post-Poo Drops
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        States of Being: Aromatique Room Spray Trio
                      </a>
                    </div>
                    <div className="hover:underline">
                      <img
                        src="https://aesop.eshops.hk/uploads/nav/Discover_Home_1400x1000.jpg"
                        alt="Home products"
                      />
                      <a href="#" className="font-bold text-black text-md">
                        Explore Home
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="group text-left">
                <button className="p-4 flex items-center  gap-1 cursor-pointer  font-medium border-b-3 border-transparent hover:border-black hover:font-bold transition-all ">
                  Hair
                </button>
                <div className="absolute text-sm left-0 right-0 top-full opacity-0 invisible group-hover:opacity-100 group-hover:visible z-50 bg-[#fffef2] text-black">
                  <div className="mx-auto max-w-7xl w-full px-12 grid grid-cols-4 gap-6 py-6 max-md:grid-cols-2 max-sm:grid-cols-1">
                    <div>
                      <p className="font-bold text-md">Discover Hair</p>
                      <a href="#" className="block py-1 hover:underline">
                        Shampoo & Conditioner
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Hair Treatments
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Grooming
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        See all Hair
                      </a>
                    </div>

                    <div>
                      <p className="font-bold text-md">Bathroom staples</p>
                      <a href="#" className="block py-1 hover:underline">
                        Shampoo
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Conditioner
                      </a>
                    </div>

                    <img
                      src="https://aesop.eshops.hk/uploads/nav/Hair_discover.jpg"
                      alt="Hair products"
                    />
                  </div>
                </div>
              </div>

              <div className="group text-left">
                <button className="p-4 flex items-center  gap-1 cursor-pointer font-medium border-b-3 border-transparent hover:border-black hover:font-bold transition-all ">
                  Travel
                </button>
                <div className="absolute text-sm left-0 right-0 top-full opacity-0 invisible group-hover:opacity-100 group-hover:visible z-50 bg-[#fffef2] text-black">
                  <div className="mx-auto max-w-7xl w-full px-12 grid grid-cols-4 gap-6 py-6 max-md:grid-cols-2 max-sm:grid-cols-1">
                    <div>
                      <p className="font-bold text-md">
                        Discover Kits & Travel
                      </p>
                      <a href="#" className="block py-1 hover:underline">
                        In-flight essentials
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        For the commute
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Travel Kit
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        See all Travel
                      </a>
                    </div>

                    <div>
                      <p className="font-bold text-md">Travel companions</p>
                      <a href="#" className="block py-1 hover:underline">
                        Departure
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Arrival
                      </a>
                    </div>
                    <div className="hover:underline">
                      <img
                        src="https://aesop.eshops.hk/uploads/nav/Discover-Kits-and-Travel.jpg"
                        alt="Travel kits"
                      />
                      <a href="#" className="font-bold text-black text-md">
                        Explore Travel
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="group text-left">
                <button className="p-4 cursor-pointer flex items-center  gap-1  font-medium border-b-3 border-transparent hover:border-black hover:font-bold transition-all ">
                  Gifts
                </button>
                <div className="absolute text-sm left-0 right-0 top-full opacity-0 invisible group-hover:opacity-100 group-hover:visible z-50 bg-[#fffef2] text-black">
                  <div className="mx-auto max-w-7xl w-full px-12 grid grid-cols-4 gap-6 py-6 max-md:grid-cols-2 max-sm:grid-cols-1">
                    <div>
                      <p className="font-bold text-md">Discover Gifts</p>
                      <a href="#" className="block py-1 hover:underline">
                        Favourite formulations
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Gifts for home
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Gifts for travel
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        See all Gifts
                      </a>
                    </div>

                    <div>
                      <p className="font-bold text-md">Favoured gifts</p>
                      <a href="#" className="block py-1 hover:underline">
                        Fragrance Anthology Volume I
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Brass Oil Burner
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Moroccan Neroli Shaving Duet
                      </a>
                    </div>

                    <div className="hover:underline">
                      <img
                        src="https://aesop.eshops.hk/uploads/nav/20250805b-Discover-Kits-and-Travel.jpg"
                        alt="Gift ideas"
                      />
                      <a href="#" className="font-bold text-black text-md">
                        Discover Gifts
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="group text-left">
                <button className="p-4 cursor-pointer flex items-center  gap-1  font-medium border-b-3 border-transparent hover:border-black hover:font-bold transition-all ">
                  Library
                </button>
                <div className="absolute text-sm left-0 right-0 top-full opacity-0 invisible group-hover:opacity-100 group-hover:visible z-50 bg-[#fffef2] text-black">
                  <div className="mx-auto max-w-7xl w-full px-12 grid grid-cols-5 gap-6 py-6 max-md:grid-cols-2 max-sm:grid-cols-1">
                    <div>
                      <p className="font-bold text-md">Category</p>
                      <a href="#" className="block py-1 hover:underline">
                        Products and guides
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Literature and culture
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Architecture and design
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Sound and vision
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        See all articles
                      </a>
                    </div>

                    <div>
                      <p className="font-bold text-md">About</p>
                      <a href="#" className="block py-1 hover:underline">
                        Our story
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Design approach
                      </a>
                      <a href="#" className="block py-1 hover:underline">
                        Product philosophy
                      </a>
                    </div>
                  </div>
                  <div className="grid  grid-cols-3 gap-5 max-w-6xl border-t-1 py-5 font-light  mx-auto">
                    <div className="space-y-2">
                      <img
                        src="https://www.aesop.com.hk/cache/3cda889784a05a3820d118c5e734d595/assets/images/Aesop_An_Introduction_to_Skin_Types_Web_Primary_Full_Bleed_Desktop_2880x580.jpg@0.webp"
                        alt="Travel kits"
                      />
                      <p>Literature</p>
                      <p>
                        Above Us, Steorra Eau de Parfum: celestial literature
                      </p>
                      <p className="text-xs">Three-minute read</p>
                    </div>
                    <div className="space-y-2">
                      <img
                        className="h-[200px] min-w-full object-cover"
                        src="https://www.aesop.com.hk/cache/3cda889784a05a3820d118c5e734d595/assets/images/Aesop_Othertopias_2023_Web_Athenaeum_Thumbnail_Vertical_Desktop_1080x1920px.jpg@0.webp"
                        alt="Travel kits"
                      />
                      <p>Lessons from the lab</p>
                      <p>
                        Ouranon Eau de Parfum: the final chapter of Othertopias
                      </p>
                      <p className="text-xs">One-minute read</p>
                    </div>
                    <div className="space-y-2">
                      <img
                        src="https://www.aesop.com.hk/cache/3cda889784a05a3820d118c5e734d595/assets/images/Aesop_Bar_Soaps_2023_Web_Athenaeum_Thumbnail_Horizontal_Desktop_1920x1080px.jpg@0.webp"
                        alt="Travel kits"
                      />
                      <p>Lessons from the lab</p>
                      <p>Bath time for rown-u s: Aeso Bar Soa s</p>
                      <p className="text-xs">One-minute read</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="group text-left">
                <button className="p-4 cursor-pointer flex items-center  gap-1  font-medium border-b-3 border-transparent hover:border-black hover:font-bold transition-all ">
                  Experience
                </button>
                <div className="absolute text-sm left-0 right-0 top-full opacity-0 invisible group-hover:opacity-100 group-hover:visible z-50 bg-[#fffef2] text-black">
                  <div className="mx-auto max-w-7xl w-full px-12 grid grid-cols-4 gap-6 py-6 max-md:grid-cols-2 max-sm:grid-cols-1">
                    <div className="hover:underline">
                      <img
                        src="https://aesop.eshops.hk/uploads/nav/Aesop-boxes.png"
                        alt="Aesop boxes"
                      />
                      <a href="#" className="font-bold text-black text-md">
                        Online services
                      </a>
                    </div>
                    <div className="hover:underline">
                      <img
                        src="https://aesop.eshops.hk/uploads/nav/Aesop-Facial-Appointments.png"
                        alt="Facial appointments"
                      />
                      <a href="#" className="font-bold text-black text-md">
                        Facial appointments
                      </a>
                    </div>
                    <div className="hover:underline">
                      <img
                        src="https://aesop.eshops.hk/uploads/nav/Aesop-Corporate-Gifts.png"
                        alt="Corporate gifts"
                      />
                      <a href="#" className="font-bold text-black text-md">
                        Corporate gifts
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </nav>

          <div className="flex items-center space-x-4 text-black">
            <HiMiniMagnifyingGlass
              className="text-2xl cursor-pointer"
              onClick={() => setLocalSearchOpen((prev) => !prev)}
            />

            <div
              className={`fixed top-13 p-4 right-0 left-0 overflow-hidden transition-all duration-300 ease-in-out ${
                localSearchOpen ? "max-h-24 opacity-100" : "max-h-0 opacity-0"
              } w-full bg-[#fffef2] shadow-md border-t border-gray-200`}
            >
              <div className="flex items-center px-6 py-2">
                <input
                  type="text"
                  placeholder="I'm looking for..."
                  className="flex-1 bg-transparent text-2xl outline-none placeholder-gray-600"
                  autoFocus={localSearchOpen}
                />
                <FiSearch className="text-3xl text-gray-700 mr-3 " />
              </div>
            </div>
            <LiaShoppingBagSolid className="w-6 h-6 cursor-pointer " />
            <button
              className="md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? (
                <FiX className="w-6 h-6" />
              ) : (
                <IoIosMenu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}
