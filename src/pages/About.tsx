import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { ArrowRight, Globe, Users, ShieldCheck, TrendingUp } from 'lucide-react';

export const About = () => {
  return (
    <div className="pt-32 pb-20 min-h-screen bg-[#050505]">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative mb-24">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[300px] bg-[radial-gradient(circle_at_center,_rgba(197,163,88,0.15)_0%,_transparent_60%)] -z-10 blur-3xl"></div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#111] border border-[#C5A358]/20 text-[#C5A358] text-xs font-bold rounded uppercase tracking-widest mb-6 shadow-[0_0_15px_rgba(197,163,88,0.1)]">
            Our Story
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-light text-white mb-6 tracking-tight drop-shadow-2xl">
            About <span className="italic serif font-semibold text-[#C5A358]">Sarmáya.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Sarmáya is Pakistan's premier unified crowdfunding and investment platform. We are dedicated to empowering innovators, visionary founders, and impactful social causes by bridging the gap between brilliant ideas and the capital needed to realize them.
          </p>
        </motion.div>
      </div>

      {/* The Vision Section */}
      <div className="bg-[#080808] border-y border-white/5 py-24 mb-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className="text-3xl md:text-4xl font-light text-white mb-6">
                Redefining <span className="italic serif font-semibold text-[#C5A358]">Investment</span>
              </h2>
              <div className="space-y-6 text-gray-400 leading-relaxed text-sm md:text-base">
                <p>
                  Historically, access to venture capital and early-stage funding has been restricted to a privileged few. Founders struggled to find backers, while everyday individuals lacked the avenues to invest in high-growth startups or reliably support community projects.
                </p>
                <p>
                  Sarmáya was built to shatter these barriers. We provide a transparent, secure, and intuitive ecosystem where anyone can become an investor, and any visionary can pitch their idea to the world.
                </p>
                <p>
                  From equity crowdfunding for tech startups to community-driven donations for social enterprises, we are creating a new financial paradigm centered on trust, technology, and mutual growth.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="relative aspect-square md:aspect-auto md:h-[450px] min-h-[400px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black"
            >
              <img 
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32d7?q=80&w=2532&auto=format&fit=crop" 
                alt="Business meeting" 
                className="absolute inset-0 w-full h-full object-cover grayscale opacity-70 hover:grayscale-0 hover:opacity-100 hover:scale-105 transition-all duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent opacity-80 pointer-events-none"></div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Core Values */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-light text-white mb-4">Our <span className="italic serif font-semibold text-[#C5A358]">Pillars</span></h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-sm md:text-base">The foundational principles that guide every decision we make.</p>
          </motion.div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: <Globe className="text-[#C5A358]" />,
              title: "Democratized Access",
              desc: "Breaking down financial barriers to ensure capital flows to the best ideas, regardless of geography or background."
            },
            {
              icon: <ShieldCheck className="text-[#C5A358]" />,
              title: "Trust & Security",
              desc: "Rigorous vetting, regulatory compliance, and bank-grade security protocols protect every transaction."
            },
            {
              icon: <TrendingUp className="text-[#C5A358]" />,
              title: "Sustainable Growth",
              desc: "Focusing on long-term value creation for founders and investors through strategic capital deployment."
            },
            {
              icon: <Users className="text-[#C5A358]" />,
              title: "Community First",
              desc: "Whether it's $100 or $100,000, we believe collective participation builds the strongest ecosystems."
            }
          ].map((value, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#0A0A0A]/80 backdrop-blur-sm border border-white/5 p-8 rounded-2xl hover:border-[#C5A358]/30 transition-all duration-500 group relative overflow-hidden shadow-lg shadow-black/50"
            >
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#C5A358]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              <div className="w-12 h-12 rounded-full bg-[#111] border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-[#C5A358]/50 group-hover:shadow-[0_0_15px_rgba(197,163,88,0.2)] transition-all duration-500 relative z-10">
                {value.icon}
              </div>
              <h3 className="text-white font-semibold mb-3 relative z-10">{value.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed relative z-10">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-[#111111] border border-[#C5A358]/20 p-10 md:p-16 rounded-2xl text-center relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] shadow-[#C5A358]/5"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[250px] bg-[radial-gradient(circle_at_top_center,_rgba(197,163,88,0.1)_0%,_transparent_70%)] pointer-events-none"></div>
          <h2 className="text-3xl md:text-4xl font-light text-white mb-4 relative z-10">Ready to shape the <span className="italic serif font-semibold text-[#C5A358]">future?</span></h2>
          <p className="text-gray-400 mb-10 max-w-xl mx-auto text-sm md:text-base relative z-10 leading-relaxed">
            Join thousands of visionary investors and founders who are already building the next generation of innovative companies on Sarmáya.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
            <Link to="/discover">
              <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-sm uppercase tracking-widest shadow-lg shadow-[#C5A358]/10">
                Explore Campaigns
              </Button>
            </Link>
            <Link to="/create-campaign">
              <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-sm uppercase tracking-widest group border-white/20 hover:bg-white/5 hover:border-white/40">
                Start a Campaign <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
