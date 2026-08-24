import React from 'react';
import { motion } from 'motion/react';
import { Rocket, PiggyBank, HeartHandshake, UploadCloud, FileCheck, Landmark, Search, ShieldCheck, TrendingUp, HandHeart } from 'lucide-react';

export const HowItWorks = () => {
  const steps = [
    {
      role: 'Founders',
      icon: <Rocket className="w-6 h-6 text-[#C5A358]" />,
      color: 'from-[#C5A358]/20 to-transparent',
      items: [
        { title: 'Create Campaign', desc: 'Upload your pitch deck, business plan, and set a funding goal.', icon: <UploadCloud size={20} /> },
        { title: 'Verification', desc: 'Our team reviews your application to ensure compliance and quality.', icon: <FileCheck size={20} /> },
        { title: 'Raise Capital', desc: 'Connect with investors and receive funds directly to your account.', icon: <Landmark size={20} /> }
      ]
    },
    {
      role: 'Investors',
      icon: <PiggyBank className="w-6 h-6 text-emerald-500" />,
      color: 'from-emerald-500/20 to-transparent',
      items: [
        { title: 'Discover', desc: 'Browse vetted startups with high growth potential across Pakistan.', icon: <Search size={20} /> },
        { title: 'Commit Capital', desc: 'Review financials and securely invest via our integrated gateways.', icon: <ShieldCheck size={20} /> },
        { title: 'Track Portfolio', desc: 'Monitor your equity investments and growth through your dashboard.', icon: <TrendingUp size={20} /> }
      ]
    },
    {
      role: 'Donors',
      icon: <HeartHandshake className="w-6 h-6 text-blue-500" />,
      color: 'from-blue-500/20 to-transparent',
      items: [
        { title: 'Find Causes', desc: 'Explore philanthropic campaigns and social impact projects.', icon: <Search size={20} /> },
        { title: 'Donate Securely', desc: 'Contribute any amount securely to make an immediate impact.', icon: <HandHeart size={20} /> },
        { title: 'See the Impact', desc: 'Get updates from campaign organizers on how your funds were used.', icon: <TrendingUp size={20} /> }
      ]
    }
  ];

  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-light text-white mb-4">
              How It <span className="italic serif font-semibold">Works</span>
            </h2>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed">
              Sarmaya bridges the gap between visionary founders, strategic investors, and generous donors. 
              Our unified platform provides a seamless experience for everyone.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((section, idx) => (
            <motion.div
              key={section.role}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="relative p-6 rounded-2xl bg-[#0a0a0a] border border-white/5 overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-b ${section.color} opacity-20`} />
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-8 pb-4 border-b border-white/5">
                  <div className="p-3 bg-[#111] rounded-xl border border-white/10">
                    {section.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white">For {section.role}</h3>
                </div>

                <ul className="space-y-6">
                  {section.items.map((item, i) => (
                    <li key={i} className="flex gap-4">
                      <div className="flex-shrink-0 mt-1 text-gray-500">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-white mb-1">{item.title}</h4>
                        <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
