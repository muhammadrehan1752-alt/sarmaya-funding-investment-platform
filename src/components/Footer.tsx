import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-[#050505] border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <span className="font-bold text-xl tracking-tighter text-white">
                SARMÁYA<span className="text-[#C5A358]">.</span>
              </span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Empowering ideas, businesses, and communities in Balochistan and across Pakistan. Connect with capital and make an impact.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-6 uppercase tracking-widest text-xs">Explore</h4>
            <ul className="space-y-4">
              <li><Link to="/discover" className="text-gray-500 hover:text-white transition-colors text-sm">Discover Campaigns</Link></li>
              <li><Link to="/startups" className="text-gray-500 hover:text-white transition-colors text-sm">Invest in Startups</Link></li>
              <li><Link to="/social" className="text-gray-500 hover:text-white transition-colors text-sm">Social Impact</Link></li>
              <li><Link to="/balochistan" className="text-gray-500 hover:text-white transition-colors text-sm">Focus: Balochistan</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-6 uppercase tracking-widest text-xs">Resources</h4>
            <ul className="space-y-4">
              <li><Link to="/how-it-works" className="text-gray-500 hover:text-white transition-colors text-sm">How it Works</Link></li>
              <li><Link to="/trust" className="text-gray-500 hover:text-white transition-colors text-sm">Trust & Safety</Link></li>
              <li><Link to="/guidelines" className="text-gray-500 hover:text-white transition-colors text-sm">Creator Guidelines</Link></li>
              <li><Link to="/faq" className="text-gray-500 hover:text-white transition-colors text-sm">Help Center</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-6 uppercase tracking-widest text-xs">Legal</h4>
            <ul className="space-y-4">
              <li><Link to="/terms" className="text-gray-500 hover:text-white transition-colors text-sm">Terms of Service</Link></li>
              <li><Link to="/privacy" className="text-gray-500 hover:text-white transition-colors text-sm">Privacy Policy</Link></li>
              <li><Link to="/investment-risks" className="text-gray-500 hover:text-white transition-colors text-sm">Investment Risks</Link></li>
              <li><Link to="/compliance" className="text-gray-500 hover:text-white transition-colors text-sm">Compliance</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] uppercase tracking-[0.2em] text-gray-600">
            &copy; {new Date().getFullYear()} SARMÁYA VENTURES • ALL RIGHTS RESERVED
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] text-gray-600">
            <a href="#" className="hover:text-white">Compliance</a>
            <a href="#" className="hover:text-white">Tax Laws</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
