import React from 'react';
import { Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-[#f8f9fc] border-t border-gray-100 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Top Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand & Contact */}
                    <div className="lg:col-span-2">
                        <div className="text-3xl font-extrabold tracking-tight text-[#10014E] mb-6">
                            onyx
                        </div>
                        <p className="text-[#746E7E] mb-6 max-w-sm leading-relaxed">
                            De app voor persoonlijke ontwikkeling in het onderwijs.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 mb-8">
                            <a href="mailto:contact@onyx.app" className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-2.5 rounded-2xl hover:bg-gray-50 transition-colors text-[#10014E] font-medium shadow-sm w-fit">
                                <Mail size={18} className="text-[#4DD78A]" />
                                contact@onyx.app
                            </a>
                            <a href="tel:0202101259" className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-2.5 rounded-2xl hover:bg-gray-50 transition-colors text-[#10014E] font-medium shadow-sm w-fit">
                                <Phone size={18} className="text-[#4DD78A]" />
                                020 21 01 259
                            </a>
                        </div>
                    </div>

                    {/* Links Group 1 */}
                    <div>
                        <h4 className="font-bold text-[#10014E] mb-6">Navigatie</h4>
                        <ul className="space-y-4">
                            <li><a href="/#in-het-kort" className="text-[#746E7E] hover:text-[#4DD78A] transition-colors">In het kort</a></li>
                            <li><a href="/#de-voordelen" className="text-[#746E7E] hover:text-[#4DD78A] transition-colors">De voordelen</a></li>
                            <li><a href="/#onze-missie" className="text-[#746E7E] hover:text-[#4DD78A] transition-colors">Onze missie</a></li>
                            <li><Link to="/voor-bedrijven" className="text-[#746E7E] hover:text-[#4DD78A] transition-colors">Voor bedrijven</Link></li>
                        </ul>
                    </div>

                    {/* Links Group 2 */}
                    <div>
                        <h4 className="font-bold text-[#10014E] mb-6">Juridisch</h4>
                        <ul className="space-y-4">
                            <li><Link to="/privacy-beleid" className="text-[#746E7E] hover:text-[#4DD78A] transition-colors">Privacy beleid</Link></li>
                            <li><a href="#voorwaarden" className="text-[#746E7E] hover:text-[#4DD78A] transition-colors">Algemene voorwaarden</a></li>
                            <li><Link to="/help" className="text-[#746E7E] hover:text-[#4DD78A] transition-colors">Gegevens verwijderen</Link></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="flex flex-col sm:flex-row justify-between items-center border-t border-gray-200 pt-8 gap-4">
                    <div className="text-[#746E7E] text-sm">
                        Copyright © 2024 ONYX (InnoCraft)
                    </div>
                    <div className="flex gap-4 text-sm font-medium">
                        <a href="#" className="text-[#10014E]">Nederlands</a>
                        <span className="text-gray-300">|</span>
                        <a href="#" className="text-[#746E7E] hover:text-[#10014E] transition-colors">English</a>
                    </div>
                </div>

            </div>
        </footer>
    );
}
