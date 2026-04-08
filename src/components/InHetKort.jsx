import React from 'react';

export default function InHetKort() {
    return (
        <section className="relative py-20 overflow-hidden bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">

                <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#10014E] mb-6 leading-[1.15] tracking-tight">
                    Ontvang feedback.<br />Reflecteer. Groei.
                </h2>

                <p className="text-lg sm:text-xl text-[#746E7E] leading-relaxed max-w-2xl mx-auto">
                    Maak kennis met de toekomst van onderwijs. ONYX stelt de persoonlijke
                    ontwikkeling van elke student centraal. Door slim gebruik te maken van de
                    verschillende functies van ONYX bereik je nieuwe mogelijkheden.
                </p>

            </div>

            {/* Decorative Pink Blob */}
            <div className="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-[120%] -z-10">
                <div className="w-64 h-64 sm:w-80 sm:h-80 bg-[#FFF0F7] rounded-full blur-2xl opacity-80"></div>
            </div>
        </section>
    );
}
