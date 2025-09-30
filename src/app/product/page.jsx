"use client";

import ProductSection from "./mainproduct";
import { IoIosArrowRoundForward } from "react-icons/io";

export default function Products() {
  return (
    <main className="bg-[#fffef2] pb-6">
      <div className="flex flex-col   lg:flex-row items-center lg:items-start pt-25  gap-8 lg:gap-0  ">
        <div className="flex-2 w-full">
          <video
            className=" w-full object-cover lg:pr-6"
            autoPlay
            loop
            muted
            playsInline
          >
            <source
              src="https://aesop.eshops.hk/uploads/video/Aesop_Provocateurs_2025_Homepage_Primary_16x9_1920x1080px.mp4"
              type="video/mp4"
            />
          </video>
        </div>

        <div className="flex-1 px-5 space-y-4 lg:px-10 lg:mr-22 w-auto">
          <p className="font-semibold text-sm text-gray-700">
            Approved by the Scent Supervisors
          </p>
          <h2 className="text-2xl lg:text-3xl  font-normal text-black">
            Formulations that pass the test
          </h2>
          <p className="text-gray-600 leading-6">
            From a gargle of Mouthwash to an odour-banishing spritz of
            Déodorant, these rigorously aromatic formulations are ready for any
            eventuality— no matter how seemingly absurd.
          </p>

          <button className="mt-4 flex lg:absolute  sm:max-w-[300px] justify-center items-center text-black  lg:w-[300px] w-full py-2 gap-3 font-semibold border border-gray-300 text-sm hover:bg-black hover:text-white duration-150 transition">
            Discover more <IoIosArrowRoundForward size={30} />
          </button>
        </div>
      </div>

      <ProductSection />

      {/* <div className="flex flex-col lg:flex-row-reverse my-12 lg:my-20 gap-6 lg:gap-0  ">
        <img
          className="lg:w-3/5 my-4 lg:my-0 w-full 2xl:min-w-[1585px]"
          src="https://aesop.eshops.hk/uploads/homepage/Aesop_Fragrance_2024_Web_Armoire_Page_Secondary_02B_Fashion_Walk_HK_Carousel_Desktop_2560x1440px.jpg"
          alt="Above Us, Steorra"
        />
        <div className="flex flex-col mx-auto px-4 lg:px-10 xl:px-20 space-y-4 order-2 xl:ml-20">
          <p className="font-semibold text-sm text-gray-700">
            In-store consultation
          </p>
          <h2 className="text-2xl  lg:text-3xl  text-black">
            Experience the Fragrance Armoire
          </h2>
          <p className="text-gray-600 leading-6 text-md lg:text-base">
            Unconventional fragrances necessitate unconventional encounters: try
            our aromas via an immersive cabinet at select locations around the
            world.
          </p>

          <button className="mt-4 flex sm:max-w-[300px] justify-center items-center text-black  lg:w-[300px] w-full py-2 gap-3 font-semibold border border-gray-300 text-sm hover:bg-black hover:text-white duration-150 transition">
            Find a store <IoIosArrowRoundForward size={30} />
          </button>
        </div>
      </div> */}
      <div className="flex flex-col lg:flex-row-reverse  gap-6 lg:gap-0 ">
        <img
          className=" lg:w-[55%] xl:w-3/5 2xl:w-[65%] my-4 lg:my-0 w-full  object-cover sm:h-[625px] md:h-full lg:h-auto lg:pl-4 "
          src="/img3.jpg"
          alt="Above Us, Steorra"
        />
        <div className=" px-5 space-y-4 lg:px-10 lg:ml-22 w-auto ">
          <p className="font-semibold text-sm text-gray-700">
            In-store consultation
          </p>
          <h2 className="text-2xl lg:font-light lg:text-3xl text-black">
            Experience the Fragrance Armoire
          </h2>
          <p className="text-gray-600 leading-6 text-md md:text-md lg:text-base">
            Unconventional fragrances necessitate unconventional encounters: try
            our aromas via an immersive cabinet at select locations around the
            world.
          </p>

          <button className="mt-4 lg:absolute lg:w-[270px] flex sm:max-w-[300px] justify-center items-center text-black   w-full py-2 gap-3 font-semibold border border-gray-300 text-sm hover:bg-black hover:text-white duration-150 transition">
            Find a store <IoIosArrowRoundForward size={30} />
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-4  lg:gap-0 my-12 lg:my-0 lg:py-25">
        <img
          className=" lg:w-[55%] xl:w-3/5 2xl:w-[65%] my-4 lg:my-0 w-full  object-cover sm:h-[625px] md:h-full lg:h-auto lg:pr-4"
          src="https://aesop.eshops.hk/uploads/homepage/Aesop_Downtown_LA_Carousel_1_Desktop_1584%E2%80%8A%C3%97%E2%80%8A800px-default.jpg"
          alt="Store locator"
        />

        <div className="flex flex-col  2xl:mx-0 px-4 lg:px-10 space-y-4 order-2 lg:mr-20">
          <h2 className="text-2xl lg:text-3xl text-black font-light">Store locator</h2>
          <p className="text-gray-600 leading-6">
            Our consultants are available to host you in-store and provide
            tailored guidance on gift purchase.
          </p>

          <button className="mt-4 flex sm:max-w-[270px] xl:w-[300px] justify-center items-center text-black  lg:w-[300px] w-full py-2 gap-3 font-semibold border border-gray-300 text-sm hover:bg-black hover:text-white duration-150 transition">
            Find a nearby store <IoIosArrowRoundForward size={30} />
          </button>
        </div>
      </div>
    </main>
  );
}
