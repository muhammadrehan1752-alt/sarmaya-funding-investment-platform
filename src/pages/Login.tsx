import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { Mail, Lock, ShieldCheck, ArrowRight, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

export const Login = () => {
  const { signInWithGoogle, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/dashboard";

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      await signInWithGoogle();
      navigate(from, { replace: true });
    } catch (error) {
      console.error("Login failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[300px] bg-[radial-gradient(circle_at_center,_rgba(197,163,88,0.15)_0%,_transparent_60%)] -z-10 blur-3xl pointer-events-none"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-md w-full space-y-8 bg-[#0A0A0A]/80 backdrop-blur-md border border-white/5 p-8 rounded-2xl shadow-2xl shadow-black relative overflow-hidden group hover:border-[#C5A358]/30 transition-all duration-500"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#C5A358]/50 to-transparent opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#C5A358]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
        
        <div className="text-center relative z-10">
          <h2 className="mt-4 text-3xl font-light tracking-tight text-white">
            Welcome to <span className="italic serif font-semibold text-[#C5A358]">Sarmáya</span>
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            One account to invest in startups and raise funds for your own.
          </p>
        </div>

        <div className="mt-8 space-y-6 relative z-10">
          <div className="space-y-4">
            <button
              onClick={handleGoogleLogin}
              disabled={loading || authLoading}
              className="w-full flex justify-center items-center py-4 px-4 border border-gray-700 rounded-xl shadow-sm bg-[#1A1A1A] text-sm font-medium text-white hover:bg-gray-800 hover:border-[#C5A358]/50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#C5A358] focus:ring-offset-[#111111] transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              {loading ? <Loader2 className="h-5 w-5 animate-spin text-[#C5A358]" /> : (
                <>
                  <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  Continue with Google
                </>
              )}
            </button>
          </div>

          <div className="mt-6 flex items-center justify-center text-sm text-gray-500">
            <ShieldCheck className="w-4 h-4 mr-2 text-[#C5A358]" />
            Secure authentication powered by Firebase
          </div>
        </div>
      </motion.div>
    </div>
  );
};
