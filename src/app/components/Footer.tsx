import { Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';
import { LeiXLogo } from './LeiXLogo';

const brandEntities = [
  { name: 'LeiX Fintech Solutions LLC', role: 'Corporate Entity' },
  { name: 'LeiX Money', role: 'Consumer Platform' },
  { name: 'LeiX Infrastructure', role: 'Enterprise Infrastructure' },
  { name: 'LeiX API', role: 'Banking-as-a-Service' },
  { name: 'LeiX Card', role: 'Card Program' },
  { name: 'LeiX Crypto', role: 'Digital Assets Division' },
];

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/10">
      <div className="max-w-[1920px] mx-auto px-5 sm:px-8 lg:px-16 py-12 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 mb-10 sm:mb-12">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-4">
            <div className="mb-3 sm:mb-4">
              <LeiXLogo className="h-9 sm:h-10 w-auto" light={false} />
            </div>
            <p className="text-gray-400 mb-1.5 sm:mb-2 text-xs sm:text-sm">LeiX Money — The Global Money Account</p>
            <p className="text-gray-500 text-xs sm:text-sm mb-1.5 sm:mb-2">Hold fiat. Custody crypto. Spend anywhere.</p>
            <p className="text-gray-500 text-xs sm:text-sm mb-5 sm:mb-6">Launch your own neo-bank with LeiX Infrastructure.</p>
            <div className="flex gap-2 sm:gap-3">
              {[Twitter, Facebook, Instagram, Linkedin, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 sm:w-9 sm:h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400" />
                </a>
              ))}
            </div>
          </div>

          {/* Brand Architecture */}
          <div className="lg:col-span-4">
            <h4 className="text-white text-sm sm:text-base font-semibold mb-3 sm:mb-5">Brand Architecture</h4>
            <ul className="space-y-2 sm:space-y-3">
              {brandEntities.map((entity, i) => (
                <li key={i} className="flex flex-wrap items-baseline gap-1.5 sm:gap-2">
                  <span className="text-white text-xs sm:text-sm font-medium">{entity.name}</span>
                  <span className="text-gray-500 text-xs">— {entity.role}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Product links */}
          <div className="lg:col-span-2">
            <h4 className="text-white text-sm sm:text-base font-semibold mb-3 sm:mb-4">Product</h4>
            <ul className="space-y-2 sm:space-y-3">
              {['Features', 'Security', 'Enterprise', 'API'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors text-xs sm:text-sm">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal links */}
          <div className="lg:col-span-2">
            <h4 className="text-white text-sm sm:text-base font-semibold mb-3 sm:mb-4">Legal</h4>
            <ul className="space-y-2 sm:space-y-3">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Licenses'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors text-xs sm:text-sm">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 sm:pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 text-center sm:text-left">
            <div className="text-gray-500 text-xs sm:text-sm">
              © 2026 LeiX Fintech Solutions LLC. All rights reserved.
            </div>
            <div className="text-gray-600 text-xs">
              Mastercard is a registered trademark of Mastercard International Incorporated.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
