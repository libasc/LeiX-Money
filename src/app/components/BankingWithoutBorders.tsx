import { motion } from 'motion/react';
import { ArrowUpRight, ArrowDownLeft, RefreshCw } from 'lucide-react';
import { useIsMobile } from '../hooks/useIsMobile';

const VP = { once: true, amount: 0.05 };

export function BankingWithoutBorders() {
  const mobile = useIsMobile();

  return (
    <section className="py-10 sm:py-20 lg:py-32 bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-[1920px] mx-auto px-5 sm:px-8 lg:px-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={mobile ? false : { opacity: 0, x: -30 }}
            whileInView={mobile ? undefined : { opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            viewport={mobile ? undefined : VP}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight">
              Trusted Financial Infrastructure for a Borderless World
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-300 leading-relaxed mb-4 sm:mb-6">
              LeiX Money brings together traditional banking infrastructure and digital asset services into one seamless financial experience.
            </p>
            <p className="text-sm sm:text-base lg:text-lg text-gray-400 leading-relaxed">
              Whether you're an individual, entrepreneur, freelancer, creator, investor, or global business, LeiX gives you access to the tools needed to manage money without borders.
            </p>
          </motion.div>

          <motion.div
            initial={mobile ? false : { opacity: 0, x: 30 }}
            whileInView={mobile ? undefined : { opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            viewport={mobile ? undefined : VP}
          >
            <div className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-2xl">
              <div className="flex items-center justify-between mb-5 sm:mb-8">
                <h3 className="text-xl sm:text-2xl font-bold text-white">Dashboard</h3>
                <div className="text-xs sm:text-sm text-gray-400">June 2026</div>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-5 sm:mb-8">
                <div className="bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 rounded-xl sm:rounded-2xl p-4 sm:p-6">
                  <div className="text-gray-300 text-xs sm:text-sm mb-1 sm:mb-2">Total Balance</div>
                  <div className="text-white text-xl sm:text-3xl font-bold">$45,892</div>
                  <div className="text-green-400 text-xs sm:text-sm mt-1 sm:mt-2">+12.5% this month</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6">
                  <div className="text-gray-300 text-xs sm:text-sm mb-1 sm:mb-2">Active Currencies</div>
                  <div className="text-white text-xl sm:text-3xl font-bold">12</div>
                  <div className="text-gray-400 text-xs sm:text-sm mt-1 sm:mt-2">out of 39</div>
                </div>
              </div>
              <div className="space-y-2 sm:space-y-3">
                {[
                  { icon: ArrowDownLeft, bg: 'bg-green-500/20', color: 'text-green-400', label: 'Received from UK', sub: 'Today, 2:34 PM', amount: '+£2,500' },
                  { icon: RefreshCw, bg: 'bg-blue-500/20', color: 'text-blue-400', label: 'EUR to USD Exchange', sub: 'Yesterday', amount: '€5,000' },
                  { icon: ArrowUpRight, bg: 'bg-red-500/20', color: 'text-red-400', label: 'Sent to Singapore', sub: '2 days ago', amount: '-$3,200' },
                ].map(({ icon: Icon, bg, color, label, sub, amount }, i) => (
                  <div key={i} className="flex items-center justify-between bg-white/5 border border-white/10 rounded-xl p-3 sm:p-4">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className={`w-8 h-8 sm:w-10 sm:h-10 ${bg} rounded-full flex items-center justify-center flex-shrink-0`}>
                        <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${color}`} />
                      </div>
                      <div>
                        <div className="text-white text-xs sm:text-sm font-semibold">{label}</div>
                        <div className="text-gray-400 text-xs">{sub}</div>
                      </div>
                    </div>
                    <div className="text-white text-xs sm:text-sm font-bold">{amount}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
