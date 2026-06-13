import { motion } from 'motion/react';
import { useIsMobile } from '../hooks/useIsMobile';

const VP = { once: true, amount: 0.05 };

export function FiatCrypto() {
  const mobile = useIsMobile();

  return (
    <section className="py-10 sm:py-20 lg:py-32 bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-gradient-to-r from-orange-500/10 to-blue-600/10 rounded-full blur-[160px]" />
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
            Banking Meets Digital Assets
          </h2>
        </motion.div>

        <motion.div
          initial={mobile ? false : { opacity: 0, y: 20 }}
          whileInView={mobile ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          viewport={mobile ? undefined : VP}
          className="max-w-4xl mx-auto text-center mb-12 sm:mb-16"
        >
          <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-snug">
            The future of finance is not<br />
            <span className="text-gray-400">fiat</span> <span className="text-white">or</span> <span className="text-gray-400">crypto.</span><br />
            It's <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">fiat and crypto together.</span>
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-6xl mx-auto">
          <motion.div
            initial={mobile ? false : { opacity: 0, x: -24 }}
            whileInView={mobile ? undefined : { opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            viewport={mobile ? undefined : VP}
          >
            <p className="text-base sm:text-lg lg:text-xl text-gray-300 leading-relaxed mb-5 sm:mb-6">
              LeiX Money enables users to manage both from a single account, creating a seamless bridge between traditional banking and the digital asset economy.
            </p>
            <div className="space-y-3 sm:space-y-4 text-base sm:text-lg text-gray-400">
              {[
                { color: 'bg-cyan-400', text: 'No fragmented platforms.' },
                { color: 'bg-blue-400', text: 'No unnecessary complexity.' },
                { color: 'bg-purple-400', text: 'One financial experience.' },
              ].map(({ color, text }, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className={`w-2 h-2 ${color} rounded-full flex-shrink-0`} />
                  {text}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={mobile ? false : { opacity: 0, x: 24 }}
            whileInView={mobile ? undefined : { opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            viewport={mobile ? undefined : VP}
            className="grid grid-cols-2 gap-3 sm:gap-4"
          >
            <div className="bg-gradient-to-br from-orange-500/10 to-red-600/10 border border-orange-500/30 rounded-xl sm:rounded-2xl p-4 sm:p-6 col-span-2">
              <div className="flex justify-between items-center mb-3 sm:mb-4">
                <span className="text-white text-sm sm:text-base font-semibold">Unified Wallet</span>
                <span className="text-xs text-orange-400 bg-orange-500/10 border border-orange-500/20 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full">Live</span>
              </div>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {[
                  { symbol: '₿', color: 'text-orange-400', value: '0.234', label: 'BTC' },
                  { symbol: 'Ξ', color: 'text-blue-400', value: '4.89', label: 'ETH' },
                  { symbol: 'USDC', color: 'text-green-400', value: '$15,420', label: 'Stablecoin' },
                ].map(({ symbol, color, value, label }, i) => (
                  <div key={i} className="bg-white/5 rounded-lg sm:rounded-xl p-2 sm:p-3 text-center">
                    <div className={`${color} font-bold mb-1 text-sm sm:text-base`}>{symbol}</div>
                    <div className="text-white text-xs sm:text-sm font-semibold">{value}</div>
                    <div className="text-gray-400 text-xs">{label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-cyan-500/30 rounded-xl sm:rounded-2xl p-4 sm:p-6">
              <div className="text-gray-400 text-xs sm:text-sm mb-1 sm:mb-2">USD Balance</div>
              <div className="text-white text-lg sm:text-2xl font-bold">$12,458</div>
              <div className="text-gray-500 text-xs mt-1 sm:mt-2">Fiat</div>
            </div>
            <div className="bg-gradient-to-br from-purple-500/10 to-pink-600/10 border border-purple-500/30 rounded-xl sm:rounded-2xl p-4 sm:p-6">
              <div className="text-gray-400 text-xs sm:text-sm mb-1 sm:mb-2">EUR Balance</div>
              <div className="text-white text-lg sm:text-2xl font-bold">€8,234</div>
              <div className="text-gray-500 text-xs mt-1 sm:mt-2">Fiat</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
