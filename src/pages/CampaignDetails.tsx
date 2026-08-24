import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockCampaigns, mockUsers } from '../data/mockData';
import { Button } from '../components/ui/Button';
import { ProgressBar } from '../components/ui/ProgressBar';
import { Badge } from '../components/ui/Badge';
import { calculateProgress, formatCurrency, formatPercentage } from '../lib/utils';
import { MapPin, Users, Clock, Share2, Heart, ShieldCheck, FileText, Activity, Loader2, Video } from 'lucide-react';
import { differenceInDays, parseISO, format } from 'date-fns';
import { CheckoutModal } from '../components/CheckoutModal';
import { db } from '../lib/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { motion } from 'motion/react';
import { AnimatedNumber } from '../components/ui/AnimatedNumber';

export const CampaignDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [campaign, setCampaign] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'story' | 'team' | 'documents' | 'financials' | 'updates'>('story');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    const fetchCampaign = async () => {
      setLoading(true);
      // Try to find in mock data first
      const mockCamp = mockCampaigns.find(c => c.id === id);
      if (mockCamp) {
        setCampaign(mockCamp);
        setSelectedImage(mockCamp.imageUrl);
        setLoading(false);
        return;
      }

      // If not in mock data, fetch from Firestore
      try {
        if (id) {
          const docRef = doc(db, 'campaigns', id);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            const data = { id: docSnap.id, ...docSnap.data() } as any;
            setCampaign(data);
            setSelectedImage(data.imageUrl);
          }
        }
      } catch (error) {
        console.error("Error fetching campaign:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCampaign();
  }, [id]);

  if (loading) {
    return (
      <div className="pt-32 flex justify-center pb-[50vh]">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-t-2 border-r-2 border-[#C5A358] rounded-full"
        />
      </div>
    );
  }

  if (!campaign) {
    return <div className="pt-32 text-center text-2xl font-bold">Campaign not found</div>;
  }

  const creator = mockUsers.find(u => u.id === campaign.creatorId);
  const progress = calculateProgress(campaign.raisedAmount || 0, campaign.targetAmount);
  const daysRemaining = campaign.endDate ? Math.max(0, differenceInDays(parseISO(campaign.endDate), new Date())) : 30;
  const isInvestment = campaign.type === 'equity' || campaign.type === 'investment';
  const derivedValuation = campaign.valuation || (campaign.targetAmount / ((campaign.equityOffered || 1) / 100));

  return (
    <div className="pt-24 pb-20 min-h-screen bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title & Meta Header */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <Badge className="bg-white/5 border-white/10 text-gray-300 py-1">{campaign.category}</Badge>
            {isInvestment && (
              <Badge variant="info" className="py-1">Equity Investment</Badge>
            )}
            <div className="flex items-center text-[10px] text-gray-500 font-bold uppercase tracking-widest ml-2">
              <MapPin size={14} className="text-[#C5A358] mr-1" />
              {campaign.location ? `${campaign.location.city}, ${campaign.location.province}` : 'Pakistan'}
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white leading-tight mb-4">
            {campaign.title}
          </h1>
          <p className="text-lg text-gray-400 max-w-3xl">
            {campaign.shortDescription}
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Column (Image & Content) */}
          <div className="lg:col-span-2">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl overflow-hidden mb-4 bg-[#0A0A0A] aspect-video border border-white/5 relative group"
            >
              <img 
                src={selectedImage || campaign.imageUrl} 
                alt={campaign.title}
                className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </motion.div>

            {/* Thumbnail Gallery */}
            {campaign.images && campaign.images.length > 1 && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide"
              >
                {campaign.images.map((img: string, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                      (selectedImage || campaign.imageUrl) === img 
                        ? 'border-[#C5A358] grayscale-0 opacity-100' 
                        : 'border-transparent grayscale opacity-50 hover:opacity-100 hover:grayscale-0'
                    }`}
                  >
                    <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </motion.div>
            )}

            {/* Creator Info */}
            <div className="flex items-center gap-4 p-4 border border-white/5 rounded-xl mb-8 bg-[#0A0A0A]">
              <img 
                src={creator?.avatarUrl} 
                alt={creator?.name}
                className="w-12 h-12 rounded border border-white/10 object-cover grayscale"
              />
              <div className="flex-1">
                <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Campaign Creator</div>
                <div className="font-semibold text-white flex items-center gap-2 text-sm">
                  {isInvestment ? campaign.companyName : creator?.name}
                  {creator?.isVerified && <ShieldCheck size={14} className="text-emerald-500" />}
                </div>
              </div>
              <Button variant="outline" size="sm" className="text-xs">Contact</Button>
            </div>

            {/* Tabs */}
            <div className="flex gap-8 border-b border-white/10 mb-8 overflow-x-auto scrollbar-hide">
              <button 
                onClick={() => setActiveTab('story')}
                className={`pb-4 text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-colors relative ${activeTab === 'story' ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}
              >
                Story
                {activeTab === 'story' && <div className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-[#C5A358]"></div>}
              </button>
              {campaign.teamBackground && (
                <button 
                  onClick={() => setActiveTab('team')}
                  className={`pb-4 text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-colors relative ${activeTab === 'team' ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}
                >
                  Team
                  {activeTab === 'team' && <div className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-[#C5A358]"></div>}
                </button>
              )}
              {isInvestment && (
                <>
                  <button 
                    onClick={() => setActiveTab('financials')}
                    className={`pb-4 text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-colors relative ${activeTab === 'financials' ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}
                  >
                    Financials
                    {activeTab === 'financials' && <div className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-[#C5A358]"></div>}
                  </button>
                </>
              )}
              {(campaign.pitchDeckUrl || campaign.videoUrl || activeTab === 'documents' || isInvestment) && (
                <button 
                  onClick={() => setActiveTab('documents')}
                  className={`pb-4 text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-colors relative ${activeTab === 'documents' ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}
                >
                  Documents
                  {activeTab === 'documents' && <div className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-[#C5A358]"></div>}
                </button>
              )}
              <button 
                onClick={() => setActiveTab('updates')}
                className={`pb-4 text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-colors relative ${activeTab === 'updates' ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}
              >
                Updates (0)
                {activeTab === 'updates' && <div className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-[#C5A358]"></div>}
              </button>
            </div>

            {/* Tab Content */}
            <div className="max-w-none text-gray-300">
              {activeTab === 'story' && (
                <div>
                  <p className="whitespace-pre-wrap text-base leading-relaxed text-gray-400">{campaign.fullDescription || campaign.longDescription || campaign.description}</p>
                </div>
              )}
              {activeTab === 'team' && campaign.teamBackground && (
                <div>
                  <h3 className="text-xl font-light text-white mb-6">Team Background</h3>
                  <p className="whitespace-pre-wrap text-base leading-relaxed text-gray-400">{campaign.teamBackground}</p>
                </div>
              )}
              {activeTab === 'documents' && (
                <div className="space-y-4">
                  <h3 className="text-xl font-light text-white mb-6">Project Documents & Media</h3>
                  {campaign.pitchDeckUrl && (
                    <a href={campaign.pitchDeckUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-[#0a0a0a] hover:bg-[#111] transition-colors">
                      <div className="p-3 bg-blue-500/10 text-blue-400 rounded-lg">
                        <FileText size={24} />
                      </div>
                      <div>
                        <div className="text-white font-semibold">Pitch Deck</div>
                        <div className="text-xs text-gray-500">View presentation</div>
                      </div>
                    </a>
                  )}
                  {campaign.videoUrl && (
                    <a href={campaign.videoUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-[#0a0a0a] hover:bg-[#111] transition-colors">
                      <div className="p-3 bg-red-500/10 text-red-400 rounded-lg">
                        <Video size={24} />
                      </div>
                      <div>
                        <div className="text-white font-semibold">Promotional Video</div>
                        <div className="text-xs text-gray-500">Watch on external site</div>
                      </div>
                    </a>
                  )}
                  {!campaign.pitchDeckUrl && !campaign.videoUrl && (
                    <div className="text-gray-500 text-sm italic py-8 text-center border border-white/5 rounded-xl bg-[#0a0a0a]">No external documents or media provided.</div>
                  )}
                </div>
              )}
              {activeTab === 'financials' && isInvestment && (
                <div className="bg-[#0A0A0A] p-6 rounded-xl border border-white/5">
                  <h3 className="text-lg font-light text-white mb-6">Investment Overview</h3>
                  <div className="grid grid-cols-2 gap-6 mb-6">
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-2">Pre-money Valuation</div>
                      <div className="text-xl font-mono text-white">{formatCurrency(derivedValuation || 0)}</div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-2">Equity Offered</div>
                      <div className="text-xl font-mono text-white">{formatPercentage(campaign.equityOffered || 0)}</div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-2">Minimum Investment</div>
                      <div className="text-xl font-mono text-white">{formatCurrency(campaign.minimumInvestment || 0)}</div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-2">Company Stage</div>
                      <div className="text-base text-white">{campaign.stage || 'Seed'}</div>
                    </div>
                  </div>
                  <div className="pt-6 border-t border-white/5">
                    <h4 className="font-semibold text-white mb-2 flex items-center gap-2 text-sm">
                      <Activity className="text-red-500" size={16} />
                      Risk Disclosures
                    </h4>
                    <p className="text-xs text-gray-500 leading-relaxed italic">{campaign.risks || 'Standard investment risks apply.'}</p>
                  </div>
                </div>
              )}
              {activeTab === 'documents' && (
                <div className="space-y-4">
                  <a href="#" className="flex items-center gap-4 p-4 border border-white/5 bg-[#0A0A0A] rounded-xl hover:border-[#C5A358]/30 transition-colors group">
                    <div className="bg-white/5 p-3 rounded border border-white/10 text-gray-400 group-hover:text-[#C5A358] transition-colors">
                      <FileText size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-white text-sm mb-1">Pitch Deck</div>
                      <div className="text-[10px] uppercase tracking-widest text-gray-500">PDF Document (2.4 MB)</div>
                    </div>
                  </a>
                  <a href="#" className="flex items-center gap-4 p-4 border border-white/5 bg-[#0A0A0A] rounded-xl hover:border-[#C5A358]/30 transition-colors group">
                    <div className="bg-white/5 p-3 rounded border border-white/10 text-gray-400 group-hover:text-[#C5A358] transition-colors">
                      <FileText size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-white text-sm mb-1">Financial Projections 2026-2028</div>
                      <div className="text-[10px] uppercase tracking-widest text-gray-500">Spreadsheet (1.1 MB)</div>
                    </div>
                  </a>
                </div>
              )}
              {activeTab === 'updates' && (
                <div className="text-center py-12 bg-[#0A0A0A] rounded-xl border border-white/5">
                  <p className="text-gray-500 text-sm">No updates have been posted yet.</p>
                </div>
              )}
            </div>

          </div>

          {/* Right Column (Sidebar) */}
          <div className="lg:col-span-1 relative">
            <div className="sticky top-24 bg-[#0A0A0A] border border-white/10 p-8 flex flex-col justify-between">
              
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-6">
                   <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                   <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                     {isInvestment ? 'Investment Opportunity' : 'Live Campaign'}
                   </span>
                </div>
                <div className="mb-2">
                  <span className="text-3xl font-mono text-white tracking-tight">
                    <AnimatedNumber value={campaign.raisedAmount || 0} format={(v) => formatCurrency(v)} />
                  </span>
                </div>
                <div className="text-xs text-gray-500 mb-4">
                  raised of {formatCurrency(campaign.targetAmount || 0)} goal
                </div>
                <ProgressBar progress={progress} className="mb-2" />
                <div className="flex justify-between text-xs font-bold text-[#C5A358] mt-2">
                  <span><AnimatedNumber value={progress} format={(v) => `${v}`} />% funded</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 py-6 border-t border-b border-white/5 mb-8">
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-2">
                    {isInvestment ? 'Investors' : 'Supporters'}
                  </div>
                  <div className="text-xl font-light text-white">
                    <AnimatedNumber value={campaign.supportersCount} />
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-2">
                    Time Left
                  </div>
                  <div className="text-xl font-light text-white">{daysRemaining} days</div>
                </div>
              </div>

              {isInvestment && (
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-xs uppercase tracking-widest font-bold">Minimum Invest</span>
                    <span className="text-white text-sm font-mono">{formatCurrency(campaign.minimumInvestment)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-xs uppercase tracking-widest font-bold">Equity</span>
                    <span className="text-[#C5A358] text-sm font-semibold">{formatPercentage(campaign.equityOffered)}</span>
                  </div>
                </div>
              )}

              <Button 
                size="lg" 
                fullWidth 
                className="py-4 text-sm uppercase tracking-widest mb-4"
                onClick={() => setIsCheckoutOpen(true)}
              >
                {isInvestment ? 'Review & Invest' : 'Back this Project'}
              </Button>
              
              <div className="flex gap-2">
                <Button variant="outline" fullWidth className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest py-3">
                  <Heart size={14} /> Save
                </Button>
                <Button variant="outline" fullWidth className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest py-3">
                  <Share2 size={14} /> Share
                </Button>
              </div>

              {isInvestment && (
                <div className="p-4 bg-black/40 rounded border border-white/5 mt-8">
                  <p className="text-[10px] text-gray-500 leading-relaxed mb-0 uppercase tracking-widest font-bold">Risk Disclosure</p>
                  <p className="text-[11px] text-gray-400 leading-relaxed italic mt-1">
                    Startup investments carry high risk. Please review all legal documents before committing capital.
                  </p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
      
      <CheckoutModal 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
        campaign={campaign} 
      />
    </div>
  );
};
