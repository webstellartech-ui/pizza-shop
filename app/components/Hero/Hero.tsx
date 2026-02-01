"use client";

import { useState, useEffect } from "react";
import Navbar from "./Navbar";
import { PIZZAS, INGREDIENTS } from "./data";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import LocationsModal from "./LocationsModal";

export default function Hero() {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [direction, setDirection] = useState(1);
    const [mounted, setMounted] = useState(false);
    const [showLocations, setShowLocations] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleSelect = (index: number) => {
        if (index === selectedIndex) return;
        const newDirection = index > selectedIndex ? 1 : -1;
        setDirection(newDirection);
        setSelectedIndex(index);
    };

    const currentPizza = PIZZAS[selectedIndex];
    const currentIngredients = currentPizza.ingredients;

    // Arc configuration
    const SVG_WIDTH = 1200;
    const SVG_HEIGHT = 550;
    const CENTER_X = SVG_WIDTH / 2;
    const CENTER_Y = 850;

    const INNER_RADIUS = 420;
    const OUTER_RADIUS = 520;

    // Wider arc for better text spacing
    const startAngle = 205;
    const endAngle = 335;

    const getPos = (angleDeg: number, r: number) => {
        const angleRad = (angleDeg * Math.PI) / 180;
        return {
            x: Math.round((CENTER_X + r * Math.cos(angleRad)) * 10) / 10,
            y: Math.round((CENTER_Y + r * Math.sin(angleRad)) * 10) / 10
        };
    };

    const innerStart = getPos(startAngle, INNER_RADIUS);
    const innerEnd = getPos(endAngle, INNER_RADIUS);
    const outerStart = getPos(startAngle, OUTER_RADIUS);
    const outerEnd = getPos(endAngle, OUTER_RADIUS);

    // Ingredient positions - LARGER size
    const leftPositions = [
        { top: '30%', left: '10%', rotate: -20 },
        { top: '52%', left: '4%', rotate: -8 },
        { top: '75%', left: '-2%', rotate: 15 },
    ];
    const rightPositions = [
        { top: '30%', right: '10%', rotate: 20 },
        { top: '52%', right: '4%', rotate: 8 },
        { top: '75%', right: '-2%', rotate: -15 },
    ];

    return (
        <main className="relative w-full h-screen overflow-hidden">
            <Navbar />

            {/* Left Side Ingredients - LARGER */}
            <AnimatePresence mode="wait">
                {mounted && currentIngredients.slice(0, 3).map((id, i) => {
                    const ing = INGREDIENTS[id];
                    if (!ing) return null;
                    const pos = leftPositions[i] || leftPositions[0];
                    return (
                        <motion.div
                            key={`left-${currentPizza.id}-${id}`}
                            initial={{ opacity: 0, x: -80, scale: 0.3, rotate: -30 }}
                            animate={{ opacity: 1, x: 0, scale: 1, rotate: pos.rotate }}
                            exit={{ opacity: 0, x: -80, scale: 0.3, rotate: -30 }}
                            transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
                            className="absolute w-20 h-20 md:w-55 md:h-55 z-10 drop-shadow-xl"
                            style={{ top: pos.top, left: pos.left }}
                        >
                            <Image src={ing.image} alt="" fill className="object-contain" sizes="96px" />
                        </motion.div>
                    );
                })}
            </AnimatePresence>

            {/* Right Side Ingredients - LARGER */}
            <AnimatePresence mode="wait">
                {mounted && currentIngredients.slice(0, 3).map((id, i) => {
                    const ing = INGREDIENTS[id];
                    if (!ing) return null;
                    const pos = rightPositions[i] || rightPositions[0];
                    return (
                        <motion.div
                            key={`right-${currentPizza.id}-${id}`}
                            initial={{ opacity: 0, x: 80, scale: 0.3, rotate: 30 }}
                            animate={{ opacity: 1, x: 0, scale: 1, rotate: pos.rotate }}
                            exit={{ opacity: 0, x: 80, scale: 0.3, rotate: 30 }}
                            transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
                            className="absolute w-20 h-20 md:w-55 md:h-55 z-10 drop-shadow-xl"
                            style={{ top: pos.top, right: pos.right }}
                        >
                            <Image src={ing.image} alt="" fill className="object-contain" sizes="96px" />
                        </motion.div>
                    );
                })}
            </AnimatePresence>

            {/* Central Area */}
            <div className="absolute inset-0 flex items-center justify-center pt-16">
                <div className="relative w-[1200px] h-[750px]">

                    {/* SVG Arcs */}
                    {mounted && (
                        <svg
                            className="absolute top-0 left-0 w-full h-[550px] z-20 pointer-events-none"
                            viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
                            style={{ overflow: 'visible' }}
                        >
                            {/* Inner decorative arc - MORE VISIBLE */}
                            <path
                                d={`M ${innerStart.x},${innerStart.y} A ${INNER_RADIUS},${INNER_RADIUS} 0 0 1 ${innerEnd.x},${innerEnd.y}`}
                                fill="none"
                                stroke="#888"
                                strokeWidth="1.5"
                                strokeOpacity="0.6"
                            />

                            {/* Outer arc - BOLDER */}
                            <path
                                d={`M ${outerStart.x},${outerStart.y} A ${OUTER_RADIUS},${OUTER_RADIUS} 0 0 1 ${outerEnd.x},${outerEnd.y}`}
                                fill="none"
                                stroke="#444"
                                strokeWidth="1.5"
                                strokeOpacity="0.7"
                            />

                            {/* Pizza names with better spacing */}
                            {PIZZAS.map((pizza, i) => {
                                const step = (endAngle - startAngle) / (PIZZAS.length - 1);
                                const angleDeg = startAngle + i * step;
                                const pos = getPos(angleDeg, OUTER_RADIUS);
                                const isSelected = i === selectedIndex;

                                const textRotation = Math.round((angleDeg - 270) * 10) / 10;
                                const textOffset = 45; // Much more space from dot
                                const textX = pos.x;
                                const textY = pos.y - textOffset;

                                return (
                                    <g
                                        key={pizza.id}
                                        className="cursor-pointer pointer-events-auto"
                                        onClick={() => handleSelect(i)}
                                    >
                                        {/* Dot - larger */}
                                        <circle
                                            cx={pos.x}
                                            cy={pos.y}
                                            r={isSelected ? 7 : 5}
                                            fill={isSelected ? "#ff5722" : "#444"}
                                        />

                                        {/* Selection ring */}
                                        {isSelected && (
                                            <motion.circle
                                                cx={pos.x}
                                                cy={pos.y}
                                                r={16}
                                                stroke="#ff5722"
                                                strokeWidth="2"
                                                fill="none"
                                                initial={{ scale: 0.5, opacity: 0 }}
                                                animate={{ scale: 1, opacity: 1 }}
                                            />
                                        )}

                                        {/* Text label - CLEANER with more letter spacing */}
                                        <text
                                            x={textX}
                                            y={textY}
                                            textAnchor="middle"
                                            fill={isSelected ? "#ff5722" : "#222"}
                                            fontSize="12"
                                            fontWeight="700"
                                            letterSpacing="0.15em"
                                            fontFamily="system-ui, sans-serif"
                                            transform={`rotate(${textRotation}, ${textX}, ${textY})`}
                                            opacity={isSelected ? 1 : 0.6}
                                        >
                                            {pizza.name}
                                        </text>
                                    </g>
                                );
                            })}
                        </svg>
                    )}

                    {/* Pizza Image */}
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[38%] w-[520px] h-[520px] z-10">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentPizza.id}
                                initial={{ opacity: 0, rotate: direction * 20, scale: 0.85 }}
                                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                                exit={{ opacity: 0, rotate: direction * -20, scale: 0.85 }}
                                transition={{ duration: 0.5, ease: "easeOut" }}
                                className="relative w-full h-full"
                            >
                                <Image
                                    src={currentPizza.image}
                                    alt={currentPizza.name}
                                    fill
                                    className="object-cover scale-100 drop-shadow-2xl"
                                    priority
                                    sizes="520px"
                                />
                            </motion.div>
                        </AnimatePresence>

                        {/* ORDER NOW button */}
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setShowLocations(true)}
                            className="absolute top-[26%] left-1/2 -translate-x-1/2 z-50 bg-black/90 text-white px-12 py-3.5 rounded-full font-bold tracking-[0.2em] text-sm shadow-2xl cursor-pointer"
                        >
                            ORDER NOW
                        </motion.button>
                    </div>
                </div>
            </div>

            {/* Locations Modal */}
            <AnimatePresence>
                {showLocations && (
                    <LocationsModal
                        isOpen={showLocations}
                        onClose={() => setShowLocations(false)}
                    />
                )}
            </AnimatePresence>
        </main>
    );
}
