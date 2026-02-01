"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

type Location = {
    id: string;
    name: string;
    address: string;
    city: string;
    hours: {
        weekday: string;
        weekend: string;
    };
    phone: string;
    mapUrl: string;
    partnerId: number; // Which delivery partner to show
};

const LOCATIONS: Location[] = [
    {
        id: "alden-bridge",
        name: "ALDEN BRIDGE",
        address: "8000 Research Forest Dr. Suite 340",
        city: "The Woodlands, TX 77382",
        hours: { weekday: "Sun-Thu 11:00am - 9:00pm", weekend: "Fri-Sat 11:00am - 10:00pm" },
        phone: "832.585.0999",
        mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3452.7!2d-95.5!3d30.15!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDA5JzAwLjAiTiA5NcKwMzAnMDAuMCJX!5e0!3m2!1sen!2sus!4v1",
        partnerId: 1
    },
    {
        id: "rayford",
        name: "RAYFORD",
        address: "1234 Rayford Road Suite 100",
        city: "Spring, TX 77386",
        hours: { weekday: "Sun-Thu 11:00am - 9:00pm", weekend: "Fri-Sat 11:00am - 10:00pm" },
        phone: "281.555.1234",
        mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3452.7!2d-95.4!3d30.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDA5JzAwLjAiTiA5NcKwMzAnMDAuMCJX!5e0!3m2!1sen!2sus!4v1",
        partnerId: 2
    },
    {
        id: "creekside",
        name: "CREEKSIDE",
        address: "26400 Kuykendahl Rd Suite A",
        city: "The Woodlands, TX 77375",
        hours: { weekday: "Sun-Thu 11:00am - 9:00pm", weekend: "Fri-Sat 11:00am - 10:00pm" },
        phone: "281.555.5678",
        mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3452.7!2d-95.5!3d30.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDA5JzAwLjAiTiA5NcKwMzAnMDAuMCJX!5e0!3m2!1sen!2sus!4v1",
        partnerId: 3
    },
    {
        id: "woodforest",
        name: "WOODFOREST",
        address: "5678 Woodforest Blvd",
        city: "Houston, TX 77015",
        hours: { weekday: "Sun-Thu 11:00am - 9:00pm", weekend: "Fri-Sat 11:00am - 10:00pm" },
        phone: "713.555.9012",
        mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3452.7!2d-95.3!3d29.8!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDA5JzAwLjAiTiA5NcKwMzAnMDAuMCJX!5e0!3m2!1sen!2sus!4v1",
        partnerId: 4
    },
];

interface LocationsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function LocationsModal({ isOpen, onClose }: LocationsModalProps) {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const currentLocation = LOCATIONS[selectedIndex];

    if (!isOpen) return null;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#f5f5f0] overflow-auto"
        >
            {/* Floating decorations - LEFT SIDE - Animated on location change */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={`left-decorations-${selectedIndex}`}
                    className="absolute left-0 top-0 h-full w-32 pointer-events-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    {/* Ingredient 1 */}
                    <motion.div
                        initial={{ opacity: 0, x: -50, rotate: -45 }}
                        animate={{ opacity: 1, x: 0, rotate: 0 }}
                        transition={{ delay: 0.1, type: "spring", stiffness: 100 }}
                        className="absolute top-24 left-4 w-20 h-20"
                    >
                        <Image src="/assets/Ingredients/ingredients-red-onion.webp" alt="" fill className="object-contain" sizes="80px" />
                    </motion.div>
                    {/* Pizza 1 */}
                    <motion.div
                        initial={{ opacity: 0, x: -80, rotate: -60 }}
                        animate={{ opacity: 1, x: 0, rotate: -10 }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 80 }}
                        className="absolute top-[30%] -left-8 w-36 h-36"
                    >
                        <Image src="/assets/Pizzas/pizza-1.webp" alt="" fill className="object-contain drop-shadow-xl" sizes="144px" />
                    </motion.div>
                    {/* Ingredient 2 */}
                    <motion.div
                        initial={{ opacity: 0, x: -50, rotate: 30 }}
                        animate={{ opacity: 1, x: 0, rotate: 0 }}
                        transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
                        className="absolute top-[50%] left-6 w-16 h-16"
                    >
                        <Image src="/assets/Ingredients/ingredients-basil.webp" alt="" fill className="object-contain" sizes="64px" />
                    </motion.div>
                    {/* Pizza 2 */}
                    <motion.div
                        initial={{ opacity: 0, y: 80, rotate: 45 }}
                        animate={{ opacity: 1, y: 0, rotate: 12 }}
                        transition={{ delay: 0.4, type: "spring", stiffness: 80 }}
                        className="absolute bottom-32 -left-6 w-32 h-32"
                    >
                        <Image src="/assets/Pizzas/pizza-3.webp" alt="" fill className="object-contain drop-shadow-xl" sizes="128px" />
                    </motion.div>
                    {/* Ingredient 3 */}
                    <motion.div
                        initial={{ opacity: 0, y: 50, rotate: -30 }}
                        animate={{ opacity: 1, y: 0, rotate: 0 }}
                        transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
                        className="absolute bottom-16 left-8 w-20 h-20"
                    >
                        <Image src="/assets/Ingredients/ingredients-tomatoes.webp" alt="" fill className="object-contain" sizes="80px" />
                    </motion.div>
                </motion.div>
            </AnimatePresence>

