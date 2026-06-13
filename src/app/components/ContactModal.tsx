import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

export function ContactModal({ isOpen, onClose, title = 'Talk to Sales' }: ContactModalProps) {
  const [form, setForm] = useState({ name: '', email: '', telegram: '', message: '', reason: '' });
  const [submitted, setSubmitted] = useState(false);
  const { isDark } = useTheme();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setForm({ name: '', email: '', telegram: '', message: '', reason: '' });
    onClose();
  };

  const inputClass = isDark
    ? 'w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500'
    : 'w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0D94F7]/30 focus:border-[#0D94F7]';

  const labelClass = isDark ? 'block text-sm text-gray-400 mb-1' : 'block text-sm text-slate-600 mb-1 font-medium';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={handleClose}
        >
          <div className={`absolute inset-0 backdrop-blur-sm ${isDark ? 'bg-black/70' : 'bg-slate-900/40'}`} />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-lg rounded-3xl p-8 shadow-2xl border ${
              isDark
                ? 'bg-gradient-to-br from-slate-900 to-slate-950 border-white/10'
                : 'bg-white border-slate-200'
            }`}
            style={!isDark ? { boxShadow: '0 20px 60px rgba(0,0,0,0.15), 0 4px 16px rgba(0,0,0,0.08)' } : {}}
          >
            <button
              onClick={handleClose}
              className={`absolute top-6 right-6 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                isDark ? 'bg-white/10 hover:bg-white/20' : 'bg-slate-100 hover:bg-slate-200'
              }`}
            >
              <X className={`w-4 h-4 ${isDark ? 'text-white' : 'text-slate-600'}`} />
            </button>

            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-[#0D94F7]/10 border border-[#0D94F7]/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-[#0D94F7]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className={`text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>Message Sent</h3>
                <p className={isDark ? 'text-gray-400' : 'text-slate-500'}>Our team will reach out to you shortly.</p>
              </div>
            ) : (
              <>
                <h3 className={`text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>{title}</h3>
                <p className={`mb-6 text-sm ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                  Fill in your details and we'll get back to you within 24 hours.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className={labelClass}>Full Name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="John Doe"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Email Address</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="john@company.com"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Telegram ID</label>
                    <input
                      type="text"
                      required
                      value={form.telegram}
                      onChange={(e) => setForm({ ...form, telegram: e.target.value })}
                      placeholder="@username"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Why are you reaching out?</label>
                    <select
                      required
                      value={form.reason}
                      onChange={(e) => setForm({ ...form, reason: e.target.value })}
                      className={inputClass}
                      style={{ colorScheme: isDark ? 'dark' : 'light' }}
                    >
                      <option value="" className={isDark ? 'bg-slate-900' : 'bg-white'}>Select a reason</option>
                      <option value="personal"  className={isDark ? 'bg-slate-900' : 'bg-white'}>Personal Account</option>
                      <option value="business"  className={isDark ? 'bg-slate-900' : 'bg-white'}>Business Banking</option>
                      <option value="enterprise" className={isDark ? 'bg-slate-900' : 'bg-white'}>Enterprise / BaaS</option>
                      <option value="partnership" className={isDark ? 'bg-slate-900' : 'bg-white'}>Partnership</option>
                      <option value="other"     className={isDark ? 'bg-slate-900' : 'bg-white'}>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Message</label>
                    <textarea
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your needs..."
                      rows={3}
                      className={`${inputClass} resize-none`}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300"
                  >
                    Send Message
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
