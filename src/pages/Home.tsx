import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { CampaignCard } from '../components/CampaignCard';
import { HowItWorks } from '../components/HowItWorks';
import { SuccessStories } from '../components/SuccessStories';
import { mockCampaigns } from '../data/mockData';
import { ArrowRight, ShieldCheck, TrendingUp, HeartHandshake } from 'lucide-react';
import { motion } from 'motion/react';
import { AnimatedNumber } from '../components/ui/AnimatedNumber';
import { EcosystemBackground } from '../components/EcosystemBackground';
import { PinnedCinematicSection } from '../components/PinnedCinematicSection';
import { CardEscapeWrapper } from '../components/CardEscapeWrapper';
import { HeroText } from '../components/HeroText';
import { WarpTransition } from '../components/WarpTransition';

export const Home = () => {
  const featuredCampaigns = mockCampaigns.slice(0, 3);
  const startupCampaigns = mockCampaigns.filter(c => c.type === 'investment').slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen bg-[#050505] relative">
      <EcosystemBackground />
      
      {/* Cinematic Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-[#050505] -z-10"></div>
        {/* Subtle radial gradients for cinematic feel */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#C5A358]/10 via-[#050505]/80 to-[#050505] -z-10"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-[1200px] bg-[radial-gradient(circle_at_top_center,_rgba(197,163,88,0.15)_0%,_transparent_60%)] opacity-60 -z-10 blur-3xl"></div>
        
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=2574&auto=format&fit=crop')] bg-cover bg-center opacity-[0.02] -z-10 mix-blend-screen grayscale"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#111] border border-[#C5A358]/20 text-[#C5A358] text-xs font-bold rounded uppercase tracking-widest mb-6 shadow-[0_0_15px_rgba(197,163,88,0.1)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C5A358] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C5A358]"></span>
              </span>
              Now live in Pakistan
            </div>
            <HeroText />
            <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl leading-relaxed">
              The premier platform connecting ambitious founders and community leaders with the capital they need to grow. Invest in startups, support causes, and fuel innovation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/discover">
                <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-sm uppercase tracking-widest">
                  Explore Campaigns
                </Button>
              </Link>
              <Link to="/create-campaign">
                <Button variant="outline" size="lg" className="w-full sm:w-auto h-14 px-8 text-sm uppercase tracking-widest">
                  Start a Campaign
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <PinnedCinematicSection />

      {/* Interactive Numbers / Stats Section */}
      <section className="py-16 bg-[#080808] border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,transparent,rgba(197,163,88,0.03),transparent)] -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex flex-col items-center p-4"
            >
              <div className="text-4xl md:text-5xl font-light text-white mb-2 tracking-tighter">
                <AnimatedNumber value={25000000} format={(v) => `PKR ${(v / 1000000).toFixed(1)}M+`} />
              </div>
              <p className="text-gray-500 text-xs uppercase tracking-widest font-bold">Total Raised</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col items-center p-4"
            >
              <div className="text-4xl md:text-5xl font-light text-white mb-2 tracking-tighter">
                <AnimatedNumber value={10000} format={(v) => `${(v / 1000).toFixed(0)}k+`} />
              </div>
              <p className="text-gray-500 text-xs uppercase tracking-widest font-bold">Active Backers</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col items-center p-4"
            >
              <div className="text-4xl md:text-5xl font-light text-white mb-2 tracking-tighter">
                <AnimatedNumber value={500} format={(v) => `${v}+`} />
              </div>
              <p className="text-gray-500 text-xs uppercase tracking-widest font-bold">Funded Projects</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats / Features Strip */}
      <section className="py-12 bg-[#0A0A0A] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="flex flex-col items-center p-4">
              <div className="p-4 rounded-2xl mb-4 border border-white/5 bg-white/5">
                <ShieldCheck className="h-8 w-8 text-[#C5A358]" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2 tracking-tight">Verified Trust</h3>
              <p className="text-gray-500 text-sm">Every campaign and startup undergoes strict KYC and document verification.</p>
            </div>
            <div className="flex flex-col items-center p-4">
              <div className="p-4 rounded-2xl mb-4 border border-white/5 bg-white/5">
                <TrendingUp className="h-8 w-8 text-[#C5A358]" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2 tracking-tight">Equity Investing</h3>
              <p className="text-gray-500 text-sm">Become a shareholder in promising Pakistani startups from as little as PKR 50,000.</p>
            </div>
            <div className="flex flex-col items-center p-4">
              <div className="p-4 rounded-2xl mb-4 border border-white/5 bg-white/5">
                <HeartHandshake className="h-8 w-8 text-[#C5A358]" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2 tracking-tight">Social Impact</h3>
              <p className="text-gray-500 text-sm">Fund community projects, education, and healthcare initiatives with 0% platform fee.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <WarpTransition>
        <HowItWorks />
      </WarpTransition>

      {/* Featured Campaigns */}
      <section className="py-24 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-between items-end mb-12"
          >
            <div>
              <h2 className="text-3xl font-light text-white mb-2">Featured <span className="italic serif font-semibold">Projects</span></h2>
              <p className="text-gray-500 text-sm">Discover projects that are making waves right now.</p>
            </div>
            <Link to="/discover" className="hidden sm:flex items-center gap-2 text-[#C5A358] text-xs font-bold uppercase tracking-widest hover:text-[#A68946] transition-colors">
              View all <ArrowRight size={16} />
            </Link>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCampaigns.map((campaign, index) => (
              <motion.div
                key={campaign.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <CampaignCard campaign={campaign} />
              </motion.div>
            ))}
          </div>
          
          <div className="mt-8 sm:hidden flex justify-center">
            <Link to="/discover" className="w-full">
              <Button variant="outline" className="w-full text-xs uppercase tracking-widest">View all projects</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <WarpTransition>
        <SuccessStories />
      </WarpTransition>

      {/* Startup Investment Section */}
      <section className="py-24 bg-[#050505] relative overflow-hidden">
        {/* Soft background light */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-[radial-gradient(circle_at_top_center,_rgba(197,163,88,0.05)_0%,_transparent_70%)] -z-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-between items-end mb-12"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#111111] border border-white/10 text-gray-400 text-[10px] font-bold mb-4 uppercase tracking-widest">
                Equity Crowdfunding
              </div>
              <h2 className="text-3xl font-light text-white mb-2">Invest in <span className="italic serif font-semibold">Startups</span></h2>
              <p className="text-gray-500 text-sm max-w-2xl">Back ambitious founders building the next big thing. Review pitch decks, analyze financials, and own a piece of the future.</p>
            </div>
            <Link to="/discover" className="hidden sm:flex items-center gap-2 text-[#C5A358] text-xs font-bold uppercase tracking-widest hover:text-[#A68946] transition-colors">
              View opportunities <ArrowRight size={16} />
            </Link>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {startupCampaigns.map((campaign, index) => {
              const card = (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  <CampaignCard campaign={campaign} />
                </motion.div>
              );

              if (index === 1) {
                return <CardEscapeWrapper key={campaign.id}>{card}</CardEscapeWrapper>;
              }
              
              return <React.Fragment key={campaign.id}>{card}</React.Fragment>;
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#111111] relative overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-5 mix-blend-overlay grayscale"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-light text-white mb-6">Ready to bring your idea to <span className="italic serif font-semibold text-[#C5A358]">life?</span></h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            Whether you are raising seed capital for your tech startup or funding a local school, we provide the tools, compliance, and reach you need.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="h-14 px-8 text-sm uppercase tracking-widest">
              Start Your Campaign
            </Button>
            <Button variant="outline" size="lg" className="h-14 px-8 text-sm uppercase tracking-widest border-white/20 text-white">
              Read the Guidelines
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
