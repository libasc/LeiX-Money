import { motion } from 'motion/react';
import { useIsMobile } from '../hooks/useIsMobile';

const VP = { once: true, amount: 0.05 };
const statements = ['Bank globally.', 'Spend globally.', 'Transfer globally.', 'Build globally.'];

export function Vision() {
  const mobile = useIsMobile();

  return (
    <section className="py-10 sm:py-20 lg:py-32 bg-black relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] lg:w-[800px] h-[400px] sm:h-[600px] lg:h-[800px] bg-gradient-to-r from-cyan-500/5 to-blue-600/5 rounded-full blur-[200px]" />
      </div>

      <div className="max-w-[1920px] mx-auto px-5 sm:px-8 lg:px-16 relative z-10 text-center">
        <motion.div
          initial={mobile ? false : { opacity: 0, y: 20 }}
          whileInView={mobile ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          viewport={mobile ? undefined : VP}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-10 sm:mb-14 lg:mb-16">
            The Future of Money Is Global
          </h2>

          <div className="space-y-2 sm:space-y-3 lg:space-y-4 mb-10 sm:mb-14 lg:mb-16">
            {statements.map((s, i) => (
              <motion.p
                key={i}
                initial={mobile ? false : { opacity: 0, x: -24 }}
                whileInView={mobile ? undefined : { opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: mobile ? 0 : i * 0.1, ease: 'easeOut' }}
                viewport={mobile ? undefined : VP}
                className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
              >
                {s}
              </motion.p>
            ))}
          </div>

          <motion.p
            initial={mobile ? false : { opacity: 0 }}
            whileInView={mobile ? undefined : { opacity: 1 }}
            transition={{ duration: 0.5, delay: mobile ? 0 : 0.4, ease: 'easeOut' }}
            viewport={mobile ? undefined : VP}
            className="text-base sm:text-lg lg:text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Everything you need to manage money in a connected world.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