            {/* Floating decorations - RIGHT SIDE - Animated on location change */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={`right-decorations-${selectedIndex}`}
                    className="absolute right-0 top-0 h-full w-32 pointer-events-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    {/* Ingredient 1 */}
                    <motion.div
                        initial={{ opacity: 0, x: 50, rotate: 45 }}
                        animate={{ opacity: 1, x: 0, rotate: 12 }}
                        transition={{ delay: 0.1, type: "spring", stiffness: 100 }}
                        className="absolute top-24 right-4 w-20 h-20"
                    >
                        <Image src="/assets/Ingredients/ingredients-fresh-arugula.webp" alt="" fill className="object-contain" sizes="80px" />
                    </motion.div>
                    {/* Pizza 1 */}
                    <motion.div
                        initial={{ opacity: 0, x: 80, rotate: 60 }}
                        animate={{ opacity: 1, x: 0, rotate: 10 }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 80 }}
                        className="absolute top-[28%] -right-8 w-36 h-36"
                    >
                        <Image src="/assets/Pizzas/pizza-2.webp" alt="" fill className="object-contain drop-shadow-xl" sizes="144px" />
                    </motion.div>
                    {/* Ingredient 2 */}
                    <motion.div
                        initial={{ opacity: 0, x: 50, rotate: -30 }}
                        animate={{ opacity: 1, x: 0, rotate: 0 }}
                        transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
                        className="absolute top-[48%] right-6 w-16 h-16"
                    >
                        <Image src="/assets/Ingredients/ingredients-blackolives.webp" alt="" fill className="object-contain" sizes="64px" />
                    </motion.div>
                    {/* Pizza 2 */}
                    <motion.div
                        initial={{ opacity: 0, y: 80, rotate: -45 }}
                        animate={{ opacity: 1, y: 0, rotate: -8 }}
                        transition={{ delay: 0.4, type: "spring", stiffness: 80 }}
                        className="absolute bottom-36 -right-4 w-28 h-28"
                    >
                        <Image src="/assets/Pizzas/pizza-4.webp" alt="" fill className="object-contain drop-shadow-xl" sizes="112px" />
                    </motion.div>
                    {/* Ingredient 3 */}
                    <motion.div
                        initial={{ opacity: 0, y: 50, rotate: 30 }}
                        animate={{ opacity: 1, y: 0, rotate: 0 }}
                        transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
                        className="absolute bottom-12 right-8 w-18 h-18"
                    >
                        <Image src="/assets/Ingredients/ingredients-mushroom-slices.webp" alt="" fill className="object-contain" sizes="72px" />
                    </motion.div>
                </motion.div>
            </AnimatePresence>

