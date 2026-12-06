import { useTranslation } from 'react-i18next';
import { MessageCircle, MapPin, Mail, Clock } from 'lucide-react';

export default function Contact() {
  const { t } = useTranslation();

  // Changer ce numéro par le vrai WhatsApp Business
  const whatsappNumber = '212661109651'; // Format international sans +
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  const infos = [
    { icon: MapPin, label: t('contact.location'), value: t('contact.location_value'), color: 'tampack-green' },
    { icon: Mail, label: t('contact.email'), value: 'tampacksarl@gmail.com', color: 'bueno-blue' },
    { icon: Clock, label: t('contact.hours'), value: t('contact.hours_value'), color: 'tampack-green' },
  ];

  return (
    <div className="py-16 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="section-title">{t('contact.title')}</h1>
          <p className="section-subtitle">{t('contact.subtitle')}</p>
        </div>

        {/* WhatsApp CTA Card */}
        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-3xl p-8 md:p-12 mb-8 shadow-2xl">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0">
              <div className="w-24 h-24 md:w-32 md:h-32 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                <MessageCircle className="w-12 h-12 md:w-16 md:h-16" />
              </div>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl md:text-3xl font-display font-bold mb-3">
                {t('contact.whatsapp')}
              </h2>
              <p className="text-green-50 mb-6">
                {t('contact.subtitle')}
              </p>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-green-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                {t('contact.whatsapp_cta')}
              </a>
            </div>
          </div>
        </div>

        {/* Infos grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {infos.map((info, i) => (
            <div key={i} className="card p-6 text-center">
              <div className={`inline-flex p-4 bg-${info.color}/10 rounded-2xl mb-4`}>
                <info.icon className={`w-8 h-8 text-${info.color}`} />
              </div>
              <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">
                {info.label}
              </h3>
              <p className="text-gray-900 font-medium">{info.value}</p>
            </div>
          ))}
        </div>

        {/* Map placeholder */}
        <div className="mt-8 bg-gradient-to-br from-bueno-blue to-indigo-700 text-white rounded-3xl p-8 md:p-12 text-center">
          <MapPin className="w-16 h-16 mx-auto mb-4" />
          <h3 className="text-xl md:text-2xl font-bold mb-2">
            {t('contact.location_value')}
          </h3>
          <p className="text-blue-100">
            🇲🇦 TAMPACK SARL AU
          </p>
        </div>

      </div>
    </div>
  );
}
