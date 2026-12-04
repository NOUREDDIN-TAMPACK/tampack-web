import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X, Globe } from 'lucide-react';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const changeLang = (lang) => {
    i18n.changeLanguage(lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    setLangOpen(false);
  };

  const navClass = ({ isActive }) =>
    `font-semibold transition-colors ${
      isActive
        ? 'text-bueno-blue border-b-2 border-tampack-green'
        : 'text-gray-700 hover:text-bueno-blue'
    }`;

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">

          {/* Logos */}
          <NavLink to="/" className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <img
                src="/logo-tampack.png"
                alt="TAMPACK"
                className="h-10 w-auto"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
              <span className="text-2xl font-display font-bold text-gray-900 hidden sm:inline">
                TAMPACK
              </span>
              <div className="h-8 w-px bg-gray-300 hidden sm:block"></div>
              <img
                src="/logo-bueno.png"
                alt="Bueno"
                className="h-8 w-auto hidden sm:block"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>
          </NavLink>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <NavLink to="/" className={navClass}>{t('nav.home')}</NavLink>
            <NavLink to="/products" className={navClass}>{t('nav.products')}</NavLink>
            <NavLink to="/about" className={navClass}>{t('nav.about')}</NavLink>
            <NavLink to="/contact" className={navClass}>{t('nav.contact')}</NavLink>

            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Globe className="w-5 h-5 text-bueno-blue" />
                <span className="font-semibold uppercase">{i18n.language}</span>
              </button>
              {langOpen && (
                <div className="absolute right-0 mt-2 w-32 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden">
                  <button onClick={() => changeLang('fr')} className="block w-full text-left px-4 py-2 hover:bg-bueno-blue hover:text-white">🇫🇷 Français</button>
                  <button onClick={() => changeLang('en')} className="block w-full text-left px-4 py-2 hover:bg-bueno-blue hover:text-white">🇬🇧 English</button>
                  <button onClick={() => changeLang('ar')} className="block w-full text-left px-4 py-2 hover:bg-bueno-blue hover:text-white">🇲🇦 العربية</button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 space-y-2">
            <NavLink to="/" onClick={() => setMobileOpen(false)} className="block px-4 py-2 font-semibold hover:bg-gray-100 rounded">{t('nav.home')}</NavLink>
            <NavLink to="/products" onClick={() => setMobileOpen(false)} className="block px-4 py-2 font-semibold hover:bg-gray-100 rounded">{t('nav.products')}</NavLink>
            <NavLink to="/about" onClick={() => setMobileOpen(false)} className="block px-4 py-2 font-semibold hover:bg-gray-100 rounded">{t('nav.about')}</NavLink>
            <NavLink to="/contact" onClick={() => setMobileOpen(false)} className="block px-4 py-2 font-semibold hover:bg-gray-100 rounded">{t('nav.contact')}</NavLink>
            <div className="flex gap-2 px-4 pt-2">
              <button onClick={() => changeLang('fr')} className="px-3 py-1 bg-gray-100 rounded">🇫🇷</button>
              <button onClick={() => changeLang('en')} className="px-3 py-1 bg-gray-100 rounded">🇬🇧</button>
              <button onClick={() => changeLang('ar')} className="px-3 py-1 bg-gray-100 rounded">🇲🇦</button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
