import { motion } from 'motion/react';
import { Wallet, CreditCard, Bitcoin, LayoutGrid, Sparkles } from 'lucide-react';
import { useIsMobile } from '../hooks/useIsMobile';

const VP = { once: true, amount: 0.05 };

const cards = [
  { icon: Wallet, title: 'One Account', description: 'Manage your global finances from one place.', color: 'cyan' },
  { icon: CreditCard, title: 'One Card', description: 'Spend worldwide without limitations.', color: 'blue' },
  { icon: Bitcoin, title: 'One Wallet', description: 'Access both fiat and crypto assets.', color: 'orange' },
  { icon: LayoutGrid, title: 'One Platform', description: 'Banking, payments, cards, transfers, and custody.', color: 'purple' },
  { icon: Sparkles, title: 'One Experience', description: 'Simple, secure, and borderless.', color: 'green' },
];

const colorMap: Record<string, { border: string; iconBg: string; iconColor: string; shadow: string }> = {
  cyan: { border: 'border-cyan-500/40', iconBg: 'bg-cyan-500/20', iconColor: 'text-cyan-400', shadow: 'hover:shadow-cyan-500/30' },
  blue: { border: 'border-blue-500/40', iconBg: 'bg-blue-500/20', iconColor: 'text-blue-400', shadow: 'hover:shadow-blue-500/30' },
  orange: { border: 'border-orange-500/40', iconBg: 'bg-orange-500/20', iconColor: 'text-orange-400', shadow: 'hover:shadow-orange-500/30' },
  purple: { border: 'border-purple-500/40', iconBg: 'bg-purple-500/20', iconColor: 'text-purple-400', shadow: 'hover:shadow-purple-500/30' },
  green: { border: 'border-green-500/40', iconBg: 'bg-green-500/20', iconColor: 'text-green-400', shadow: 'hover:shadow-green-500/30' },
};

export function Comparison() {
  const mobile = useIsMobile();

  return (
    <section className="py-10 sm:py-20 lg:py-32 bg-black relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-cyan-500/10 rounded-full blur-[128px]" />
      </div>

      <div className="max-w-[1920px] mx-auto px-5 sm:px-8 lg:px-16 relative z-10">
        <motion.div
          initial={mobile ? false : { opacity: 0, y: 20 }}
          whileInView={mobile ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          viewport={mobile ? undefined : VP}
          className="text-center mb-10 sm:mb-14 lg:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white">
            Why LeiX Money?
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 max-w-5xl mx-auto">
          {cards.map((card, index) => {
            const Icon = card.icon;
            const c = colorMap[card.color];
            return (
              <motion.div
                key={index}
                initial={mobile ? false : { opacity: 0, y: 20 }}
                whileInView={mobile ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: mobile ? 0 : index * 0.06, ease: 'easeOut' }}
                viewport={mobile ? undefined : VP}
                className={`bg-white/5 backdrop-blur-xl border-2 ${c.border} rounded-2xl sm:rounded-3xl p-6 sm:p-8 hover:bg-white/10 hover:shadow-xl ${c.shadow} hover:-translate-y-2 transition-all duration-300 ${index === 4 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
              >
                <div className={`w-14 h-14 sm:w-16 sm:h-16 ${c.iconBg} border ${c.border} rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6`}>
                  <Icon className={`w-7 h-7 sm:w-8 sm:h-8 ${c.iconColor}`} strokeWidth={2.5} />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3">{card.title}</h3>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">{card.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
