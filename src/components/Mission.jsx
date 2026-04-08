import React from 'react';

export default function Mission() {
    return (
        <section id="onze-missie" className="py-24 bg-white relative overflow-hidden">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">

                <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-[#FFCB3C]/20 border border-[#FFCB3C]/30 text-[#10014E] font-medium text-sm">
                    Onze missie
                </div>

                <h2 className="text-4xl sm:text-5xl font-extrabold text-[#10014E] mb-8 leading-tight">
                    Op weg naar de toekomst van het onderwijs
                </h2>

                <p className="text-xl sm:text-2xl text-[#746E7E] leading-relaxed mb-12">
                    Het is onze missie om met ONYX studenten weer grip en overzicht te geven. Samen werken we aan de toekomst van onderwijs.
                </p>

                <a
                    href="#demo-aanvragen"
                    className="inline-flex items-center justify-center bg-[#10014E] hover:bg-[#1a0280] text-white px-8 py-4 rounded-full font-semibold text-lg transition-transform hover:scale-105"
                >
                    Benieuwd wat ONYX voor jou kan betekenen?
                </a>

            </div>

            {/* Background decoration */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 opacity-30">
                <div className="w-[400px] h-[400px] bg-gradient-to-br from-[#4DD78A]/40 to-transparent rounded-full blur-3xl"></div>
            </div>
        </section>
    );
}
