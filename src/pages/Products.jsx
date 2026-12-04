import { useTranslation } from 'react-i18next';
import { useState } from 'react';

export default function Products() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState('all');

  const products = [
    { icon: '☕', key: 'gobelets', cat: 'restauration' },
    { icon: '🍕', key: 'pizza', cat: 'restauration' },
    { icon: '🍟', key: 'frites', cat: 'restauration' },
    { icon: '🌮', key: 'tacos', cat: 'restauration' },
    { icon: '🧻', key: 'serviettes', cat: 'restauration' },
    { icon: '📦', key: 'film', cat: 'industriel' },
    { icon: '🛍️', key: 'sacs', cat: 'industriel' },
    { icon: '🔘', key: 'lids', cat: 'industriel' },
  ];

  const filtered = filter === 'all' ? products : products.filter(p => p.cat === filter);

  return (
    <div className="py-16 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-12">
          <h1 className="section-title">{t('products.title')}</h1>
          <p className="section-subtitle">{t('products.subtitle')}</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-2 rounded-full font-semibold transition-all ${
              filter === 'all'
                ? 'bg-bueno-blue text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            {t('products.title')}
          </button>
          <button
            onClick={() => setFilter('restauration')}
            className={`px-6 py-2 rounded-full font-semibold transition-all ${
              filter === 'restauration'
                ? 'bg-tampack-green text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            🍽️ {t('products.restauration')}
          </button>
          <button
            onClick={() => setFilter('industriel')}
            className={`px-6 py-2 rounded-full font-semibold transition-all ${
              filter === 'industriel'
                ? 'bg-bueno-blue text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            🏭 {t('products.industriel')}
          </button>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((p, i) => (
            <div key={i} className="card group cursor-pointer">
              <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-7xl group-hover:scale-110 transition-transform duration-500">
                {p.icon}
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                    p.cat === 'restauration'
                      ? 'bg-tampack-green/10 text-tampack-green-dark'
                      : 'bg-bueno-blue/10 text-bueno-blue'
                  }`}>
                    {t(`products.${p.cat}`)}
                  </span>
                </div>
                <h3 className="text-lg font-bold mb-2 text-gray-900">
                  {t(`products.${p.key}`)}
                </h3>
                <p className="text-sm text-gray-600">
                  {t(`products.${p.key}_desc`)}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
