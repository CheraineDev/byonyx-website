import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Menu } from 'lucide-react';

export default function Navbar() {
    return (
        <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-[88px]">
                    {/* Logo */}
                    <Link to="/" className="flex-shrink-0 flex items-center cursor-pointer">
                        <div className="text-4xl font-extrabold tracking-tighter text-[#10014E]">
                            onyx
                        </div>
                    </Link>

                    {/* Desktop Navigation Links */}
                    <div className="hidden lg:flex items-center space-x-10 font-bold text-[#10014E] text-[15px]">
                        <a href="/#in-het-kort" className="text-[#4DD78A] hover:opacity-80 transition-opacity">In het kort</a>
                        <a href="/#de-voordelen" className="hover:text-[#4DD78A] transition-colors">De voordelen</a>
                        <a href="/#onze-missie" className="hover:text-[#4DD78A] transition-colors">Onze missie</a>
                        <Link to="/voor-bedrijven" className="hover:text-[#4DD78A] transition-colors">Voor bedrijven</Link>
                    </div>

                    {/* Right side buttons */}
                    <div className="flex items-center gap-4">
                        <a
                            href="/#demo-aanvragen"
                            className="hidden sm:flex items-center gap-2 bg-[#FFCB3C] hover:bg-[#f5c233] text-[#10014E] px-7 py-3 rounded-full font-bold transition-transform hover:scale-105"
                        >
                            Demo aanvragen
                            <ArrowRight size={18} strokeWidth={2.5} />
                        </a>

                        {/* Mobile menu button */}
                        <button className="lg:hidden flex items-center gap-2 bg-white border border-gray-200 hover:bg-gray-50 text-[#10014E] p-2.5 rounded-full font-medium transition-colors">
                            <Menu size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
