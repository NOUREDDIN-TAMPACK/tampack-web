import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Award, Truck, Tag, Headphones, ArrowRight, Coffee, Package, Shield, Leaf } from 'lucide-react';

export default function Home() {
  const { t } = useTranslation();

  const features = [
    { icon: Award, title: t('home.feature1_title'), desc: t('home.feature1_desc') },
    { icon: Truck, title: t('home.feature2_title'), desc: t('home.feature2_desc') },
    { icon: Tag, title: t('home.feature3_title'), desc: t('home.feature3_desc') },
    { icon: Headphones, title: t('home.feature4_title'), desc: t('home.feature4_desc') },
  ];

  const products = [
    { icon: '☕', name: t('products.gobelets'), cat: 'restauration' },
    { icon: '🍕', name: t('products.pizza'), cat: 'restauration' },
    { icon: '🍟', name: t('products.frites'), cat: 'restauration' },
    { icon: '📦', name: t('products.film'), cat: 'industriel' },
    { icon: '🛍️', name: t('products.sacs'), cat: 'industriel' },
    { icon: '🧻', name: t('products.serviettes'), cat: 'restauration' },
  ];

  return (
    <div>
      {/* HERO */}
      <section className="relative bg-gradient-to-br from-bueno-blue via-bueno-blue-light to-indigo-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-tampack-green rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center">
            <div className="inline-block px-4 py-1 bg-white/10 backdrop-blur-sm rounded-full mb-6 text-sm font-semibold border border-white/20">
              🇲🇦 Made in Morocco
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-extrabold mb-6 leading-tight">
              {t('home.hero_title')}
            </h1>
            <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto mb-10">
              {t('home.hero_subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products" className="btn-secondary flex items-center justify-center gap-2 group">
                {t('home.cta_products')}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/contact" className="bg-white/10 backdrop-blur-sm border-2 border-white hover:bg-white hover:text-bueno-blue text-white font-semibold py-3 px-6 rounded-lg transition-all">
                {t('home.cta_contact')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">{t('home.features_title')}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <div key={i} className="card p-6 text-center group">
                <div className="inline-flex p-4 bg-gradient-to-br from-bueno-blue to-bueno-blue-light rounded-2xl mb-4 group-hover:scale-110 transition-transform">
                  <f.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-gray-900">{f.title}</h3>
                <p className="text-sm text-gray-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS PREVIEW */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">{t('home.products_title')}</h2>
            <p className="section-subtitle">{t('home.products_subtitle')}</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {products.map((p, i) => (
              <div key={i} className="card p-6 text-center hover:border-tampack-green border-2 border-transparent">
                <div className="text-5xl mb-3">{p.icon}</div>
                <h3 className="font-semibold text-gray-900">{p.name}</h3>
                <span className={`inline-block mt-2 text-xs px-2 py-1 rounded-full ${
                  p.cat === 'restauration'
                    ? 'bg-tampack-green/10 text-tampack-green-dark'
                    : 'bg-bueno-blue/10 text-bueno-blue'
                }`}>
                  {t(`products.${p.cat}`)}
                </span>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/products" className="btn-primary inline-flex items-center gap-2">
              {t('home.cta_products')} <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-tampack-green to-tampack-green-dark text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Leaf className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('home.cta_contact')}
          </h2>
          <p className="text-lg mb-8 text-green-50">
            {t('contact.subtitle')}
          </p>
          <Link to="/contact" className="inline-block bg-white text-tampack-green-dark font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors">
            {t('contact.whatsapp_cta')}
          </Link>
        </div>
      </section>
    </div>
  );
}
