import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function BusinessHero() {
    return (
        <div className="relative pt-12 pb-20 sm:pt-20 sm:pb-24 lg:pb-32 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Left Text Content */}
                    <div className="max-w-2xl">
                        <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-[#4DD78A]/20 border border-[#4DD78A]/30 text-[#10014E] font-medium text-sm">
                            ONYX for Business
                        </div>
                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-[#10014E] leading-[1.1] mb-6 tracking-tight">
                            Coach je team beter met ONYX
                        </h1>
                        <p className="text-xl sm:text-2xl text-[#746E7E] mb-10 max-w-lg leading-relaxed">
                            Geef je medewerkers de inzichten die ze echt verder helpen in hun persoonlijke en professionele groei.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <a
                                href="#demo-aanvragen"
                                className="inline-flex items-center justify-center gap-2 bg-[#4DD78A] hover:bg-[#3ec479] text-white px-8 py-4 rounded-full font-semibold text-lg transition-transform hover:scale-105"
                            >
                                Demo aanvragen
                                <ArrowRight size={20} />
                            </a>
                            <a
                                href="#de-voordelen"
                                className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-transparent hover:border-gray-200 text-[#10014E] hover:bg-gray-50 px-8 py-4 rounded-full font-semibold text-lg transition-all"
                            >
                                Meer over ONYX
                            </a>
                        </div>
                    </div>

                    {/* Right Image Mockup */}
                    <div className="relative lg:h-[600px] flex justify-center lg:justify-end items-center mt-12 lg:mt-0">
                        <div className="relative w-full max-w-xl lg:h-full flex items-center justify-center">
                            <img
                                src="/images/hero-mockup.png"
                                alt="ONYX Business App Interface"
                                className="w-full h-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-700 ease-out"
                            />
                        </div>
                    </div>

                </div>
            </div>

            {/* Background Blobs */}
            <div className="absolute top-0 right-0 -z-10 translate-x-1/3 -translate-y-1/4 opacity-40 pointer-events-none">
                <div className="w-[800px] h-[800px] bg-gradient-to-br from-blue-100/50 to-[rgba(77,215,138,0.1)] rounded-full blur-3xl"></div>
            </div>
            <div className="absolute bottom-0 left-0 -z-10 -translate-x-1/4 translate-y-1/4 opacity-60 pointer-events-none">
                <div className="w-[600px] h-[600px] bg-gradient-to-tr from-[#FFCB3C]/10 to-transparent rounded-full blur-3xl"></div>
            </div>
        </div>
    );
}
