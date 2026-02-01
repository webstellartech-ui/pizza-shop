import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 md:px-12 flex items-center justify-between">
            {/* Logo - Oval Badge Style */}
            <Link href="/" className="relative z-10">
                <div className="w-24 h-28 md:w-28 md:h-32 bg-[#1a1a1a] rounded-[50%] flex flex-col items-center justify-center text-white border-4 border-[#1a1a1a] shadow-lg relative overflow-hidden">
                    {/* Decorative inner border */}
                    <div className="absolute inset-1 rounded-[50%] border border-gray-600 pointer-events-none" />

                    {/* Top text */}
                    <span className="text-[8px] md:text-[9px] font-medium tracking-[0.2em] text-gray-300 mt-2">
                        ORIGINAL
                    </span>

                    {/* Main CRUST text */}
                    <span className="text-2xl md:text-3xl font-black tracking-tight leading-none mt-1">
                        CRUST
                    </span>

                    {/* Decorative lines around PIZZA */}
                    <div className="flex items-center gap-1 mt-0.5">
                        <span className="text-[6px] text-gray-400">═══</span>
                        <span className="text-[10px] md:text-xs font-bold tracking-widest text-white">
                            PIZZA
                        </span>
                        <span className="text-[6px] text-gray-400">═══</span>
                    </div>

                    {/* CO badge */}
                    <div className="flex items-center gap-1 mt-0.5">
                        <span className="text-primary text-[10px] font-bold border border-primary rounded-sm px-1">
                            CO
                        </span>
                    </div>

                    {/* Bottom text */}
                    <div className="flex flex-col items-center mt-0.5">
                        <span className="text-[6px] text-gray-400 tracking-widest">EST. 2011</span>
                        <span className="text-[7px] text-gray-300 tracking-wider">PIZZA & MORE</span>
                    </div>
                </div>
            </Link>

            {/* Menu Links - Hidden on mobile */}
            <div className="hidden lg:flex items-center gap-8 font-bold text-sm tracking-widest text-secondary/80">
                {["OUR MENU", "CATERING", "PRESS", "CAREERS", "REWARDS", "FRANCHISE"].map((item) => (
                    <Link
                        key={item}
                        href="#"
                        className="hover:text-primary transition-colors hover:scale-105 transform duration-200"
                    >
                        {item}
                    </Link>
                ))}
            </div>

            {/* CTA Button */}
            <button className="bg-primary hover:bg-orange-600 text-white px-6 py-3 rounded-full font-bold text-sm tracking-wide transition-all shadow-lg hover:shadow-orange-500/25 flex items-center gap-2 group">
                <span>ORDER ONLINE</span>
                <div className="bg-white/20 p-1.5 rounded-full group-hover:bg-white/30 transition-colors">
                    {/* Scooter Icon */}
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="18.5" cy="17.5" r="3.5" />
                        <circle cx="5.5" cy="17.5" r="3.5" />
                        <circle cx="15" cy="5" r="1" />
                        <path d="M12 17.5V14l-3-3 4-3 2 3h2" />
                    </svg>
                </div>
            </button>
        </nav>
    );
}
