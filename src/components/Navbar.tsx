import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from './ui/Button';
import { Search, Menu, X, Rocket, LayoutDashboard } from 'lucide-react';
import { cn } from '../lib/utils';
import { useAuth } from '../context/AuthContext';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu and search on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setIsSearchOpen(false);
    setSearchQuery('');
  }, [location.pathname]);

  // Focus search input when opened
  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      setTimeout(() => searchInputRef.current?.focus(), 100);
    }
  }, [isSearchOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/discover?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { name: 'Discover', path: '/discover' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled || mobileMenuOpen || isSearchOpen ? "bg-[#050505]/95 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/50 py-3" : "bg-transparent py-5"
      )}
    >
      <motion.div
        className="absolute top-0 left-0 right-0 h-[2px] bg-[#C5A358] origin-left z-50 opacity-80"
        style={{ scaleX }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="font-bold text-2xl tracking-tighter text-white">
              SARMÁYA<span className="text-[#C5A358]">.</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            {isSearchOpen ? (
              <motion.form 
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 250, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                onSubmit={handleSearchSubmit} 
                className="relative"
              >
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search campaigns..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#0F0F0F] border border-white/10 rounded-full py-1.5 pl-9 pr-8 text-sm text-white focus:outline-none focus:border-[#C5A358] transition-colors"
                />
                <button type="button" onClick={() => setIsSearchOpen(false)} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white">
                  <X className="h-4 w-4" />
                </button>
              </motion.form>
            ) : (
              <button onClick={() => setIsSearchOpen(true)} className="p-2 text-gray-400 hover:text-white transition-colors rounded-full hover:bg-white/5">
                <Search className="h-5 w-5" />
              </button>
            )}
            
            <div className="h-6 w-px bg-white/10"></div>
            {user ? (
              <div className="flex items-center gap-4">
                <Link to="/create-campaign" className="hidden lg:inline-flex">
                  <Button size="sm" variant="outline" className="border-white/20 hover:bg-white/5">
                    Start Campaign
                  </Button>
                </Link>
                <Link to="/dashboard" className="text-sm font-medium text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Link>
                <button onClick={logout} className="text-sm font-medium text-gray-400 hover:text-white transition-colors">
                  Log out
                </button>
                <Link to="/dashboard">
                  <div className="w-8 h-8 rounded-full bg-[#1A1A1A] border border-[#C5A358]/50 flex items-center justify-center overflow-hidden">
                    {user.photoURL ? (
                      <img src={user.photoURL} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-xs font-bold text-[#C5A358]">{user.email.charAt(0).toUpperCase()}</span>
                    )}
                  </div>
                </Link>
              </div>
            ) : (
              <>
                <Link to="/login" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">
                  Log in
                </Link>
                <Link to="/create-campaign">
                  <Button size="sm" variant="outline" className="hidden lg:inline-flex border-white/20 hover:bg-white/5">
                    Start Campaign
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            <button 
              onClick={() => {
                setIsSearchOpen(!isSearchOpen);
                setMobileMenuOpen(false);
              }} 
              className={cn("p-2 rounded-full transition-colors", isSearchOpen ? "text-white bg-white/10" : "text-gray-400 hover:bg-white/5")}
            >
              <Search className="h-5 w-5" />
            </button>
            <button 
              onClick={() => {
                setMobileMenuOpen(!mobileMenuOpen);
                setIsSearchOpen(false);
              }}
              className="p-2 text-gray-400 rounded-md hover:bg-white/5 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-[#050505] border-b border-white/5 overflow-hidden"
          >
            <div className="px-4 py-4">
              <form onSubmit={handleSearchSubmit} className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search campaigns, startups..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#0F0F0F] border border-white/10 rounded-lg py-2 pl-9 pr-4 text-sm text-white focus:outline-none focus:border-[#C5A358]"
                />
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden absolute top-full left-0 right-0 bg-[#0a0a0a] border-b border-white/10 shadow-lg flex flex-col overflow-hidden"
          >
            <div className="py-4 px-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path}
                  className="text-base font-medium text-gray-300 py-2 border-b border-white/5"
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex flex-col gap-3 pt-2">
                {user ? (
                  <>
                    <Link to="/dashboard" className="text-base font-medium text-gray-300 py-2 border-b border-white/5">
                      Dashboard
                    </Link>
                    <button onClick={logout} className="text-left text-base font-medium text-gray-300 py-2 border-b border-white/5">
                      Log out
                    </button>
                  </>
                ) : (
                  <Link to="/login" className="text-base font-medium text-gray-300 py-2">
                    Log in
                  </Link>
                )}
                <Link to="/create-campaign" className="mt-2 block">
                  <Button className="w-full justify-center" variant="primary">
                    Start Campaign
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
