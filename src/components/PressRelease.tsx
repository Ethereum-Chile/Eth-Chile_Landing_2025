import { useState } from 'react';

const PressRelease = () => {
  const [language, setLanguage] = useState<'es' | 'en'>('es');

  const content = {
    es: {
      title: 'Comunicado Importante',
      greeting: 'Estimada comunidad,',
      paragraphs: [
        'Con profundo pesar, debemos informarles que ETHChile 2025 no podrá realizarse en las fechas previstas.',
        'Esta difícil decisión se debe a que no hemos logrado reunir los recursos necesarios para garantizar un evento que cumpla con los estándares de calidad y la experiencia que nuestra comunidad merece. Creemos firmemente que es mejor posponer el evento antes que ofrecer una experiencia que no esté a la altura de sus expectativas.',
        'Como organización que viene impulsando el ecosistema blockchain en Chile desde hace varios años, nuestra misión siempre ha sido posicionar a nuestro país como un actor relevante en la escena cripto regional. Este compromiso permanece intacto, y es precisamente por ello que preferimos asegurar las condiciones óptimas para un evento que verdaderamente refleje el potencial y la madurez de nuestra comunidad.',
        'Para quienes ya adquirieron sus entradas: Procederemos con el reembolso completo del importe. En los próximos días recibirán información detallada sobre el proceso de devolución.',
        'Queremos agradecer sinceramente su comprensión y apoyo continuo. Este no es un adiós, sino un "hasta pronto". Ya estamos trabajando activamente en la planificación de ETHChile 2026, con la determinación de crear un evento aún más sólido y memorable que consolide la posición de Chile en el ecosistema cripto latinoamericano.',
        'Mantendremos a la comunidad informada sobre nuestros próximos pasos y futuros eventos.',
      ],
      closing: 'Atentamente,',
      signature: 'El equipo organizador de ETHChile',
      langButton: 'English',
    },
    en: {
      title: 'Important Announcement',
      greeting: 'Dear community,',
      paragraphs: [
        'It is with deep regret that we must inform you that ETHChile 2025 will not be able to take place on the scheduled dates.',
        'This difficult decision is due to the fact that we have not been able to gather the necessary resources to guarantee an event that meets the quality standards and experience our community deserves. We firmly believe it is better to postpone the event rather than offer an experience that does not live up to your expectations.',
        'As an organization that has been driving the blockchain ecosystem in Chile for several years, our mission has always been to position our country as a relevant player in the regional crypto scene. This commitment remains intact, and it is precisely for this reason that we prefer to ensure optimal conditions for an event that truly reflects the potential and maturity of our community.',
        'For those who have already purchased tickets: We will proceed with a full refund of the amount. In the coming days, you will receive detailed information about the refund process.',
        'We sincerely thank you for your understanding and continued support. This is not a goodbye, but rather a "see you soon". We are already actively working on planning ETHChile 2026, with the determination to create an even stronger and more memorable event that consolidates Chile\'s position in the Latin American crypto ecosystem.',
        'We will keep the community informed about our next steps and future events.',
      ],
      closing: 'Sincerely,',
      signature: 'The ETHChile organizing team',
      langButton: 'Español',
    },
  };

  const currentContent = content[language];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        {/* Language Toggle */}
        <div className="flex justify-end mb-8">
          <button
            onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
            className="px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors duration-200 font-semibold"
          >
            {currentContent.langButton}
          </button>
        </div>

        {/* Logo */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
            ETHChile2025
          </h1>
        </div>

        {/* Press Release */}
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-2xl border border-gray-700">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            {currentContent.title}
          </h2>

          <div className="space-y-6 text-lg leading-relaxed text-gray-200">
            <p className="font-semibold">{currentContent.greeting}</p>

            {currentContent.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <div className="mt-8 pt-8 border-t border-gray-600">
              <p className="font-semibold">{currentContent.closing}</p>
              <p className="mt-2 text-purple-400 font-semibold">
                {currentContent.signature}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-400 text-sm">
          <p>© 2025 Ethereum Chile. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default PressRelease;
