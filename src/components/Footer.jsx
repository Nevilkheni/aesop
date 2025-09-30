"use client";
import {
  FaInstagram,
  FaLinkedin,
  FaPinterest,
  FaFacebookSquare,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Package } from "lucide-react";
import { MdOutlineLock } from "react-icons/md";
import { MdOutlineWaterDrop } from "react-icons/md";
import { FiGift } from "react-icons/fi";
import { MdKeyboardArrowDown } from "react-icons/md";
import { useState } from "react";
export default function Footer() {
  const [langOpen, setLangOpen] = useState(false);

  return (
    <footer className="bg-[#252525]  text-[#fffef2] ">
      <div className=" xl:max-w-[1200px] xl:mx-auto">
        <div className="px-5 pt-7 pb-1.5 lg:px-0 lg:pt-0 lg:pb-0 ">
          <div className="py-4  lg:flex lg:py-8 ">
            <div className="flex py-2 gap-2.5 lg:py-0 lg:px-4 lg:min-w-[252px] xl:min-w-[300px] ">
              <span className="">
                <Package className="h-[24px] w-[24px] " />
              </span>
              <p className="text-sm font-semibold ">
                Complimentary shipping on orders over $500
              </p>
            </div>
            <div className="flex py-2 gap-2.5 lg:py-0 lg:px-4 lg:min-w-[252px] xl:min-w-[300px]">
              <span className="">
                <MdOutlineLock className="h-[24px] w-[24px]" />
              </span>
              <p className="text-sm font-semibold">Secure Checkout</p>
            </div>
            <div className="flex py-2 gap-2.5 lg:py-0 lg:px-4 lg:min-w-[252px] xl:min-w-[300px]">
              <span className="">
                <MdOutlineWaterDrop className="h-[24px] w-[24px]" />
              </span>
              <p className="text-sm font-semibold">Complimentary samples</p>
            </div>
            <div className="flex py-2 gap-2.5 lg:py-0 lg:px-4 lg:min-w-[252px] xl:min-w-[300px]">
              <span className="">
                <FiGift className="h-[24px] w-[24px]" />
              </span>
              <p className="text-sm font-semibold">
                Complimentary gift wrapping
              </p>
            </div>
          </div>
        </div>

        <div className="lg:grid lg:grid-cols-[22.22%_22.22%_22.22%_33.33%]">
          <div className="px-5 pt-6 pb-2 lg:px-4 lg:py-4 lg:pt-0 lg:pb-0 lg:mt-6">
            <h3 className="text-lg font-bold pb-[15px]">Orders and support</h3>
            <p className="w-full mb-[15px] h-0.5 bg-gray-400 "></p>
            <ul>
              <li>
                <a href="#" className="hover:underline text-sm pb-2">
                  Contact us
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline text-sm pb-2">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline text-sm pb-2">
                  Shipping
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline text-sm pb-2">
                  Returns
                </a>
              </li>
            </ul>
          </div>

          <div className="px-5 pt-6 pb-2 lg:px-4 lg:py-4 lg:pt-0 lg:pb-0 lg:mt-6">
            <h3 className="text-lg font-bold pb-[15px]">About</h3>
            <p className="w-full mb-[15px] h-0.5 bg-gray-400 "></p>
            <ul>
              <li>
                <a href="#" className="hover:underline text-sm pb-2">
                  Our story
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline text-sm pb-2">
                  Foundation
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline text-sm pb-2">
                  Privacy policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline text-sm pb-2">
                  Terms and conditions
                </a>
              </li>
            </ul>
          </div>

          <div className="px-5 pt-6 pb-2 lg:px-4 lg:py-4 lg:pt-0 lg:pb-0 lg:mt-6">
            <h3 className="text-lg font-bold pb-[15px]">Sustainability</h3>
            <p className="w-full mb-[15px] h-0.5 bg-gray-400  "></p>
            <p className="text-sm leading-6 lg:leading-5.5">
              All Aesop products are vegan, and we do not test our formulations
              or ingredients on{" "}
              <br className="hidden md:hidden lg:block xl:hidden" />
              animals.
              <br className="md:hidden lg:block" /> We are Leaping Bunny
              approved and a Certified B Corporation.
              <br />
              <a href="#" className="underline">
                Learn more
              </a>
            </p>
          </div>

          <div className="px-5 pt-6 pb-2 lg:items-center my-auto lg:pt-1.5 lg:px-4 ">
            <div className="flex  mb-6.5 lg:mb-13 lg:ml-14 justify-start gap-8 lg:gap-6 xl:ml-16 xl:mt-8 ">
              <a href="#">
                <FaInstagram className="h-[24px] w-[24px]" />
              </a>
              <a href="#">
                <FaLinkedin className="h-[24px] w-[24px]" />
              </a>
              <a href="#">
                <FaPinterest className="h-[24px] w-[24px]" />
              </a>
              <a href="#">
                <FaFacebookSquare className="h-[24px] w-[24px]" />
              </a>
              <a href="#">
                <FaXTwitter className="h-[24px] w-[24px]" />
              </a>
            </div>

            <div className="flex flex-col lg:flex-row lg:gap-8 lg:start lg:ml-14 xl:ml-16 ">
              <label className="mb-2 text-sm lg:font-bold  text-[#fffef2] lg:mb-auto lg:my-auto">
                Language
              </label>
              <div className="relative">
                <div
                  className="flex  items-center border border-[#fffef2] px-4 py-2.5 w-full justify-between lg:w-auto xl:gap-1 cursor-pointer xl:text-center xl:px-3"
                  onClick={() => setLangOpen(!langOpen)}
                >
                  <select className="appearance-none xl:ml-2 bg-transparent  focus:outline-none text-sm pr-2 pointer-events-none">
                    <option className="text-sm font-bold ">EN</option>
                  </select>
                  <MdKeyboardArrowDown className="text-white text-lg items-center" />
                </div>

                {langOpen && (
                  <div className="absolute top-full left-0  bg-[#fffef2] text-black  shadow-lg z-50 min-w-full">
                    <button
                      className="w-full text-left px-4 py-2 text-sm hover:bg-blue-400"
                      onClick={() => {
                        setLangOpen(false);
                      }}
                    >
                      EN
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mx-4 mt-5 border-t-2 border-t-gray-400 lg:mt-10 lg:mx-0 ">
          <div className="py-6 flex flex-col lg:flex-row lg:justify-between lg:pr-4 lg:py-5 xl:py-4  ">
            <p className="text-xs mb-4 lg:mb-0">© Aesop</p>

            <div className="flex text-[11px] text-center items-center ">
              Terms and Conditions
              <span className="px-1 xl:text-xl items-center"> • </span> Sitemap
              <span className="px-1  xl:text-xl items-center"> • </span> Privacy
              Policy
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
