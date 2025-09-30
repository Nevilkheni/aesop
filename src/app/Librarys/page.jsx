"use client";

import Image from "next/image";
import { IoIosArrowRoundForward } from "react-icons/io";

const articles = [
  {
    id: 1,
    category: "Literature",
    title: "Above Us, Steorra Eau de Parfum: celestial literature",
    readTime: "Three-minute read",
    image:
      "https://aesop.eshops.hk/uploads/above-us/Aesop_An_Introduction_to_Skin_Types_Web_Primary_Full_Bleed_Desktop_2880x580.jpg",
  },
  {
    id: 2,
    category: "Lessons from the lab",
    title: "The story of Geranium Leaf Body Care",
    readTime: "Five-minute read",
    image:
      "https://aesop.eshops.hk/uploads/guide/geranium/Aesop_Geranium_Leaf_2025_Web_Athenaeum_Secondary_Group_Mid_Desktop_2560x1440px.jpg",
  },
  {
    id: 3,
    category: "Product",
    title:
      "The shower, your stage: enhancing ablutions with Eleos Nourishing Body Cleanser",
    readTime: "Three-minute read",
    image:
      "https://aesop.eshops.hk/uploads/bodyhand/Aesop_Eleos_Nourishing_Body_Cleanser_2025_Web_Hand_Body_Category_Page_Primary_Full_Bleed_Mobile_900x.jpg",
  },
];

export default function Library() {
  return (
    <section className="bg-[#f6f5e8] py-16 px-4 xl:px-0 ">
      <div className=" m-auto xl:max-w-6xl ">
        <div className="flex justify-between items-center h-16">
          <h2 className="text-2xl lg:text-3xl p-4 font-serif text-black font-medium">
            Library
          </h2>
          <a
            href="#"
            className="text-sm hidden lg:block underline underline-offset-2 text-black hover:text-gray-700"
          >
            View all
          </a>
        </div>

        <div className="grid grid-cols-1 mx-auto md:grid-cols-3 gap-5">
          {articles.map((article) => (
            <article key={article.id}>
              <div className="relative w-full h-46 sm:h-42 lg:h-58 xl:h-70  overflow-hidden ">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="mt-4">
                <p className="text-sm font-medium text-black">
                  {article.category}
                </p>
                <h3 className="mt-1  text-sm leading-snug text-black">
                  {article.title}
                </h3>
                <p className="mt-1 text-xs text-gray-600">{article.readTime}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <button className="lg:hidden flex  mt-10 justify-center items-center text-black  lg:w-[300px] w-full py-2 gap-3 font-semibold border border-gray-300 text-sm hover:bg-black hover:text-white duration-150 transition">
        View all
        <IoIosArrowRoundForward size={30} />
      </button>
    </section>
  );
}
