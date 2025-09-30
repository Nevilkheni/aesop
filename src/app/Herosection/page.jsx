"use client";

import { useState, useRef } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { IoIosArrowRoundForward } from "react-icons/io";

export default function Herosection() {
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);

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
    <section className="relative  w-full h-[545px] sm:h-[1110px]  md:h-[1340px] lg:h-[570px] xl:h-[711px] xxl 2xl:h-screen  bg-no-repeat text-white overflow-hidden">
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        loop
        playsInline
        muted={muted}
      >
        <source
          src="https://aesop.eshops.hk/uploads/above-us/v-9aaa95ba-a67a-4059-a26f-f7f91e563f78_original.mp4"
          type="video/mp4"
        />
      </video>

      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />

      <div className="relative  pb-16 xl:pb-10 flex flex-col items-start lg:items-center justify-end h-full px-6 lg:text-center text-start">
        <div className= "space-y-2 md:space-y-4 lg:space-y-4 flex flex-col lg:justify-center lg:items-center">
          <p className="text-sm   lg:text-sm xl:font-semibold ">
            A new fragrance
          </p>
          <h1 className="text-2xl  md:font-normal  lg:text-3xl font-semibold  ">
            Above Us, Steorra Eau de Parfum
          </h1>
          <p className="text-md  lg:text-base">
            Shall we trust in the unknown?
          </p>

          <button className="mt-2 text-sm flex gap-3 items-center justify-center lg:font-medium text-white md:text-sm lg:max-w-[230px] lg:text-sm   w-full py-2 border border-white  hover:bg-white hover:text-black duration-150 transition">
            Discover the scent <IoIosArrowRoundForward size={30} />
          </button>
        </div>

        <div className="flex absolute gap-2 bottom-2 left-2 xl:bottom-5 xl:left-3">
          <button onClick={togglePlay} className="bg-white/80 p-3 rounded-full">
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
      </div>
    </section>
  );
}
