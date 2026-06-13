import { motion } from 'motion/react';
import { Shield, Eye, UserCheck, AlertTriangle, Lock, BarChart3 } from 'lucide-react';
import { useIsMobile } from '../hooks/useIsMobile';

const VP = { once: true, amount: 0.05 };

const trustItems = [
  { icon: Shield, label: 'Enterprise-Grade Security' },
  { icon: Eye, label: 'AML Monitoring' },
  { icon: UserCheck, label: 'KYC Verification' },
  { icon: AlertTriangle, label: 'Fraud Prevention' },
  { icon: Lock, label: 'Secure Custody' },
  { icon: BarChart3, label: 'Risk Management' },
];

export function Security() {
  const mobile = useIsMobile();

  return (
    <section id="security" className="py-10 sm:py-20 lg:py-32 bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-[1920px] mx-auto px-5 sm:px-8 lg:px-16 relative z-10">
        <motion.div
          initial={mobile ? false : { opacity: 0, y: 20 }}
          whileInView={mobile ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          viewport={mobile ? undefined : VP}
          className="text-center mb-10 sm:mb-14 lg:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white">
            Security & Compliance
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-5 mb-10 sm:mb-14 lg:mb-16 max-w-5xl mx-auto">
          {trustItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={mobile ? false : { opacity: 0, y: 16 }}
                whileInView={mobile ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: mobile ? 0 : index * 0.05, ease: 'easeOut' }}
                viewport={mobile ? undefined : VP}
                className="flex items-center gap-3 sm:gap-4 bg-white/5 backdrop-blur-xl border border-cyan-500/20 rounded-xl sm:rounded-2xl p-4 sm:p-5 hover:border-cyan-500/40 hover:bg-white/10 transition-all duration-300"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-cyan-500/20 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400" />
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="text-cyan-400 font-semibold text-sm sm:text-base">✓</span>
                  <span className="text-white text-sm sm:text-base font-semibold">{item.label}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={mobile ? false : { opacity: 0, y: 20 }}
          whileInView={mobile ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          viewport={mobile ? undefined : VP}
          className="bg-gradient-to-r from-cyan-500/10 to-blue-600/10 border border-cyan-500/30 rounded-2xl sm:rounded-3xl p-8 sm:p-10 lg:p-12 text-center max-w-5xl mx-auto"
        >
          <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-cyan-500/20 border border-cyan-500/40 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6">
            <Shield className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-cyan-400" />
          </div>
          <p className="text-sm sm:text-base lg:text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Built on regulated financial infrastructure and designed for institutions, businesses, and individuals who demand trust, reliability, and transparency.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