            {/* Header */}
            <motion.header
                initial={{ y: -80 }}
                animate={{ y: 0 }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className="flex justify-center pt-8 pb-6"
            >
                <div className="flex items-center bg-[#1c1c1c] rounded-full px-2 py-2 shadow-xl">
                    <div className="bg-primary text-white px-8 py-3 rounded-full font-bold tracking-widest text-lg">
                        CRUST PIZZA
                    </div>
                    <div className="flex items-center bg-[#2a2a2a] rounded-full mx-2 px-4 py-2">
                        <input
                            type="text"
                            placeholder="City, State or Zip"
                            className="bg-transparent text-white/70 placeholder:text-white/50 outline-none w-48 text-sm"
                        />
                        <svg className="w-5 h-5 text-white/50 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    <button className="bg-primary text-white px-6 py-3 rounded-full font-bold tracking-wider text-sm flex items-center gap-2 hover:bg-primary/90 transition-colors">
                        ORDER ONLINE
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M19 7c0-1.1-.9-2-2-2h-3v2h3v2.65L13.52 14H10V9H6c-2.21 0-4 1.79-4 4v3h2c0 1.66 1.34 3 3 3s3-1.34 3-3h4.48L19 10.35V7zM7 17c-.55 0-1-.45-1-1h2c0 .55-.45 1-1 1z" />
                            <path d="M5 6h5v2H5zm14 7c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zm0 4c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" />
                        </svg>
                    </button>
                </div>

                {/* Close button */}
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={onClose}
                    className="absolute top-8 right-8 w-10 h-10 flex items-center justify-center rounded-full bg-black/10 hover:bg-black/20 transition-colors z-50"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </motion.button>
            </motion.header>

            {/* Title */}
            <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-center text-4xl md:text-5xl font-bold tracking-tight mt-4 mb-10"
            >
                VISIT ANY OF OUR LOCATIONS
            </motion.h1>

            {/* Location Selector */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="max-w-4xl mx-auto px-8 mb-12"
            >
                <div className="relative flex items-center">
                    {/* Line connecting dots */}
                    <div className="absolute left-0 right-16 top-[calc(100%-10px)] h-[2px] bg-gray-300" />

                    <div className="flex-1 flex justify-between">
                        {LOCATIONS.map((location, i) => (
                            <motion.button
                                key={location.id}
                                onClick={() => setSelectedIndex(i)}
                                className="relative z-10 flex flex-col items-center"
                                whileHover={{ scale: 1.05 }}
                            >
                                <motion.span
                                    className={`text-sm font-bold tracking-wider mb-3 transition-colors ${i === selectedIndex ? "text-primary" : "text-gray-500"
                                        }`}
                                    animate={{ scale: i === selectedIndex ? 1.05 : 1 }}
                                >
                                    {location.name}
                                </motion.span>

                                <div className="relative flex items-center justify-center">
                                    {i === selectedIndex && (
                                        <motion.div
                                            layoutId="selector-ring"
                                            className="absolute w-8 h-8 rounded-full border-2 border-primary"
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                        />
                                    )}
                                    <motion.div
                                        className={`w-4 h-4 rounded-full transition-colors ${i === selectedIndex
                                            ? "bg-primary"
                                            : "bg-white border-2 border-gray-400"
                                            }`}
                                        animate={{ scale: i === selectedIndex ? 1.2 : 1 }}
                                    />
                                </div>
                            </motion.button>
                        ))}
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.1, x: 5 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setSelectedIndex((prev) => (prev + 1) % LOCATIONS.length)}
                        className="ml-8 w-10 h-10 flex items-center justify-center"
                    >
                        <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </motion.button>
                </div>
            </motion.div>

            {/* Location Content */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="max-w-6xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-8 items-center"
            >
                {/* Delivery Partner Image */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={`partner-${currentLocation.id}`}
                        initial={{ opacity: 0, x: -80, rotate: -15 }}
                        animate={{ opacity: 1, x: 0, rotate: 0 }}
                        exit={{ opacity: 0, x: -80, rotate: -15 }}
                        transition={{ type: "spring", stiffness: 80, damping: 15 }}
                        className="relative w-full h-[320px] flex items-center justify-center"
                    >
                        <div className="relative w-72 h-72">
                            <Image
                                src={`/assets/DeliveryPartner/partner${currentLocation.partnerId}.webp`}
                                alt="Delivery Partner"
                                fill
                                className="object-contain drop-shadow-xl"
                                sizes="288px"
                            />
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Location Details */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={`details-${currentLocation.id}`}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -30 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-4"
                    >
                        <h2 className="text-2xl font-bold tracking-wide">{currentLocation.name}</h2>

                        <div className="text-gray-600">
                            <p>{currentLocation.address}</p>
                            <p>{currentLocation.city}</p>
                        </div>

                        <div>
                            <h3 className="font-bold text-lg tracking-wide mb-2">HOURS OF OPERATION</h3>
                            <p className="text-gray-600 text-sm">{currentLocation.hours.weekday}</p>
                            <p className="text-gray-600 text-sm">{currentLocation.hours.weekend}</p>
                        </div>

                        <motion.a
                            href={`tel:${currentLocation.phone}`}
                            whileHover={{ scale: 1.02 }}
                            className="inline-flex items-center gap-2 text-primary font-bold"
                        >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                            </svg>
                            {currentLocation.phone}
                        </motion.a>
                    </motion.div>
                </AnimatePresence>

                {/* Map */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={`map-${currentLocation.id}`}
                        initial={{ opacity: 0, x: 80 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 80 }}
                        transition={{ duration: 0.4 }}
                        className="relative w-full h-[250px] rounded-xl overflow-hidden shadow-lg"
                    >
                        <iframe
                            src={currentLocation.mapUrl}
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </motion.div>
                </AnimatePresence>
            </motion.div>
        </motion.div>
    );
}
