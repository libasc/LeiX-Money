import { useState } from 'react';
import { motion } from 'motion/react';
import { ContactModal } from './ContactModal';
import { useIsMobile } from '../hooks/useIsMobile';

const VP = { once: true, amount: 0.05 };

export function FinalCTA() {
  const [modalOpen, setModalOpen] = useState(false);
  const mobile = useIsMobile();

  return (
    <section id="contact" className="py-10 sm:py-24 lg:py-40 bg-gradient-to-b from-slate-950 to-black relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] lg:w-[800px] h-[400px] sm:h-[600px] lg:h-[800px] bg-gradient-to-r from-cyan-500/20 to-blue-600/20 rounded-full blur-[160px]" />
      </div>

      <div className="max-w-[1920px] mx-auto px-5 sm:px-8 lg:px-16 relative z-10">
        <motion.div
          initial={mobile ? false : { opacity: 0, y: 24 }}
          whileInView={mobile ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          viewport={mobile ? undefined : VP}
          className="text-center"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-7xl xl:text-8xl font-bold text-white mb-4 sm:mb-6 leading-tight">
            The Global Money Account
          </h2>
          <p className="text-lg sm:text-xl lg:text-2xl xl:text-3xl text-gray-300 mb-4 sm:mb-6">
            Hold fiat. Custody crypto. Spend anywhere.
          </p>
          <p className="text-sm sm:text-base lg:text-xl text-gray-400 mb-8 sm:mb-12 max-w-2xl mx-auto">
            Join the next generation of borderless finance.
          </p>
          <button
            onClick={() => setModalOpen(true)}
            className="px-8 sm:px-10 py-4 sm:py-5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full text-base sm:text-lg lg:text-xl hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105"
          >
            Get in Touch
          </button>
        </motion.div>
      </div>

      <ContactModal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Get in Touch" />
    </section>
  );
}
