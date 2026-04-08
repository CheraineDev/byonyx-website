import React from 'react';
import { Target, FileText, CheckCircle, Database } from 'lucide-react';

const features = [
    {
        title: 'Doelen stellen en bijhouden',
        description: 'Op basis van je doelstellingen kun je in ONYX zien hoe ver je gevorderd bent. Zo hou je altijd overzicht over waar je nog aan kunt werken.',
        icon: <Target className="w-6 h-6 text-[#FFCB3C]" />
    },
    {
        title: '360 graden feedback',
        description: 'Zowel medewerkers als leidinggevenden kunnen op een eenvoudige manier feedback aan elkaar geven via een handige 360 graden feedbackfunctie.',
        icon: <CheckCircle className="w-6 h-6 text-[#4DD78A]" />
    },
    {
        title: 'Chatten met je team',
        description: 'Door middel van een ingebouwde teamchat kunnen medewerkers direct met elkaar communiceren.',
        icon: <FileText className="w-6 h-6 text-[#10014E]" />
    },
    {
        title: 'Jouw persoonlijke ontwikkeling',
        description: 'Door middel van een gepersonaliseerd groeipad kun je als medewerker werken aan jouw eigen ontwikkeldoelen.',
        icon: <Target className="w-6 h-6 text-[#FFCB3C]" />
    },
    {
        title: 'Alles centraal op één plek',
        description: 'Snel vinden waar je naar op zoek bent? ONYX biedt de ruimte om externe bedrijfsinformatie te bundelen in één overzicht van handige linkjes.',
        icon: <Database className="w-6 h-6 text-[#4DD78A]" />
    },
    {
        title: 'Ondersteuning op maat',
        description: 'ONYX is volledig op maat in te richten. Zo kun jij bepalen waar medewerkers feedback op ontvangen en op welke vlakken ze hun ontwikkelprogressie kunnen bijhouden.',
        icon: <CheckCircle className="w-6 h-6 text-[#10014E]" />
    }
];

export default function BusinessFeatures() {
    return (
        <section id="de-voordelen" className="py-24 bg-gray-50/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center md:max-w-2xl mx-auto mb-16">
                    <h2 className="text-4xl font-extrabold text-[#10014E] mb-4">
                        Waarom ONYX voor Business?
                    </h2>
                    <p className="text-[#746E7E] text-lg">
                        Ontdek hoe onze functies jouw team helpen groeien.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, idx) => (
                        <div
                            key={idx}
                            className={`bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-shadow border border-gray-100 flex flex-col items-center text-center`}
                        >
                            <div className="w-16 h-16 rounded-2xl bg-[#F1F3F9] flex items-center justify-center mb-6">
                                {feature.icon}
                            </div>
                            <h3 className="font-bold text-[#10014E] mb-4 text-xl">
                                {feature.title}
                            </h3>
                            <p className="text-[#746E7E] leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
