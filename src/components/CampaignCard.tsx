import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Campaign } from '../types';
import { calculateProgress, formatCurrency } from '../lib/utils';
import { ProgressBar } from './ui/ProgressBar';
import { Badge } from './ui/Badge';
import { MapPin, Users, Clock } from 'lucide-react';
import { differenceInDays, parseISO } from 'date-fns';
import { motion } from 'motion/react';

interface CampaignCardProps {
  campaign: Campaign;
}

export const CampaignCard: React.FC<CampaignCardProps> = ({ campaign }) => {
  const progress = calculateProgress(campaign.raisedAmount, campaign.targetAmount);
  const daysRemaining = Math.max(0, differenceInDays(parseISO(campaign.endDate), new Date()));
  
  const isInvestment = campaign.type === 'investment';
  
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !glowRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    glowRef.current.style.setProperty('--mouse-x', `${x}px`);
    glowRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="relative rounded-xl bg-[#080808]/80 h-full group/card"
    >
      {/* Subtle cursor glow effect (Desktop only via CSS) */}
      <div 
        ref={glowRef}
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-300 md:block hidden z-20 group-hover/card:opacity-100"
        style={{
          background: `radial-gradient(600px circle at var(--mouse-x, 0) var(--mouse-y, 0), rgba(197,163,88,0.06), transparent 40%)`,
        }}
      />
      
      <Link to={`/campaign/${campaign.id}`} className="group flex flex-col bg-transparent rounded-xl border border-white/5 overflow-hidden hover:border-[#C5A358]/30 transition-all duration-300 shadow-lg shadow-black hover:shadow-[#C5A358]/5 relative h-full">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#050505] opacity-50 z-0 pointer-events-none"></div>
        <div className="relative h-48 overflow-hidden bg-[#0A0A0A] z-10">
          <img 
            src={campaign.imageUrl} 
            alt={campaign.title}
            className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700 ease-out"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300"></div>
          
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-[2px]">
            <span className="text-white text-sm font-semibold tracking-widest uppercase border border-white/20 px-4 py-2 rounded-full bg-black/40">View Campaign</span>
          </div>

          <div className="absolute top-3 right-3 flex gap-2">
            {isInvestment && (
              <Badge variant="info" className="shadow-sm border-none bg-blue-500/20 text-blue-400 backdrop-blur-md">
                Investment
              </Badge>
            )}
            <Badge className="bg-black/80 backdrop-blur-md text-gray-300 border-white/10 shadow-sm">
              {campaign.category}
            </Badge>
          </div>
        </div>
        
        <div className="flex flex-col flex-1 p-5 relative z-10">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center text-[10px] text-gray-500 font-bold uppercase tracking-widest gap-1">
            <MapPin size={12} className="text-[#C5A358]" />
            {campaign.location.city}, {campaign.location.province}
          </div>
        </div>
        
        <h3 className="font-semibold text-white text-lg leading-tight mb-2 line-clamp-2 group-hover:text-[#C5A358] transition-colors">
          {campaign.title}
        </h3>
        
        <p className="text-xs text-gray-500 line-clamp-2 mb-4 flex-1">
          {campaign.shortDescription}
        </p>
        
        <div className="mt-auto space-y-3 pt-2">
          <div>
            <ProgressBar progress={progress} className="mb-2" />
            <div className="flex justify-between items-center text-xs">
              <span className="font-medium text-white">
                {formatCurrency(campaign.raisedAmount)} <span className="text-gray-500 font-normal">of {formatCurrency(campaign.targetAmount)}</span>
              </span>
              <span className="text-[#C5A358] font-bold">
                {progress}%
              </span>
            </div>
          </div>
          
          <div className="flex items-center justify-between pt-4 border-t border-white/5 text-[10px] uppercase tracking-widest text-gray-500 font-bold">
            <div className="flex items-center gap-1.5">
              <Users size={12} className="text-[#C5A358]" />
              {campaign.supportersCount} {isInvestment ? 'investors' : 'backers'}
            </div>
            <div className="flex items-center gap-1.5">
              <Clock size={12} className="text-[#C5A358]" />
              {daysRemaining} days left
            </div>
          </div>
        </div>
      </div>
    </Link>
    </motion.div>
  );
};
