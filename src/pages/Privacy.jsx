import React from 'react';

export default function Privacy() {
    return (
        <div className="pt-[120px] pb-24 min-h-screen bg-gray-50/50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-[#10014E] mb-4 tracking-tight">
                        Privacy beleid
                    </h1>
                    <p className="text-[#746E7E] mb-12 italic">
                        Laatst gewijzigd: 1 februari 2024
                    </p>

                    <div className="prose prose-lg prose-h2:text-2xl prose-h2:font-bold prose-h2:text-[#10014E] prose-h2:mt-10 prose-h2:mb-4 prose-p:text-[#746E7E] prose-li:text-[#746E7E] max-w-none">
                        <p>
                            Bij ONYX hechten veel waarde aan uw privacy en de bescherming van uw persoonlijke gegevens. In deze privacyverklaring leggen we uit welke gegevens we verzamelen, hoe we deze gebruiken en welke rechten u heeft met betrekking tot uw gegevens.
                        </p>

                        <h2>1. Gegevensverzameling</h2>
                        <p>Wij verzamelen de volgende persoonlijke en organisatorische gegevens van gebruikers:</p>

                        <strong>Persoonlijke gegevens:</strong>
                        <ul className="list-disc pl-6 mb-4 space-y-1">
                            <li>Naam</li>
                            <li>E-mailadres</li>
                            <li>Telefoonnummer (optioneel)</li>
                            <li>Profielfoto (optioneel)</li>
                            <li>Leerprogressie</li>
                            <li>Chats</li>
                        </ul>

                        <strong>Organisatiegegevens (schoolgegevens):</strong>
                        <ul className="list-disc pl-6 mb-4 space-y-1">
                            <li>Naam van de school</li>
                            <li>Contactgegevens van de school</li>
                            <li>Klasnaam</li>
                            <li>Coach (begeleider)</li>
                        </ul>
                        <p>Daarnaast verzamelen we geanonimiseerde gegevens voor de optimalisatie van de applicatie.</p>

                        <h2>2. Manier van gegevensverzameling</h2>
                        <ul className="list-disc pl-6 mb-4 space-y-2">
                            <li><strong>Directe verstrekking:</strong> Via het invullen van formulieren binnen de app.</li>
                            <li><strong>Automatische verzameling:</strong> Geanonimiseerde gegevens worden automatisch verzameld tijdens het gebruik van de app.</li>
                        </ul>

                        <h2>3. Doeleinden van gegevensgebruik</h2>
                        <p>Uw gegevens worden gebruikt voor:</p>
                        <ul className="list-disc pl-6 mb-4 space-y-2">
                            <li>Het mogelijk maken van essentiële functionaliteiten zoals inloggen, bijhouden van leerprogressie en het inzien van uw leertraject.</li>
                            <li>Het koppelen van gebruikers aan hun school, klas en coach voor een gepersonaliseerde leerervaring.</li>
                            <li>Het vinden van klasgenoten en communiceren met andere gebruikers.</li>
                            <li>Het verbeteren van de gebruiksvriendelijkheid en functionaliteit van de applicatie.</li>
                        </ul>

                        <h2>4. Delen van gegevens met derden</h2>
                        <p>Wij delen uw persoonlijke en organisatorische gegevens niet met derden.</p>

                        <h2>5. Opslag en beveiliging van gegevens</h2>
                        <ul className="list-disc pl-6 mb-4 space-y-2">
                            <li><strong>Opslag:</strong> Gegevens worden opgeslagen in een beveiligde database op beveiligde servers.</li>
                            <li><strong>Beveiliging:</strong> Alle gegevens en inlogsystemen zijn versleuteld en beveiligd met multi-factor authenticatie. Wij nemen passende technische en organisatorische maatregelen om uw gegevens te beschermen tegen verlies of onrechtmatige verwerking.</li>
                        </ul>

                        <h2>6. Rechten van de gebruikers</h2>
                        <p>U heeft onder de Europese Algemene Verordening Gegevensbescherming (AVG) de volgende rechten:</p>
                        <ul className="list-disc pl-6 mb-4 space-y-2">
                            <li><strong>Recht op inzage:</strong> U kunt verzoeken om inzage in uw persoonlijke en organisatorische gegevens.</li>
                            <li><strong>Recht op rectificatie:</strong> U kunt onjuiste of onvolledige gegevens laten corrigeren.</li>
                            <li><strong>Recht op gegevenswissing:</strong> U kunt verzoeken om uw gegevens te laten verwijderen.</li>
                            <li><strong>Recht op beperking van de verwerking:</strong> U kunt de verwerking van uw gegevens laten beperken.</li>
                            <li><strong>Recht op overdraagbaarheid:</strong> U kunt uw gegevens opvragen en overdragen aan een andere verwerkingsverantwoordelijke.</li>
                            <li><strong>Recht van bezwaar:</strong> U kunt bezwaar maken tegen de verwerking van uw gegevens.</li>
                        </ul>
                        <p>
                            Om uw rechten uit te oefenen, kunt u contact met ons opnemen via <a href="mailto:support@byonyx.app" className="text-[#4DD78A] hover:underline">support@byonyx.app</a>.
                        </p>

                        <h2>7. Cookies en trackingtechnologieën</h2>
                        <p>Onze app maakt geen gebruik van cookies of vergelijkbare trackingtechnologieën.</p>

                        <h2>8. Minderjarigen</h2>
                        <p>De app is niet gericht op kinderen onder een bepaalde leeftijd. Wij verzamelen niet bewust gegevens van minderjarigen.</p>

                        <h2>9. Wettelijke naleving</h2>
                        <p>Wij voldoen aan de toepasselijke Europese privacywetgeving, waaronder de AVG.</p>

                        <h2>10. Wijzigingen in de privacyverklaring</h2>
                        <p>Eventuele wijzigingen in deze privacyverklaring zullen per e-mail aan u worden gecommuniceerd. Wij raden u aan om regelmatig de privacyverklaring te raadplegen voor de meest recente informatie.</p>

                        <h2>11. Contactinformatie</h2>
                        <p>Voor vragen of verzoeken met betrekking tot uw privacy kunt u contact met ons opnemen:</p>
                        <p><strong>E-mail:</strong> <a href="mailto:support@byonyx.app" className="text-[#4DD78A] hover:underline">support@byonyx.app</a></p>
                    </div>
                </div>
            </div>
        </div>
    );
}
