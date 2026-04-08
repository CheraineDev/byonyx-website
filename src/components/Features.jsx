import React from 'react';
import { Target, FileText, CheckCircle, Database } from 'lucide-react';

const features = [
    {
        title: 'Ontvang feedback. Reflecteer. Groei.',
        description: 'Maak kennis met de toekomst van onderwijs. ONYX stelt de persoonlijke ontwikkeling van elke student centraal. Door slim gebruik te maken van de verschillende functies van ONYX bereik je nieuwe mogelijkheden.',
        icon: <Database className="w-8 h-8 text-[#4DD78A]" />,
        className: "md:col-span-2 text-center",
        large: true
    },
    {
        title: 'Progressie bijhouden',
        description: 'Op basis van je to-do’s kun je in ONYX zien hoe ver jouw progressie gevorderd is. Zo hou je altijd overzicht over waar je nog aan moet werken.',
        icon: <Target className="w-6 h-6 text-[#FFCB3C]" />
    },
    {
        title: 'Elkaar eenvoudig feedback geven',
        description: 'Zowel studenten als docenten kunnen eenvoudig feedback geven op de voortgang.',
        icon: <CheckCircle className="w-6 h-6 text-[#4DD78A]" />
    },
    {
        title: 'Chatten met je klas',
        description: 'Door middel van een ingebouwde klassen chat kunnen studenten direct met elkaar communiceren.',
        icon: <FileText className="w-6 h-6 text-[#10014E]" />
    },
    {
        title: 'Jouw persoonlijke ontwikkeling',
        description: 'Door middel van een gepersonaliseerde leerlijn kun je als student werken aan jouw eigen leerdoelen.',
        icon: <Target className="w-6 h-6 text-[#FFCB3C]" />
    },
    {
        title: 'Je eigen digitale StudyBuddy',
        description: 'ONYX biedt een eigen digitale StudyBuddy die door middel van AI vragen over de lesstof en het lesprogramma kan beantwoorden.',
        icon: <Database className="w-6 h-6 text-[#4DD78A]" />
    },
    {
        title: 'Laagdrempelig beoordelen',
        description: 'ONYX maakt het beoordelen toegankelijk door middel van eenvoudige rubrics.',
        icon: <CheckCircle className="w-6 h-6 text-[#10014E]" />
    },
    {
        title: 'Alles centraal op één plek',
        description: 'Snel vinden waar je naar op zoek bent? ONYX biedt de ruimte om externe informatiebronnen toe te voegen in één overzicht.',
        icon: <FileText className="w-6 h-6 text-[#FFCB3C]" />
    },
    {
        title: 'Ondersteuning op maat',
        description: 'ONYX is volledig op maat in te richten. Zo kun jij bepalen waar de studenten feedback op ontvangen en op welke vlakken ze hun progressie kunnen bijhouden.',
        icon: <Target className="w-6 h-6 text-[#4DD78A]" />
    }
];

export default function Features() {
    return (
        <section id="de-voordelen" className="py-24 bg-gray-50/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, idx) => (
                        <div
                            key={idx}
                            className={`bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-shadow border border-gray-100 flex flex-col items-center text-center ${feature.className || ''}`}
                        >
                            <div className="w-16 h-16 rounded-2xl bg-[#F1F3F9] flex items-center justify-center mb-6">
                                {feature.icon}
                            </div>
                            <h3 className={`font-bold text-[#10014E] mb-4 ${feature.large ? 'text-3xl' : 'text-xl'}`}>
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
