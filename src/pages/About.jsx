import { useTranslation } from 'react-i18next';
import { Target, Heart, Building2, Users } from 'lucide-react';

export default function About() {
  const { t } = useTranslation();

  const values = [
    { icon: Target, text: t('about.value1') },
    { icon: Heart, text: t('about.value2') },
    { icon: Users, text: t('about.value3') },
    { icon: Building2, text: t('about.value4') },
  ];

  return (
    <div className="py-16 bg-white min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="section-title">{t('about.title')}</h1>
          <p className="section-subtitle">{t('about.subtitle')}</p>
        </div>

        {/* Story */}
        <div className="bg-gradient-to-br from-bueno-blue/5 to-tampack-green/5 rounded-3xl p-8 md:p-12 mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-bueno-blue rounded-xl">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-gray-900">
              {t('about.story_title')}
            </h2>
          </div>
          <p className="text-lg text-gray-700 leading-relaxed">
            {t('about.story')}
          </p>
        </div>

        {/* Mission */}
        <div className="bg-gradient-to-r from-tampack-green to-tampack-green-dark text-white rounded-3xl p-8 md:p-12 mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Target className="w-10 h-10" />
            <h2 className="text-2xl md:text-3xl font-display font-bold">
              {t('about.mission_title')}
            </h2>
          </div>
          <p className="text-lg leading-relaxed">
            {t('about.mission')}
          </p>
        </div>

        {/* Values */}
        <div>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-gray-900 mb-8 text-center">
            {t('about.values_title')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <div key={i} className="flex items-start gap-4 p-6 bg-gray-50 rounded-2xl hover:bg-gradient-to-br hover:from-bueno-blue/5 hover:to-tampack-green/5 transition-all">
                <div className="p-3 bg-tampack-green rounded-xl flex-shrink-0">
                  <v.icon className="w-6 h-6 text-white" />
                </div>
                <p className="text-gray-700 font-medium pt-2">{v.text}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
