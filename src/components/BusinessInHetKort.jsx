import React from 'react';

export default function BusinessInHetKort() {
    return (
        <section id="in-het-kort" className="relative py-20 overflow-hidden bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">

                <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#10014E] mb-6 leading-[1.15] tracking-tight">
                    De app voor persoonlijke groei op de werkvloer
                </h2>

                <p className="text-lg sm:text-xl text-[#746E7E] leading-relaxed max-w-3xl mx-auto">
                    Maak kennis met de toekomst van werk. Bij ONYX staat de persoonlijke ontwikkeling van elke medewerker centraal. Door slim gebruik te maken van de diverse functies van ONYX realiseer je niet alleen de gezamenlijke bedrijfsdoelen, maar ook de individuele leerdoelen van je medewerkers. Werk aan een sterk team, verlaag het verloop en bouw aan een succesvol bedrijf vol gemotiveerde topspelers.
                </p>

            </div>

            {/* Decorative Blob */}
            <div className="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-[120%] -z-10">
                <div className="w-64 h-64 sm:w-80 sm:h-80 bg-[#FFF0F7] rounded-full blur-2xl opacity-80"></div>
            </div>
        </section>
    );
}
