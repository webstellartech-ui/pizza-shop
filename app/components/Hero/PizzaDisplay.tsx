"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Pizza } from "./data";

interface PizzaDisplayProps {
    pizza: Pizza;
    direction: number;
}

export default function PizzaDisplay({ pizza, direction }: PizzaDisplayProps) {
    return (
        <div className="relative w-[500px] h-[500px] md:w-[650px] md:h-[650px] flex items-center justify-center">
            <AnimatePresence mode="wait">
                <motion.div
                    key={pizza.id}
                    initial={{
                        opacity: 0,
                        rotate: direction * 25,
                        scale: 0.85,
                    }}
                    animate={{
                        opacity: 1,
                        rotate: 0,
                        scale: 1,
                    }}
                    exit={{
                        opacity: 0,
                        rotate: direction * -25,
                        scale: 0.85,
                    }}
                    transition={{
                        duration: 0.5,
                        ease: "easeOut",
                    }}
                    className="relative w-full h-full"
                >
                    <Image
                        src={pizza.image}
                        alt={pizza.name}
                        fill
                        className="object-contain drop-shadow-2xl"
                        priority
                        sizes="(max-width: 768px) 500px, 650px"
                    />
                </motion.div>
            </AnimatePresence>

            {/* Order Button - centered on pizza */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 bg-black/85 text-white px-10 py-4 rounded-full font-bold tracking-widest text-sm shadow-2xl backdrop-blur-sm border border-white/10"
            >
                ORDER NOW
            </motion.button>
        </div>
    );
}
