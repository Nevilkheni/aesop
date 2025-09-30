"use client";

import AddToCartButton from "@/components/ui/Addtocart";
import Image from "next/image";
import { useState, useRef } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { IoIosArrowRoundForward } from "react-icons/io";

export default function Aboutus() {
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  const videoRef = useRef(null);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (paused) {
      videoRef.current.play();
    } else {
      videoRef.current.pause();
    }
    setPaused(!paused);
  };

  return (
    <main className="bg-[#fef6ec] ">
      <div className="grid  grid-cols-1 lg:grid-cols-2">
        <section className="relative text-white">
          <video
            ref={videoRef}
            className="w-full h-[540px]  sm:h-[1110px] md:h-[1340px] lg:h-full  object-cover "
            autoPlay
            loop
            playsInline
            muted={muted}
          >
            <source
              src="https://aesop.eshops.hk/uploads/above-us/v-0879e2f7-af27-46c9-a3fc-fdbd9d222aac_original.mp4"
              type="video/mp4"
            />
          </video>

          <div className="absolute inset-0  flex  flex-col justify-end px-6 pb-16 xl:pb-8 lg:pb-16 bg-gradient-to-t from-black/40 via-transparent ">
            <div className=" lg:max-w-md   mx-auto space-y-3 2xl:max-w-max 2xl:space-y-4 ">
              <p className="text-sm">Above Us, Steorra</p>
              <h1 className="text-3xl sm:text-[25px] lg:text-3xl ">
                A fragrant fable
              </h1>
              <p className="text-md  lg:text-base">
                Our latest fragrance is inspired by the sense of awe and
                possibility felt when looking up at a star-strewn sky.
              </p>

              <button className="mt-2 text-sm flex gap-3 font-bold items-center justify-center lg:font-medium text-white md:text-sm  lg:max-w-[230px] lg:text-sm   w-full py-2 border border-white  hover:bg-white hover:text-black duration-150 transition">
                Discover the Eau de Parfum <IoIosArrowRoundForward size={30} />
              </button>
            </div>
          </div>
          <div className="flex absolute gap-2 bottom-2 left-2 xl:bottom-5 xl:left-3">
            <button
              onClick={togglePlay}
              className="bg-white/80 p-3 rounded-full"
            >
              {paused ? (
                <Play className="w-5 h-5 text-black" />
              ) : (
                <Pause className="w-5 h-5 text-black" />
              )}
            </button>
            <button
              onClick={() => setMuted(!muted)}
              className="bg-white/80 p-3 rounded-full"
            >
              {muted ? (
                <VolumeX className="w-5 h-5 text-black" />
              ) : (
                <Volume2 className="w-5 h-5 text-black" />
              )}
            </button>
          </div>
        </section>

        <section className=" bg-[#fdf8f3] py-10 px-5  lg:my-10 2xl:my-auto  text-black container  ">
          <div className="space-y-4  ">
            <p className="text-sm font-semibold lg:text-center">
              A new fragrance
            </p>
            <h2 className="text-2xl lg:text-3xl lg:px-10 lg:text-center ">
              Above Us, Steorra Eau de Parfum
            </h2>
            <p className="lg:text-center lg:mx-16">
              A glowing constellation of Amber, emblazoned with a radical streak
              of Cardamom.
            </p>
          </div>

        <div
  className="my-8 relative mx-auto w-[260px] h-[260px] sm:w-[500px] sm:h-[500px] md:w-[566px] md:h-[586px] lg:w-[250px] lg:h-[280px] xl:w-[340px] xl:h-[360px] 2xl:w-[625px] 2xl:h-[645px]"
  onMouseEnter={() => setHovered(true)}
  onMouseLeave={() => setHovered(false)}
>
  <Image
    src="https://aesop.eshops.hk/image-cache/uploads/fragrance/Opulent/20250915b-above-us-50ml.png@0.webp?v=0922.1137"
    alt="Perfume Product"
    fill
    className={`object-cover transition-opacity duration-500 p-4 ${
      hovered ? "opacity-0" : "opacity-100"
    }`}
  />

  <Image
    src="https://aesop.eshops.hk/image-cache/uploads/fragrance/Opulent/194-above-us-steorra-eau-de-parfum-2-11.jpg@0.webp?v=0922.1137"
    alt="Perfume Product Hover"
    fill
    className={`absolute top-0 left-0 object-cover transition-opacity duration-500 p-4  ${
      hovered ? "opacity-100" : "opacity-0"
    }`}
  />
</div>


          <p className="text-sm text-center font-semibold">
            Above Us, Steorra Eau de Parfum
          </p>
          <p className="text-center text-sm mt-6  mb-2">HK $1,500</p>
          <div className="sm:w-[500px] px-6 2xl:px-0 md:max-w-lg  lg:max-w-[280px] xl:max-w-[350px]  font-semibold  text-[#fdf8f3] 2xl:min-w-[620px] mx-auto  ">
            <AddToCartButton />
          </div>
        </section>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 items-center sm:gap-8 lg:gap-0 bg-[#fef6ec] ">
        <div className="order-1 lg:order-2">
          <img
            src="https://aesop.eshops.hk/uploads/above-us/Aesop_Above_Us_Steorra_GWP_Web_Homepage_Secondary_Mid_Desktop_2560x1440px.jpg"
            className="w-full object-cover sm:h-screen lg:h-full h-[65vh]"
            alt="Perfume Promo"
          />
        </div>

        <div className="space-y-4 px-4 lg:px-20 lg:mx-auto order-2  my-4 lg:my-0 lg:m-0 lg:order-1 2xl:mx-auto">
          <p className="font-semibold text-sm text-gray-700">
            An aromatic gift
          </p>
          <h2 className="text-2xl lg:text-3xl text-black ">
            Above us, Steorra Eau de Parfum
          </h2>
          <p className="text-gray-600 text-md lg:text-base 2xl:max-w-4xl">
            Above Us, Steorra Eau de Parfum charts a course through an amber
            constellation, emblazoned with sizzling Cardamom. Receive a 2mL
            sample with any online purchase over HKD 800.
          </p>
          <button className="mt-4 flex sm:max-w-[300px] justify-center items-center text-black  lg:w-[300px] w-full py-2 gap-3 font-semibold border border-gray-300 text-sm hover:bg-black hover:text-white duration-150 transition">
            Explore product ranges
            <IoIosArrowRoundForward size={30} />
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row py-12 sm:py-2 lg:py-25 gap-5 lg:gap-0   ">
        <img
          className=" lg:w-[60%] xl:w-3/5 2xl:w-[70%] my-4 lg:my-0 w-full   object-cover h-[305px] sm:h-[625px] md:h-[120vh] lg:h-auto lg:pr-4 "
          src="/img1.jpg"
          alt="Above Us, Steorra"
        />
        <div className=" px-5 space-y-4 lg:px-10 lg:mr-22 w-auto ">
          <p className="font-semibold text-sm text-gray-700">A new fragrance</p>
          <h2 className="text-2xl lg:text-3xl text-black">
            Above Us, Steorra Eau de Parfum
          </h2>
          <p className="text-gray-600 leading-6 text-md md:text-md lg:text-base">
            A glowing constellation of ingredients illuminates the imagined
            scent of Amber as a radical streak of Cardamom soars above.
          </p>

          <button className="mt-4 lg:absolute lg:w-[300px] flex sm:max-w-[300px] justify-center items-center text-black   w-full py-2 gap-3 font-semibold border border-gray-300 text-sm hover:bg-black hover:text-white duration-150 transition">
            Discover Above Us, Steorra
            <IoIosArrowRoundForward size={30} />
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row-reverse pb-25 gap-6 lg:gap-0  ">
        <img
          className=" lg:w-[55%] xl:w-3/5 2xl:w-[65%] my-4 lg:my-0 w-full   object-cover h-[305px] sm:h-[625px] md:h-[120vh] lg:h-auto lg:pl-4 "
          src="/img2.jpg"
          alt="Above Us, Steorra"
        />
        <div className=" px-5 space-y-4 lg:px-10 lg:ml-22 w-auto ">
          <p className="font-semibold text-sm text-gray-700">Fragrances</p>
          <h2 className="text-2xl lg:text-3xl text-black">
            An ambery addition
          </h2>
          <p className="text-gray-600 leading-6 text-md md:text-md lg:text-base">
            Above Us, Steorra Eau de Parfum brings a unique amber signature to
            our range of unconventional fragrances
          </p>

          <button className="mt-4 lg:absolute lg:w-[270px] flex sm:max-w-[300px] justify-center items-center text-black   w-full py-2 gap-3 font-semibold border border-gray-300 text-sm hover:bg-black hover:text-white duration-150 transition">
            Discover Fragrance
            <IoIosArrowRoundForward size={30} />
          </button>
        </div>
      </div>
    </main>
  );
}
