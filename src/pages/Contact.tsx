import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, MessageSquare, MapPin, Send, Loader2 } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="pt-32 pb-20 min-h-screen bg-[#050505] px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-[radial-gradient(circle_at_center,_rgba(197,163,88,0.1)_0%,_transparent_50%)] -z-10 blur-3xl pointer-events-none"></div>

      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#111] border border-[#C5A358]/20 text-[#C5A358] text-xs font-bold rounded uppercase tracking-widest mb-6 shadow-[0_0_15px_rgba(197,163,88,0.1)]">
            Connect With Us
          </div>
          <h1 className="text-4xl md:text-5xl font-light text-white mb-6 drop-shadow-xl">
            Get in <span className="italic serif font-semibold text-[#C5A358]">Touch</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Have questions about investing, starting a campaign, or partnering with Sarmáya? Our team is here to help you build the future.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <div className="bg-[#0A0A0A]/80 backdrop-blur-sm border border-white/5 p-10 rounded-2xl mb-8 shadow-lg shadow-black/50 hover:border-[#C5A358]/20 transition-colors duration-500">
              <h3 className="text-2xl font-light text-white mb-8">Contact <span className="italic serif font-semibold text-[#C5A358]">Information</span></h3>
              <ul className="space-y-8">
                <li className="flex items-start gap-5 group">
                  <div className="p-3 bg-[#111] rounded-xl border border-white/10 text-[#C5A358] group-hover:scale-110 group-hover:border-[#C5A358]/50 group-hover:shadow-[0_0_15px_rgba(197,163,88,0.2)] transition-all duration-300">
                    <Mail size={22} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white uppercase tracking-widest mb-1">Email Us</p>
                    <p className="text-sm text-gray-400">support@sarmaya.com<br/>investors@sarmaya.com</p>
                  </div>
                </li>
                <li className="flex items-start gap-5 group">
                  <div className="p-3 bg-[#111] rounded-xl border border-white/10 text-[#C5A358] group-hover:scale-110 group-hover:border-[#C5A358]/50 group-hover:shadow-[0_0_15px_rgba(197,163,88,0.2)] transition-all duration-300">
                    <MessageSquare size={22} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white uppercase tracking-widest mb-1">Live Chat</p>
                    <p className="text-sm text-gray-400">Available Mon-Fri, 9am - 6pm (PKT)</p>
                  </div>
                </li>
                <li className="flex items-start gap-5 group">
                  <div className="p-3 bg-[#111] rounded-xl border border-white/10 text-[#C5A358] group-hover:scale-110 group-hover:border-[#C5A358]/50 group-hover:shadow-[0_0_15px_rgba(197,163,88,0.2)] transition-all duration-300">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white uppercase tracking-widest mb-1">Office</p>
                    <p className="text-sm text-gray-400">Innovation Hub, Sector F-8<br/>Islamabad, Pakistan</p>
                  </div>
                </li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          >
            <div className="bg-[#0A0A0A]/80 backdrop-blur-sm border border-white/5 p-10 rounded-2xl shadow-lg shadow-black/50 hover:border-[#C5A358]/20 transition-colors duration-500 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#C5A358]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              
              {submitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-16 text-center relative z-10"
                >
                  <div className="w-20 h-20 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.15)]">
                    <Send size={28} />
                  </div>
                  <h3 className="text-2xl font-light text-white mb-3">Message <span className="italic serif font-semibold text-[#C5A358]">Sent</span></h3>
                  <p className="text-gray-400 mb-8 max-w-sm mx-auto">Thank you for reaching out. A member of our team will get back to you within 24 hours.</p>
                  <Button variant="outline" onClick={() => setSubmitted(false)} className="uppercase tracking-widest text-xs">Send Another Message</Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">First Name</label>
                      <input required type="text" className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-[#C5A358] focus:bg-[#151515] hover:border-white/20 transition-all" />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">Last Name</label>
                      <input required type="text" className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-[#C5A358] focus:bg-[#151515] hover:border-white/20 transition-all" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">Email Address</label>
                    <input required type="email" className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-[#C5A358] focus:bg-[#151515] hover:border-white/20 transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">Subject</label>
                    <select className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-[#C5A358] focus:bg-[#151515] hover:border-white/20 transition-all appearance-none cursor-pointer">
                      <option>General Inquiry</option>
                      <option>Investment Support</option>
                      <option>Campaign Verification</option>
                      <option>Partnerships</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">Message</label>
                    <textarea required rows={4} className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-[#C5A358] focus:bg-[#151515] hover:border-white/20 transition-all resize-none"></textarea>
                  </div>
                  <Button type="submit" size="lg" className="w-full mt-2 uppercase tracking-widest text-sm shadow-lg shadow-[#C5A358]/10" disabled={isSubmitting}>
                    {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : 'Send Message'}
                  </Button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
