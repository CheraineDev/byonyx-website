import React from 'react';

export default function Help() {
    return (
        <div className="pt-[120px] pb-24 min-h-screen bg-gray-50/50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-[#10014E] mb-4 tracking-tight">
                        Gegevens verwijderen
                    </h1>
                    <p className="text-[#746E7E] mb-12 italic">
                        Hoe u uw account en persoonlijke gegevens kunt laten verwijderen
                    </p>

                    <div className="prose prose-lg prose-h2:text-2xl prose-h2:font-bold prose-h2:text-[#10014E] prose-h2:mt-10 prose-h2:mb-4 prose-p:text-[#746E7E] prose-li:text-[#746E7E] max-w-none">
                        <h2>Uw recht op gegevenswissing</h2>
                        <p>
                            Op grond van de Algemene Verordening Gegevensbescherming (AVG) heeft u het recht om uw persoonlijke gegevens te laten verwijderen. Wij respecteren dit recht en maken het zo eenvoudig mogelijk om uw gegevens te laten wissen.
                        </p>

                        <h2>Welke gegevens worden verwijderd?</h2>
                        <p>Wanneer u een verwijderingsverzoek indient, worden de volgende gegevens permanent verwijderd:</p>
                        <ul className="list-disc pl-6 mb-4 space-y-1">
                            <li>Uw accountgegevens (naam, e-mailadres, telefoonnummer)</li>
                            <li>Uw profielfoto</li>
                            <li>Uw leerprogressie en leertraject</li>
                            <li>Uw chatgeschiedenis</li>
                            <li>Koppelingen met uw school, klas en coach</li>
                        </ul>

                        <h2>Hoe kunt u een verzoek indienen?</h2>
                        <p>U kunt uw gegevens laten verwijderen door een e-mail te sturen naar:</p>
                        <p>
                            <a href="mailto:contact@byonyx.app" className="text-[#4DD78A] hover:underline font-semibold">
                                contact@byonyx.app
                            </a>
                        </p>
                        <p>Vermeld in uw e-mail:</p>
                        <ul className="list-disc pl-6 mb-4 space-y-1">
                            <li>Uw volledige naam</li>
                            <li>Het e-mailadres waarmee u bent geregistreerd</li>
                            <li>Het verzoek om uw gegevens te verwijderen</li>
                        </ul>

                        <h2>Verwerkingstijd</h2>
                        <p>
                            Wij verwerken uw verzoek binnen 30 dagen na ontvangst. U ontvangt een bevestiging per e-mail zodra uw gegevens zijn verwijderd.
                        </p>

                        <h2>Belangrijk om te weten</h2>
                        <ul className="list-disc pl-6 mb-4 space-y-2">
                            <li>Het verwijderen van uw gegevens is <strong>permanent en onomkeerbaar</strong>. Na verwijdering kunnen uw gegevens niet worden hersteld.</li>
                            <li>Na verwijdering kunt u de app niet meer gebruiken met uw huidige account. U kunt zich wel opnieuw registreren.</li>
                            <li>Geanonimiseerde gegevens die niet tot u herleidbaar zijn, worden niet verwijderd.</li>
                        </ul>

                        <h2>Contact</h2>
                        <p>
                            Heeft u vragen over het verwijderen van uw gegevens? Neem contact met ons op via{' '}
                            <a href="mailto:contact@byonyx.app" className="text-[#4DD78A] hover:underline">
                                contact@byonyx.app
                            </a>.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
