"use client";
import { useState } from "react";

export default function AddToCartButton() {
  const [count, setCount] = useState(0);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    setAdded(true);
    setCount(1);
  };

  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => (prev > 1 ? prev - 1 : 0));

  return (
    <div className=" w-full mx-auto">
      {!added || count === 0 ? (
        <button
          onClick={handleAdd}
          className="w-full px-6 py-3 bg-neutral-800 text-white text-sm    cursor-pointer hover:bg-neutral-900 transition"
        >
          Add to Cart
        </button>
      ) : (
        <div className="flex justify-between items-center gap-4 w-full px-4 py-2 border rounded-md bg-white">
          <button
            onClick={decrement}
            className="px-3 py-1 text-lg sm:text-xl font-bold text-black hover:text-neutral-700 transition"
          >
            −
          </button>

          <span className="text-lg sm:text-xl font-semibold text-black">
            {count}
          </span>

          <button
            onClick={increment}
            className="px-3 py-1 text-lg sm:text-xl font-bold text-black hover:text-neutral-700 transition"
          >
            +
          </button>
        </div>
      )}
    </div>
  );
}
