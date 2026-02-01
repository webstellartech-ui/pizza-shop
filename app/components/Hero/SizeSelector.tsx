"use client";

import { useState } from "react";
import { clsx } from "clsx";

export default function SizeSelector() {
    const [selectedSize, setSelectedSize] = useState("L");
    const sizes = ["S", "M", "L", "XL"];

    return (
        <div className="flex flex-col items-center gap-4 py-8 relative z-20">
            <span className="text-secondary font-bold tracking-widest text-xs uppercase">Select Size</span>
            <div className="flex items-center gap-3">
                {sizes.map((size) => (
                    <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={clsx(
                            "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 border-2",
                            selectedSize === size
                                ? "bg-black text-white border-black scale-110 shadow-lg"
                                : "bg-transparent text-secondary border-gray-300 hover:border-gray-400 hover:bg-gray-100"
                        )}
                        aria-label={`Select size ${size}`}
                    >
                        {size}
                    </button>
                ))}
            </div>
        </div>
    );
}
