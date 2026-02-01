"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Pizza } from "./data";
import { useEffect, useState } from "react";

interface ArcSelectorProps {
    selectedIndex: number;
    onSelect: (index: number) => void;
    pizzas: Pizza[];
}

export default function ArcSelector({ selectedIndex, onSelect, pizzas }: ArcSelectorProps) {
    const [mounted, setMounted] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        setMounted(true);
        const checkMobile = () => setIsMobile(window.innerWidth < 1024);
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    if (!mounted) return null;

    // Mobile: Simple arrow buttons
    if (isMobile) {
        return (
            <div className="flex items-center justify-between w-full px-4 absolute top-1/2 transform -translate-y-1/2 z-30 pointer-events-none">
                <button
                    onClick={() => onSelect(selectedIndex === 0 ? pizzas.length - 1 : selectedIndex - 1)}
                    className="pointer-events-auto bg-white/80 backdrop-blur-md p-3 rounded-full hover:bg-primary hover:text-white transition-colors border border-primary/20"
                >
                    <ChevronLeft className="w-8 h-8" />
                </button>
                <button
                    onClick={() => onSelect(selectedIndex === pizzas.length - 1 ? 0 : selectedIndex + 1)}
                    className="pointer-events-auto bg-white/80 backdrop-blur-md p-3 rounded-full hover:bg-primary hover:text-white transition-colors border border-primary/20"
                >
                    <ChevronRight className="w-8 h-8" />
                </button>
            </div>
        );
    }

    // Desktop: Arc that wraps around the pizza from bottom-left to bottom-right
    // The arc is positioned ABOVE the pizza, curving around it like a rainbow
    const SVG_WIDTH = 900;
    const SVG_HEIGHT = 500;
    const RADIUS = 380;
    const CENTER_X = SVG_WIDTH / 2;
    const CENTER_Y = SVG_HEIGHT + 50; // Center below the SVG

    // Arc from ~200 degrees to ~340 degrees (semi-circle from left to right, curving up)
    const startAngle = 195;
    const endAngle = 345;

    const getPos = (angleDeg: number, r: number) => {
        const angleRad = (angleDeg * Math.PI) / 180;
        return {
            x: Math.round((CENTER_X + r * Math.cos(angleRad)) * 10) / 10,
            y: Math.round((CENTER_Y + r * Math.sin(angleRad)) * 10) / 10
        };
    };

    const arcStart = getPos(startAngle, RADIUS);
    const arcEnd = getPos(endAngle, RADIUS);

    return (
        <div className="absolute bottom-[25%] left-1/2 -translate-x-1/2 w-[900px] h-[500px] pointer-events-none z-30">
            <svg
                className="w-full h-full"
                viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
                style={{ overflow: 'visible' }}
            >
                {/* Main arc line */}
                <path
                    d={`M ${arcStart.x},${arcStart.y} A ${RADIUS},${RADIUS} 0 0 1 ${arcEnd.x},${arcEnd.y}`}
                    fill="none"
                    stroke="#444"
                    strokeWidth="1"
                    strokeOpacity="0.4"
                />

                {pizzas.map((pizza, i) => {
                    const step = (endAngle - startAngle) / (pizzas.length - 1);
                    const angleDeg = startAngle + i * step;
                    const pos = getPos(angleDeg, RADIUS);
                    const isSelected = i === selectedIndex;

                    // Text rotation to follow the curve
                    const textRotation = Math.round((angleDeg - 270) * 10) / 10;
                    const textY = Math.round((pos.y - 30) * 10) / 10;

                    return (
                        <g
                            key={pizza.id}
                            className="cursor-pointer pointer-events-auto"
                            onClick={() => onSelect(i)}
                        >
                            {/* Dot */}
                            <circle
                                cx={pos.x}
                                cy={pos.y}
                                r={isSelected ? 6 : 3}
                                fill={isSelected ? "#ff5722" : "#666"}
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

                            {/* Text label */}
                            <text
                                x={pos.x}
                                y={textY}
                                textAnchor="middle"
                                fill={isSelected ? "#ff5722" : "#333"}
                                fontSize="11"
                                fontWeight="bold"
                                letterSpacing="0.12em"
                                transform={`rotate(${textRotation}, ${pos.x}, ${textY})`}
                                opacity={isSelected ? 1 : 0.5}
                            >
                                {pizza.name}
                            </text>
                        </g>
                    );
                })}
            </svg>
        </div>
    );
}
