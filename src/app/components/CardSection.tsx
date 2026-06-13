import { motion } from 'motion/react';
import { Globe2, ShoppingBag, Banknote, Plane } from 'lucide-react';
import { LeiXLogoCard } from './LeiXLogoCard';
import { useIsMobile } from '../hooks/useIsMobile';

const VP = { once: true, amount: 0.05 };

export function CardSection() {
  const mobile = useIsMobile();

  return (
    <section className="py-10 sm:py-20 lg:py-32 bg-black relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/3 w-[400px] sm:w-[500px] h-[400px] sm:h-[500px] bg-purple-500/10 rounded-full blur-[160px]" />
      </div>

      <div className="max-w-[1920px] mx-auto px-5 sm:px-8 lg:px-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={mobile ? false : { opacity: 0, x: -30 }}
            whileInView={mobile ? undefined : { opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            viewport={mobile ? undefined : VP}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight">
              Spend Your Money Anywhere
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-300 mb-6 sm:mb-8 leading-relaxed">
              Use your LeiX Mastercard across millions of merchants worldwide.
            </p>
            <div className="space-y-3 sm:space-y-4 text-sm sm:text-base lg:text-lg text-gray-300 mb-6 sm:mb-8">
              {[
                { icon: ShoppingBag, text: 'Pay online.' },
                { icon: Globe2, text: 'Pay in-store.' },
                { icon: Banknote, text: 'Withdraw cash globally.' },
                { icon: Plane, text: 'Travel with confidence knowing your money moves with you.' },
              ].map(({ icon: Icon, text }, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 bg-purple-500/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-400" />
                  </div>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={mobile ? false : { opacity: 0, x: 30 }}
            whileInView={mobile ? undefined : { opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            viewport={mobile ? undefined : VP}
            className="flex justify-center"
          >
            <div className="w-full max-w-md">
              <motion.div
                animate={{ rotateY: [0, 5, 0, -5, 0], rotateX: [0, 3, 0, -3, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                style={{ willChange: 'transform' }}
                className="w-full h-48 sm:h-52 lg:h-56 bg-gradient-to-br from-slate-900 via-slate-800 to-black rounded-2xl sm:rounded-3xl border border-purple-500/60 p-6 sm:p-7 lg:p-8 shadow-2xl"
                style={{ boxShadow: '0 0 80px rgba(168,85,247,0.3), 0 25px 60px rgba(0,0,0,0.8)', willChange: 'transform' }}
              >
                <div className="flex justify-between items-start mb-6 sm:mb-8">
                  <div>
                    <LeiXLogoCard className="h-4 sm:h-5 w-auto mb-1" />
                    <div className="text-white text-xs tracking-widest uppercase">Global Card</div>
                  </div>
                  <div className="flex">
                    <div className="w-8 h-8 sm:w-9 sm:h-9 bg-red-500 rounded-full opacity-90" />
                    <div className="w-8 h-8 sm:w-9 sm:h-9 bg-orange-400 rounded-full opacity-90 -ml-3 sm:-ml-4" />
                  </div>
                </div>
                <div className="text-white tracking-[0.2em] sm:tracking-[0.3em] mb-4 sm:mb-6 text-sm sm:text-base lg:text-lg font-light">
                  •••• •••• •••• 8942
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <div className="text-gray-500 text-xs uppercase tracking-wider mb-0.5">Card Holder</div>
                    <div className="text-white text-xs sm:text-sm font-semibold tracking-wider">JOHN DOE</div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs uppercase tracking-wider mb-0.5">Expires</div>
                    <div className="text-white text-xs sm:text-sm">12/28</div>
                  </div>
                  <div className="text-right">
                    <div className="text-purple-400 text-xs font-semibold">MASTERCARD</div>
                    <div className="text-gray-400 text-xs">Debit</div>
                  </div>
                </div>
              </motion.div>

              <div className="mt-6 sm:mt-8 lg:mt-10 grid grid-cols-2 gap-3 sm:gap-4">
                {[
                  { title: 'Physical', sub: '& Virtual Cards' },
                  { title: 'Apple Pay', sub: '& Google Pay' },
                  { title: 'Worldwide', sub: 'Acceptance' },
                  { title: 'Auto FX', sub: 'Conversion' },
                ].map(({ title, sub }, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 rounded-xl sm:rounded-2xl p-3 sm:p-4 text-center">
                    <div className="text-white text-sm sm:text-base font-semibold mb-0.5 sm:mb-1">{title}</div>
                    <div className="text-gray-400 text-xs sm:text-sm">{sub}</div>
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
