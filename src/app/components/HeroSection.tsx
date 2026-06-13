import { useState } from 'react';
import { motion } from 'motion/react';
import { ContactModal } from './ContactModal';
import { LeiXLogoCard } from './LeiXLogoCard';

export function HeroSection() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="relative min-h-screen pt-20 sm:pt-28 lg:pt-32 pb-10 sm:pb-16 lg:pb-20 bg-gradient-to-b from-black via-slate-950 to-slate-900">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-48 sm:w-72 lg:w-96 h-48 sm:h-72 lg:h-96 bg-cyan-500/30 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-1/4 w-48 sm:w-72 lg:w-96 h-48 sm:h-72 lg:h-96 bg-blue-500/30 rounded-full blur-[128px]" />
      </div>

      <div className="max-w-[1920px] mx-auto px-5 sm:px-8 lg:px-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-7xl xl:text-8xl font-bold text-white mb-4 sm:mb-6 leading-tight">
              The Global<br />Money Account
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl xl:text-3xl text-gray-200 mb-3 sm:mb-4 leading-snug">
              Hold fiat. Custody crypto. Spend anywhere.
            </p>
            <p className="text-sm sm:text-base lg:text-xl text-gray-400 mb-6 sm:mb-10 leading-relaxed max-w-2xl">
              One account for banking, payments, cards, and digital assets.
            </p>
            <div className="flex flex-wrap gap-2 sm:gap-3 mb-7 sm:mb-10">
              {['39+ Currencies', 'Global Transfers', 'Mastercard', 'Crypto Custody'].map((item) => (
                <span key={item} className="flex items-center gap-1.5 sm:gap-2 bg-white/5 border border-white/10 rounded-full px-3 sm:px-4 py-1.5 text-xs sm:text-sm text-gray-300">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full flex-shrink-0" />
                  {item}
                </span>
              ))}
            </div>
            <button
              onClick={() => setModalOpen(true)}
              className="px-7 sm:px-8 py-3.5 sm:py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full text-sm sm:text-base lg:text-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105"
            >
              Talk to Sales
            </button>
          </motion.div>

          {/* Right: Mockup stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
            className="flex justify-center items-center"
          >
            <div className="relative w-[300px] h-[420px] sm:w-[480px] sm:h-[580px] lg:w-[580px] lg:h-[680px] mx-auto">

              {/* Phone */}
              <motion.div
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                style={{ willChange: 'transform' }}
                className="absolute left-1/2 -translate-x-1/2 top-[20px]
                           w-[148px] sm:w-[230px] lg:w-[290px]
                           h-[380px] sm:h-[540px] lg:h-[640px]
                           bg-gradient-to-br from-slate-900 to-slate-800 rounded-[2rem] sm:rounded-[2.5rem] lg:rounded-[3rem] border-4 border-slate-700 shadow-2xl overflow-hidden"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 sm:w-24 h-4 sm:h-5 bg-slate-900 rounded-b-xl sm:rounded-b-2xl" />
                <div className="p-3 sm:p-5 lg:p-6 h-full flex flex-col">
                  <div className="text-white text-xs mb-3 sm:mb-5 lg:mb-6">12:34</div>
                  <div className="text-white text-sm sm:text-xl lg:text-2xl font-bold mb-2 sm:mb-4">My Accounts</div>
                  <div className="space-y-1.5 sm:space-y-2 lg:space-y-3 flex-1">
                    {[
                      { label: 'USD Balance', value: '$12,458.90' },
                      { label: 'EUR Balance', value: '€8,234.50' },
                      { label: 'BTC Custody', value: '0.234 BTC' },
                    ].map(({ label, value }) => (
                      <div key={label} className="bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 rounded-xl lg:rounded-2xl p-2 sm:p-3 lg:p-4">
                        <div className="text-gray-400 text-[10px] sm:text-xs mb-0.5">{label}</div>
                        <div className="text-white text-xs sm:text-base lg:text-xl font-bold">{value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Floating credit card */}
              <motion.div
                animate={{ rotate: [0, 4, 0, -4, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                style={{ willChange: 'transform' }}
                className="absolute left-0 top-[90px] sm:top-[130px] lg:top-[150px]
                           w-[128px] sm:w-[195px] lg:w-[240px]
                           bg-gradient-to-br from-slate-900 via-slate-800 to-black rounded-xl sm:rounded-2xl border border-cyan-500/50 p-2.5 sm:p-4 lg:p-6 shadow-xl"
                style={{ boxShadow: '0 0 30px rgba(6,182,212,0.35)', willChange: 'transform' }}
              >
                <div className="flex justify-between items-start mb-3 sm:mb-5 lg:mb-8">
                  <div>
                    <LeiXLogoCard className="h-3 sm:h-3.5 lg:h-4 w-auto mb-0.5" />
                    <div className="text-white text-[10px] sm:text-xs lg:text-sm">Global Account</div>
                  </div>
                  <div className="flex gap-1">
                    <div className="w-4 h-4 sm:w-6 sm:h-6 lg:w-8 lg:h-8 bg-red-500 rounded-full opacity-80" />
                    <div className="w-4 h-4 sm:w-6 sm:h-6 lg:w-8 lg:h-8 bg-orange-400 rounded-full opacity-80" />
                  </div>
                </div>
                <div className="text-white text-[9px] sm:text-sm lg:text-base tracking-wider mb-2 sm:mb-3 lg:mb-4">•••• •••• •••• 8942</div>
                <div className="flex justify-between items-end">
                  <div>
                    <div className="text-gray-400 text-[9px] sm:text-xs">Card Holder</div>
                    <div className="text-white text-[9px] sm:text-xs lg:text-sm font-semibold">JOHN DOE</div>
                  </div>
                  <div className="text-white text-[9px] sm:text-xs">12/28</div>
                </div>
              </motion.div>

              {/* FX badge */}
              <motion.div
                animate={{ x: [0, 8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                style={{ willChange: 'transform' }}
                className="absolute right-0 top-[55px] sm:top-[80px] lg:top-[90px]
                           w-[82px] sm:w-[120px] lg:w-[148px]
                           bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl lg:rounded-2xl p-2 sm:p-3 lg:p-4 shadow-xl"
              >
                <div className="text-gray-300 text-[10px] sm:text-xs mb-1 sm:mb-2">USD → EUR</div>
                <div className="text-white text-sm sm:text-lg font-bold">1.09</div>
                <div className="text-green-400 text-[10px] sm:text-xs">↑ 0.02%</div>
              </motion.div>

              {/* Transfer badge */}
              <motion.div
                animate={{ x: [0, -8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                style={{ willChange: 'transform' }}
                className="absolute right-0 top-[185px] sm:top-[260px] lg:top-[300px]
                           w-[82px] sm:w-[120px] lg:w-[148px]
                           bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl lg:rounded-2xl p-2 sm:p-3 lg:p-4 shadow-xl"
              >
                <div className="flex items-center gap-1 sm:gap-2 mb-1 sm:mb-2">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-400 rounded-full" />
                  <div className="text-gray-300 text-[10px] sm:text-xs">Sent</div>
                </div>
                <div className="text-white text-[10px] sm:text-sm font-semibold">$2,500.00</div>
              </motion.div>

            </div>
          </motion.div>
        </div>
      </div>

      <ContactModal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Talk to Sales" />
    </section>
  );
}
