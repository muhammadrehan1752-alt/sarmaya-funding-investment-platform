import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldCheck, CreditCard, Landmark, Loader2, Smartphone } from 'lucide-react';
import { Button } from './ui/Button';
import { formatCurrency, formatPercentage } from '../lib/utils';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { db } from '../lib/firebase';
import { collection, addDoc, doc, updateDoc, increment, serverTimestamp } from 'firebase/firestore';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  campaign: any;
}

export const CheckoutModal = ({ isOpen, onClose, campaign }: CheckoutModalProps) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const isInvestment = campaign.type === 'equity' || campaign.type === 'investment';
  
  const [amount, setAmount] = useState<number>(isInvestment ? (campaign.minimumInvestment || 1000) : 100);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'bank' | 'mobile'>('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const derivedValuation = campaign.valuation || (campaign.targetAmount / (campaign.equityOffered / 100));
  const impliedEquity = isInvestment && derivedValuation ? (amount / derivedValuation) * 100 : 0;

  const handleCheckout = async () => {
    if (!user) {
      onClose();
      navigate('/login', { state: { from: { pathname: `/campaign/${campaign.id}` } } });
      return;
    }
    
    setIsProcessing(true);
    try {
      // Simulate payment gateway delay (e.g. 1BILL/JazzCash)
      await new Promise(resolve => setTimeout(resolve, 1500));

      // 1. Create Transaction Document
      await addDoc(collection(db, 'transactions'), {
        userId: user.uid,
        campaignId: campaign.id,
        campaignTitle: campaign.title,
        amount: amount,
        type: isInvestment ? 'investment' : 'donation',
        status: 'completed',
        createdAt: serverTimestamp()
      });

      // 2. Update Campaign Document (requires the relaxed rule we deployed)
      const campaignRef = doc(db, 'campaigns', campaign.id);
      await updateDoc(campaignRef, {
        raisedAmount: increment(amount),
        supportersCount: increment(1)
      });

      setIsSuccess(true);
      
      // Auto-redirect after success
      setTimeout(() => {
        onClose();
        navigate('/dashboard');
      }, 2000);
    } catch (error) {
      console.error("Payment error:", error);
      alert("There was an issue processing your payment.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={!isProcessing && !isSuccess ? onClose : undefined}
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-xl bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="p-6 border-b border-white/5 flex justify-between items-center bg-[#050505]">
            <div>
              <h2 className="text-xl font-light text-white">{isInvestment ? 'Confirm Investment' : 'Make a Donation'}</h2>
              <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest font-bold">{campaign.title}</p>
            </div>
            {!isProcessing && !isSuccess && (
              <button onClick={onClose} className="p-2 text-gray-500 hover:text-white transition-colors rounded-full hover:bg-white/5">
                <X size={20} />
              </button>
            )}
          </div>

          <div className="p-6">
            {isSuccess ? (
              <div className="py-12 text-center">
                <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <ShieldCheck size={32} className="text-emerald-500" />
                </div>
                <h3 className="text-2xl font-light text-white mb-2">Payment Successful!</h3>
                <p className="text-gray-400 text-sm mb-8">
                  {isInvestment ? `You've successfully invested ${formatCurrency(amount)} in ${campaign.companyName}.` : `Thank you for donating ${formatCurrency(amount)}!`}
                </p>
                <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold animate-pulse">
                  Redirecting to dashboard...
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                
                {/* Amount Selection */}
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-3">
                    Amount ({isInvestment ? 'PKR' : 'PKR'})
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-mono">Rs.</span>
                    <input 
                      type="number" 
                      value={amount}
                      onChange={(e) => setAmount(Number(e.target.value))}
                      className="w-full bg-[#111111] border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white font-mono text-xl focus:outline-none focus:border-[#C5A358] transition-colors"
                    />
                  </div>
                  {isInvestment && (
                    <div className="mt-4 p-4 bg-[#111111]/80 backdrop-blur-sm border border-[#C5A358]/20 rounded-xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,_rgba(197,163,88,0.1)_0%,_transparent_70%)] pointer-events-none"></div>
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-xs text-gray-400 uppercase tracking-widest font-bold">Equity Calculator</span>
                        <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Min: {formatCurrency(campaign.minimumInvestment)}</span>
                      </div>
                      <div className="flex items-end justify-between relative z-10">
                        <div>
                          <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">You will receive</p>
                          <p className="text-2xl font-light text-[#C5A358]">{formatPercentage(impliedEquity)}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Company Valuation</p>
                          <p className="text-sm font-mono text-white">{formatCurrency(derivedValuation)}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Payment Methods */}
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-3">
                    Payment Method
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    <button 
                      onClick={() => setPaymentMethod('card')}
                      className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-colors ${paymentMethod === 'card' ? 'bg-[#111111] border-[#C5A358]/50 text-[#C5A358]' : 'bg-[#0a0a0a] border-white/5 text-gray-400 hover:bg-[#111111] hover:border-white/10'}`}
                    >
                      <CreditCard size={20} />
                      <span className="text-xs font-semibold">Card</span>
                    </button>
                    <button 
                      onClick={() => setPaymentMethod('bank')}
                      className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-colors ${paymentMethod === 'bank' ? 'bg-[#111111] border-[#C5A358]/50 text-[#C5A358]' : 'bg-[#0a0a0a] border-white/5 text-gray-400 hover:bg-[#111111] hover:border-white/10'}`}
                    >
                      <Landmark size={20} />
                      <span className="text-xs font-semibold">1BILL</span>
                    </button>
                    <button 
                      onClick={() => setPaymentMethod('mobile')}
                      className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-colors ${paymentMethod === 'mobile' ? 'bg-[#111111] border-[#C5A358]/50 text-[#C5A358]' : 'bg-[#0a0a0a] border-white/5 text-gray-400 hover:bg-[#111111] hover:border-white/10'}`}
                    >
                      <Smartphone size={20} />
                      <span className="text-xs font-semibold">JazzCash</span>
                    </button>
                  </div>
                </div>

                {/* Authentication Notice */}
                {!user && (
                  <div className="p-4 bg-white/5 border border-white/10 rounded-xl flex items-start gap-3">
                    <ShieldCheck size={18} className="text-[#C5A358] shrink-0 mt-0.5" />
                    <div className="text-sm text-gray-300">
                      You need to <span className="text-white font-semibold">log in</span> or <span className="text-white font-semibold">create an account</span> to complete this transaction. You will be redirected to the login page.
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="pt-4 border-t border-white/5 flex gap-4">
                  <Button variant="outline" className="flex-1" onClick={onClose} disabled={isProcessing}>
                    Cancel
                  </Button>
                  <Button variant="primary" className="flex-1" onClick={handleCheckout} disabled={isProcessing || (isInvestment && amount < campaign.minimumInvestment)}>
                    {isProcessing ? (
                      <Loader2 className="w-5 h-5 animate-spin mx-auto" />
                    ) : user ? (
                      `Pay ${formatCurrency(amount)}`
                    ) : (
                      'Log in to continue'
                    )}
                  </Button>
                </div>
                
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
