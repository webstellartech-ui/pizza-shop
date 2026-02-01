"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Image from "next/image";
import { INGREDIENTS, Pizza } from "./data";

interface FloatingIngredientsProps {
    pizza: Pizza;
    direction: number;
}

// Base positions as percentages from center
const POSITIONS = [
    { left: 20, top: 20 },   // Top Left
    { left: 80, top: 70 },   // Bottom Right
    { left: 75, top: 25 },   // Top Right
    { left: 25, top: 80 },   // Bottom Left
    { left: 10, top: 50 },   // Far Left
    { left: 90, top: 50 },   // Far Right
];

export default function FloatingIngredients({ pizza, direction }: FloatingIngredientsProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const ingredients = pizza.ingredients.map(id => INGREDIENTS[id]).filter(Boolean);

    useEffect(() => {
        if (!containerRef.current) return;

        // Select all ingredients for THIS pizza (since key changes, they are new DOM elements)
        const items = containerRef.current.children;

        // Animate Enter
        gsap.fromTo(items,
            {
                x: direction * 100, // Fly in from opposite side of movement?
                // If moving RIGHT (next), current goes left, new comes from right.
                // So x: 100
                opacity: 0,
                scale: 0.5,
                rotation: direction * 90
            },
            {
                x: 0,
                opacity: 1,
                scale: 1,
                rotation: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power3.out"
            }
        );

        // Continuous floating animation
        const floatCtx = gsap.context(() => {
            gsap.to(items, {
                y: "random(-10, 10)",
                rotation: "random(-5, 5)",
                duration: "random(2, 4)",
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: 0.8 // Wait for enter to finish
            });
        }, containerRef);

        return () => floatCtx.revert();
    }, [pizza, direction]);

    return (
        <div ref={containerRef} className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
            {ingredients.map((ing, i) => {
                const pos = POSITIONS[i % POSITIONS.length];
                return (
                    <div
                        key={`${pizza.id}-${ing.id}-${i}`}
                        className="absolute w-16 h-16 md:w-24 md:h-24 flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2"
                        style={{
                            left: `${pos.left}%`,
                            top: `${pos.top}%`,
                        }}
                    >
                        <div className="relative w-full h-full drop-shadow-2xl">
                            <Image
                                src={ing.image}
                                alt=""
                                fill
                                className="object-contain"
                                sizes="(max-width: 768px) 64px, 96px"
                            />
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
