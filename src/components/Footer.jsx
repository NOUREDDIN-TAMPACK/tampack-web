import { useTranslation } from 'react-i18next';
import { MapPin, MessageCircle, Mail } from 'lucide-react';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Col 1 - About */}
          <div>
            <h3 className="text-2xl font-display font-bold mb-4">
              TAMPACK <span className="text-tampack-green">|</span> <span className="text-bueno-blue-light">Bueno</span>
            </h3>
            <p className="text-gray-400 text-sm">
              {t('home.hero_subtitle')}
            </p>
          </div>

          {/* Col 2 - Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-tampack-green">{t('nav.contact')}</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0 text-tampack-green" />
                <span>{t('contact.location_value')}</span>
              </li>
              <li className="flex items-start gap-2">
                <MessageCircle className="w-4 h-4 mt-1 flex-shrink-0 text-tampack-green" />
                <span>WhatsApp Business</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-1 flex-shrink-0 text-tampack-green" />
                <span>tampacksarl@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Col 3 - Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-tampack-green">Navigation</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="/" className="hover:text-white">{t('nav.home')}</a></li>
              <li><a href="/products" className="hover:text-white">{t('nav.products')}</a></li>
              <li><a href="/about" className="hover:text-white">{t('nav.about')}</a></li>
              <li><a href="/contact" className="hover:text-white">{t('nav.contact')}</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 mt-12 pt-6 text-center text-sm text-gray-500">
          <p>
            © 2026 TAMPACK SARL AU. {t('footer.rights')}. 🇲🇦 {t('footer.made_in')}
          </p>
        </div>
      </div>
    </footer>
  );
}
