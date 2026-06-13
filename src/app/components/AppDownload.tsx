import { useState } from 'react';
import { motion } from 'motion/react';
import { Layers, Layout, CreditCard, Link2, Code2 } from 'lucide-react';
import { ContactModal } from './ContactModal';
import { useIsMobile } from '../hooks/useIsMobile';

const VP = { once: true, amount: 0.05 };

const features = [
  { icon: Layers, title: 'Banking-as-a-Service', description: 'Access enterprise-grade financial infrastructure through a single integration.' },
  { icon: Layout, title: 'White-Label Solutions', description: 'Launch your own financial app, wallet, or neo-banking platform.' },
  { icon: CreditCard, title: 'Cards & Payments', description: 'Issue branded cards and payment services to your customers.' },
  { icon: Link2, title: 'Fiat + Crypto Infrastructure', description: 'Combine traditional finance and digital assets within one ecosystem.' },
  { icon: Code2, title: 'Enterprise APIs', description: 'Power wallets, exchanges, remittance services, fintech apps, creator economies, and global communities.' },
];

export function AppDownload() {
  const [modalOpen, setModalOpen] = useState(false);
  const mobile = useIsMobile();

  return (
    <section id="enterprise" className="py-10 sm:py-20 lg:py-32 bg-gradient-to-br from-slate-950 via-black to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-cyan-500/5 rounded-full blur-[160px]" />
        <div className="absolute bottom-0 left-0 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] bg-blue-500/5 rounded-full blur-[128px]" />
      </div>

      <div className="max-w-[1920px] mx-auto px-5 sm:px-8 lg:px-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <motion.div
            initial={mobile ? false : { opacity: 0, x: -24 }}
            whileInView={mobile ? undefined : { opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            viewport={mobile ? undefined : VP}
          >
            <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 mb-4 sm:mb-6">
              <span className="w-2 h-2 bg-cyan-400 rounded-full" />
              <span className="text-cyan-400 text-xs sm:text-sm font-medium">Enterprise Infrastructure</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-2 sm:mb-3 leading-tight">
              Launch Your Own NeoBank
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-cyan-400 mb-4 sm:mb-6">Powered by LeiX Infrastructure</p>
            <p className="text-sm sm:text-base lg:text-xl text-gray-300 mb-7 sm:mb-10 leading-relaxed">
              Build and launch financial products under your own brand.
            </p>
            <button
              onClick={() => setModalOpen(true)}
              className="px-7 sm:px-8 py-3.5 sm:py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full text-sm sm:text-base lg:text-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105"
            >
              Book Demo
            </button>
          </motion.div>

          <motion.div
            initial={mobile ? false : { opacity: 0, x: 24 }}
            whileInView={mobile ? undefined : { opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            viewport={mobile ? undefined : VP}
            className="space-y-3 sm:space-y-4"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={mobile ? false : { opacity: 0, x: 20 }}
                  whileInView={mobile ? undefined : { opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: mobile ? 0 : index * 0.06, ease: 'easeOut' }}
                  viewport={mobile ? undefined : VP}
                  className="flex items-start gap-3 sm:gap-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-5 hover:bg-white/10 hover:border-cyan-500/30 transition-all duration-300"
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-cyan-500/20 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-white text-sm sm:text-base font-semibold mb-0.5 sm:mb-1">{feature.title}</h3>
                    <p className="text-gray-400 text-xs sm:text-sm">{feature.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>

      <ContactModal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Book a Demo" />
    </section>
  );
}
