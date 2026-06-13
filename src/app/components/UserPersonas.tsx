import { motion } from 'motion/react';
import { User, Laptop, Rocket, Building2 } from 'lucide-react';
import { useIsMobile } from '../hooks/useIsMobile';

const VP = { once: true, amount: 0.05 };

const personas = [
  { icon: User, title: 'Individuals', description: 'For people who live, work, travel, invest, and transact internationally.', bgColor: 'bg-cyan-500/20', borderColor: 'border-cyan-500/40', iconColor: 'text-cyan-400', shadow: 'hover:shadow-cyan-500/50' },
  { icon: Laptop, title: 'Freelancers', description: 'Receive payments globally and manage multiple currencies effortlessly.', bgColor: 'bg-blue-500/20', borderColor: 'border-blue-500/40', iconColor: 'text-blue-400', shadow: 'hover:shadow-blue-500/50' },
  { icon: Rocket, title: 'Entrepreneurs', description: 'Operate internationally without relying on multiple banking relationships.', bgColor: 'bg-purple-500/20', borderColor: 'border-purple-500/40', iconColor: 'text-purple-400', shadow: 'hover:shadow-purple-500/50' },
  { icon: Building2, title: 'Businesses', description: 'Manage treasury, payments, expenses, and cross-border operations from a single platform.', bgColor: 'bg-green-500/20', borderColor: 'border-green-500/40', iconColor: 'text-green-400', shadow: 'hover:shadow-green-500/50' },
];

export function UserPersonas() {
  const mobile = useIsMobile();

  return (
    <section id="benefits" className="py-10 sm:py-20 lg:py-32 bg-gradient-to-b from-slate-950 to-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-purple-500/20 rounded-full blur-[128px]" />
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
            Built for Modern Global Citizens
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {personas.map((persona, index) => {
            const Icon = persona.icon;
            return (
              <motion.div
                key={index}
                initial={mobile ? false : { opacity: 0, y: 20 }}
                whileInView={mobile ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: mobile ? 0 : index * 0.06, ease: 'easeOut' }}
                viewport={mobile ? undefined : VP}
                className={`bg-white/5 backdrop-blur-xl border-2 ${persona.borderColor} rounded-2xl sm:rounded-3xl p-6 sm:p-8 hover:bg-white/10 hover:shadow-xl ${persona.shadow} hover:-translate-y-2 transition-all duration-300`}
              >
                <div className={`w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 ${persona.bgColor} border ${persona.borderColor} rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6 shadow-lg`}>
                  <Icon className={`w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10 ${persona.iconColor}`} strokeWidth={2.5} />
                </div>
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-2 sm:mb-3">{persona.title}</h3>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">{persona.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
