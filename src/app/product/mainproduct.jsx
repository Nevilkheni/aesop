"use client";

import AddToCartButton from "@/components/ui/Addtocart";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const products = [
  {
    id: 1,
    name: "Herbal Deodorant Roll-On",
    description: "Herbaceous, camphoraceous, fresh",
    size: "50 mL",
    price: "HK $260",
    image:
      "https://aesop.eshops.hk/image-cache/uploads/bodyhand/Oral-Care-Deodorants/115-herbal-deodorant-roll-on-2-1.png@0.webp?v=0910.1645",
  },
  {
    id: 2,
    name: "Déodorant",
    description: "Woody, herbaceous, earthy",
    size: "50 mL",
    price: "HK $260",
    image:
      "https://aesop.eshops.hk/image-cache/uploads/bodyhand/Oral%20Care-%20Deodorants/116-deodorant-2-2.png@0.webp?v=0910.1645",
  },
  {
    id: 3,
    name: "Déodorant Roll-On",
    description: "Woody, herbaceous, earthy",
    size: "50 mL",
    price: "HK $260",
    image:
      "https://aesop.eshops.hk/image-cache/uploads/bodyhand/Oral-Care-Deodorants/117-deodorant-roll-on-2-1.png@0.webp?v=0910.1645",
  },
  {
    id: 4,
    name: "Herbal Deodorant",
    description: "Herbaceous, camphoraceous, fresh",
    size: "50 mL",
    price: "HK $260",
    image:
      "https://aesop.eshops.hk/image-cache/uploads/bodyhand/Oral-Care-Deodorants/118-herbal-deodorant-2-1.png@0.webp?v=0910.1645",
  },
  {
    id: 5,
    name: "Toothpaste",
    description: "Fresh, minty, herbal",
    size: "50 mL",
    price: "HK $260",
    image:
      "https://aesop.eshops.hk/image-cache/uploads/bodyhand/Oral-Care-Deodorants/119-toothpaste-2-1.png@0.webp?v=0910.1645",
  },
  {
    id: 6,
    name: "Mouthwash",
    description: "Refreshing, herbal blend",
    size: "50 mL",
    price: "HK $260",
    image:
      "https://aesop.eshops.hk/image-cache/uploads/bodyhand/Oral-Care-Deodorants/120-mouthwash-2-1.png@0.webp?v=0910.1645",
  },
];

export default function ProductSection() {
  return (
    <section className="px-4 sm:px-6 lg:px-12 py-12 lg:py-20">
      <div className="text-center mx-auto  mb-12   xl:max-w-5xl">
        <p className="text-sm font-medium text-gray-800 mb-2">
          Liberating personal care
        </p>
        <h2 className="text-2xl lg:text-3xl font-normal text-black mb-4">
          For confidence at close quarters
        </h2>
        <p className="text-black leading-relaxed text-md lg:text-base w-full ">
          Aesop offers efficacious oral care alongside a selection of fragrant
          preparations for the body—personal care essentials to ensure cordial
          relations with colleagues, loved ones, and society at large.
        </p>
      </div>

      <div className="max-w-7xl mx-auto">
        <Swiper
          modules={[Navigation]}
          spaceBetween={16}
          slidesPerView={1}
          navigation
          breakpoints={{
            480: { slidesPerView: 2, spaceBetween: 16 },
            768: { slidesPerView: 3, spaceBetween: 20 },
            1024: { slidesPerView: 4, spaceBetween: 24 },
          }}
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <div className="flex flex-col items-center text-center p-4 transition lg:p-0">
                <div className="h-44 sm:h-56 lg:h-60 w-full flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="object-contain max-h-full max-w-full "
                  />
                </div>
                <div className="space-y-4">
                  <h3 className="mt-4  text-sm text-bleck">{product.name}</h3>
                  <p className="text-gray-600 text-xs ">
                    {product.description}
                  </p>
                  <p className="font-semibold text-sm sm:text-md text-gray-700 mt-1">
                    <span className="text-xs sm:text-sm text-gray-400 font-normal">
                      Size
                    </span>
                    <br /> {product.size}
                  </p>
                  <p className="text-base  text-black">{product.price}</p>
                </div>
                <div className="mt-3 w-full">
                  <AddToCartButton />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style jsx global>{`
        .swiper-button-next,
        .swiper-button-prev {
          color: #000 !important;
          width: 32px !important;
          height: 32px !important;
          background: rgba(255, 255, 255, 0.9);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
          transition: background 0.3s;
        }
        .swiper-button-next:hover,
        .swiper-button-prev:hover {
          background: #f3f3f3;
        }
        .swiper-pagination {
          display: none !important;
        }
      `}</style>
    </section>
  );
}
