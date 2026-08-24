import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CampaignCard } from '../components/CampaignCard';
import { mockCampaigns } from '../data/mockData';
import { Search, Filter, MapPin, Loader2 } from 'lucide-react';
import { CampaignCategory, CampaignType } from '../types';
import { db } from '../lib/firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { motion, AnimatePresence } from 'motion/react';

export const Discover = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  
  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [selectedType, setSelectedType] = useState<CampaignType | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<CampaignCategory | 'all'>('all');
  const [campaigns, setCampaigns] = useState<any[]>(mockCampaigns);
  const [loading, setLoading] = useState(true);

  // Sync state when URL params change
  useEffect(() => {
    const q = searchParams.get('q');
    if (q !== null) {
      setSearchTerm(q);
    }
  }, [searchParams]);

  // Update URL params when search term changes
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchTerm(val);
    
    if (val) {
      setSearchParams({ q: val });
    } else {
      setSearchParams({});
    }
  };

  useEffect(() => {
    const fetchCampaigns = async () => {
      setLoading(true);
      try {
        const q = query(collection(db, 'campaigns'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const liveCampaigns = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        
        // Combine live campaigns with mock campaigns for demo filler
        setCampaigns([...liveCampaigns, ...mockCampaigns]);
      } catch (error) {
        console.error("Error fetching campaigns:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCampaigns();
  }, []);

  const categories: CampaignCategory[] = [
    'Startups', 'Small Businesses', 'Education', 'Healthcare', 
    'Emergency', 'Community Development', 'Social Impact', 
    'Technology', 'Agriculture', 'Women Entrepreneurship'
  ];

  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (campaign.shortDescription || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'all' || campaign.type === selectedType;
    const matchesCategory = selectedCategory === 'all' || campaign.category === selectedCategory;
    
    return matchesSearch && matchesType && matchesCategory;
  });

  return (
    <div className="pt-24 pb-20 min-h-screen bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-light text-white mb-2">Discover <span className="italic serif font-semibold">Campaigns</span></h1>
          <p className="text-sm text-gray-400 max-w-2xl">
            Find and support the projects that matter to you. From high-growth startups to community initiatives.
          </p>
        </div>

        {/* Filters and Search */}
        <div className="bg-[#0A0A0A] p-4 rounded-xl border border-white/5 mb-10">
          <div className="flex flex-col lg:flex-row gap-4">
            
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 h-4 w-4" />
              <input 
                type="text" 
                placeholder="Search campaigns, startups, or causes..."
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-white/10 bg-[#0F0F0F] text-white placeholder-gray-600 focus:border-[#C5A358] focus:ring-1 focus:ring-[#C5A358] transition-all outline-none text-sm"
                value={searchTerm}
                onChange={handleSearchChange}
              />
            </div>

            {/* Type Filter */}
            <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
              <select 
                className="px-4 py-3 rounded-lg border border-white/10 bg-[#0F0F0F] text-gray-300 focus:border-[#C5A358] focus:ring-1 focus:ring-[#C5A358] outline-none appearance-none cursor-pointer min-w-[160px] text-sm"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value as any)}
              >
                <option value="all">All Types</option>
                <option value="donation">Donations</option>
                <option value="reward">Rewards/Projects</option>
                <option value="investment">Startup Equity</option>
              </select>

              {/* Category Filter */}
              <select 
                className="px-4 py-3 rounded-lg border border-white/10 bg-[#0F0F0F] text-gray-300 focus:border-[#C5A358] focus:ring-1 focus:ring-[#C5A358] outline-none appearance-none cursor-pointer min-w-[200px] text-sm"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as any)}
              >
                <option value="all">All Categories</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>

              <button className="flex items-center gap-2 px-4 py-3 rounded-lg border border-white/10 bg-[#0F0F0F] text-gray-300 hover:bg-white/5 transition-colors whitespace-nowrap text-sm">
                <MapPin size={16} className="text-[#C5A358]" />
                Balochistan
              </button>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="mb-6 flex justify-between items-center">
          <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">
            Showing <span className="text-white">{filteredCampaigns.length}</span> results
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-32">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              className="w-12 h-12 border-t-2 border-r-2 border-[#C5A358] rounded-full"
            />
          </div>
        ) : filteredCampaigns.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredCampaigns.map((campaign, index) => (
                <motion.div
                  key={campaign.id}
                  layout
                  initial={{ opacity: 0, y: 30, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, delay: Math.min(index * 0.08, 1), ease: [0.16, 1, 0.3, 1] }}
                >
                  <CampaignCard campaign={campaign} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-20 bg-[#0A0A0A] rounded-xl border border-white/5">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 mb-4 border border-white/10">
              <Search className="h-6 w-6 text-gray-500" />
            </div>
            <h3 className="text-xl font-light text-white mb-2">No campaigns found</h3>
            <p className="text-gray-500 text-sm max-w-md mx-auto">
              We couldn't find any campaigns matching your search criteria. Try adjusting your filters or search term.
            </p>
            <button 
              onClick={() => { setSearchTerm(''); setSelectedType('all'); setSelectedCategory('all'); }}
              className="mt-6 text-[#C5A358] text-xs font-bold uppercase tracking-widest hover:text-[#A68946]"
            >
              Clear all filters
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
