import { motion } from 'motion/react';
import { Globe2, Send, CreditCard, RefreshCw, Lock, Building2, CheckCircle } from 'lucide-react';
import { useIsMobile } from '../hooks/useIsMobile';

const VP = { once: true, amount: 0.05 };

const features = [
  { icon: Globe2, title: 'Global Multi-Currency Accounts', body: 'Open a single account and manage multiple currencies from one dashboard.', bullets: ['Hold and manage 39+ currencies', 'Dedicated global payment accounts', 'Receive and send international payments', 'Built for individuals and businesses'], borderColor: 'border-cyan-500/40', iconBg: 'bg-cyan-500/20', iconColor: 'text-cyan-400', hoverShadow: 'hover:shadow-cyan-500/50' },
  { icon: Send, title: 'Global Transfers', body: 'Move money across borders with confidence.', bullets: ['International wire transfers', 'Local payment rails', 'Faster settlement', 'Competitive transfer fees'], borderColor: 'border-blue-500/40', iconBg: 'bg-blue-500/20', iconColor: 'text-blue-400', hoverShadow: 'hover:shadow-blue-500/50' },
  { icon: CreditCard, title: 'LeiX Mastercard', body: 'Spend globally online and in-store.', bullets: ['Physical and virtual cards', 'Apple Pay & Google Pay', 'Worldwide merchant acceptance', 'ATM withdrawals globally', 'Automatic currency conversion'], borderColor: 'border-purple-500/40', iconBg: 'bg-purple-500/20', iconColor: 'text-purple-400', hoverShadow: 'hover:shadow-purple-500/50' },
  { icon: RefreshCw, title: 'Instant Currency Exchange', body: 'Convert between supported currencies directly inside your account.', bullets: ['Real-time conversion', 'Competitive FX rates', 'No external brokers', 'Seamless settlement'], borderColor: 'border-green-500/40', iconBg: 'bg-green-500/20', iconColor: 'text-green-400', hoverShadow: 'hover:shadow-green-500/50' },
  { icon: Lock, title: 'Crypto Custody', body: 'Securely manage digital assets alongside traditional currencies.', bullets: ['Institutional-grade custody', 'Unified fiat and crypto experience', 'Advanced security architecture', 'Built-in compliance controls'], borderColor: 'border-orange-500/40', iconBg: 'bg-orange-500/20', iconColor: 'text-orange-400', hoverShadow: 'hover:shadow-orange-500/50' },
  { icon: Building2, title: 'Business Banking', body: 'Global banking infrastructure for modern businesses.', bullets: ['Treasury management', 'Multi-user access', 'Cross-border payments', 'International operations'], borderColor: 'border-indigo-500/40', iconBg: 'bg-indigo-500/20', iconColor: 'text-indigo-400', hoverShadow: 'hover:shadow-indigo-500/50' },
];

export function FeaturesGrid() {
  const mobile = useIsMobile();

  return (
    <section id="features" className="py-10 sm:py-20 lg:py-32 bg-black relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-64 sm:w-96 h-64 sm:h-96 bg-blue-500/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-0 right-1/3 w-64 sm:w-96 h-64 sm:h-96 bg-cyan-500/10 rounded-full blur-[128px]" />
      </div>

      <div className="max-w-[1920px] mx-auto px-5 sm:px-8 lg:px-16 relative z-10">
        <motion.div
          initial={mobile ? false : { opacity: 0, y: 20 }}
          whileInView={mobile ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          viewport={mobile ? undefined : VP}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white">
            Everything You Need. One Account.
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {features.map((f, index) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={index}
                initial={mobile ? false : { opacity: 0, y: 20 }}
                whileInView={mobile ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: mobile ? 0 : index * 0.05, ease: 'easeOut' }}
                viewport={mobile ? undefined : VP}
                className={`bg-white/5 backdrop-blur-xl border-2 ${f.borderColor} rounded-2xl sm:rounded-3xl p-6 sm:p-8 hover:bg-white/10 hover:shadow-xl ${f.hoverShadow} hover:-translate-y-2 transition-all duration-300 group`}
              >
                <div className={`w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 ${f.iconBg} border ${f.borderColor} rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10 ${f.iconColor}`} strokeWidth={2.5} />
                </div>
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-2 sm:mb-3">{f.title}</h3>
                <p className="text-gray-400 text-sm sm:text-base mb-4">{f.body}</p>
                <ul className="space-y-1.5 sm:space-y-2">
                  {f.bullets.map((bullet, bi) => (
                    <li key={bi} className="flex items-start gap-2 text-gray-300 text-xs sm:text-sm">
                      <CheckCircle className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${f.iconColor} flex-shrink-0 mt-0.5`} />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
