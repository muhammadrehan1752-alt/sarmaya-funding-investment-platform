import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { formatCurrency, formatPercentage } from '../lib/utils';
import { Badge } from '../components/ui/Badge';
import { Wallet, TrendingUp, HeartHandshake, ArrowUpRight, Activity, Loader2, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { AnimatedNumber } from '../components/ui/AnimatedNumber';

export const Dashboard = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [myTransactions, setMyTransactions] = useState<any[]>([]);
  const [myCampaigns, setMyCampaigns] = useState<any[]>([]);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login', { state: { from: { pathname: '/dashboard' } } });
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;
      setLoading(true);
      try {
        // Fetch user's transactions (Investments/Donations)
        const txQuery = query(
          collection(db, 'transactions'), 
          where('userId', '==', user.uid)
        );
        const txSnapshot = await getDocs(txQuery);
        const txs = txSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        // Sort manually since we might not have a composite index yet
        txs.sort((a: any, b: any) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
        setMyTransactions(txs);

        // Fetch user's created campaigns
        const campQuery = query(
          collection(db, 'campaigns'),
          where('creatorId', '==', user.uid)
        );
        const campSnapshot = await getDocs(campQuery);
        const camps = campSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        camps.sort((a: any, b: any) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
        setMyCampaigns(camps);

      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchData();
    }
  }, [user]);

  if (authLoading || loading || !user) {
    return (
      <div className="pt-32 pb-20 min-h-screen bg-[#050505] flex items-center justify-center">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-t-2 border-r-2 border-[#C5A358] rounded-full"
        />
      </div>
    );
  }

  const totalInvested = myTransactions.filter(t => t.type === 'investment').reduce((sum, t) => sum + t.amount, 0);
  const totalDonated = myTransactions.filter(t => t.type === 'donation').reduce((sum, t) => sum + t.amount, 0);
  
  // Total raised across all created campaigns
  const totalRaisedForMe = myCampaigns.reduce((sum, c) => sum + (c.raisedAmount || 0), 0);

  const activeInvestments = myTransactions.filter(t => t.type === 'investment' || t.type === 'equity').map(t => {
    const campaign = myCampaigns.find(c => c.id === t.campaignId) || {
      id: t.campaignId,
      companyName: 'Loading...',
      type: t.type,
      valuation: 0
    };
    return {
      transaction: t,
      campaign
    };
  });

  return (
    <div className="pt-24 pb-20 min-h-screen bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-light text-white mb-1">My <span className="italic serif font-semibold">Portfolio</span></h1>
            <p className="text-gray-500 text-sm">Welcome back, {user.displayName || user.email}</p>
          </div>
          <div className="flex items-center gap-4 bg-[#0A0A0A] p-2 pr-4 rounded-full border border-white/5">
            {user.photoURL ? (
               <img src={user.photoURL} alt="Profile" className="w-10 h-10 rounded-full object-cover grayscale" />
            ) : (
               <div className="w-10 h-10 rounded-full bg-[#1A1A1A] border border-[#C5A358]/30 flex items-center justify-center">
                 <span className="text-sm font-bold text-[#C5A358]">{user.email.charAt(0).toUpperCase()}</span>
               </div>
            )}
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-white">{user.displayName || user.email.split('@')[0]}</span>
              <span className="text-[10px] text-[#C5A358] font-bold uppercase tracking-widest">{user.role} Account</span>
            </div>
          </div>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-[#0F0F0F] p-6 rounded-xl border border-white/5 relative overflow-hidden group hover:border-[#C5A358]/30 transition-colors">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <TrendingUp size={64} className="text-[#C5A358]" />
            </div>
            <div className="flex items-center gap-3 text-gray-500 font-bold uppercase tracking-widest text-[10px] mb-4">
              <div className="p-2 bg-white/5 text-gray-400 rounded"><TrendingUp size={16} /></div>
              Total Invested
            </div>
            <div className="text-3xl font-light text-white tracking-tight">
              <AnimatedNumber value={totalInvested} format={(v) => formatCurrency(v)} />
            </div>
            <div className="text-xs text-gray-500 mt-2">Across {activeInvestments.length} startups</div>
          </div>
          
          <div className="bg-[#0F0F0F] p-6 rounded-xl border border-white/5 relative overflow-hidden group hover:border-[#C5A358]/30 transition-colors">
             <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <HeartHandshake size={64} className="text-rose-500" />
            </div>
            <div className="flex items-center gap-3 text-gray-500 font-bold uppercase tracking-widest text-[10px] mb-4">
              <div className="p-2 bg-white/5 text-gray-400 rounded"><HeartHandshake size={16} /></div>
              Total Donated
            </div>
            <div className="text-3xl font-light text-white tracking-tight">
              <AnimatedNumber value={totalDonated} format={(v) => formatCurrency(v)} />
            </div>
            <div className="text-xs text-gray-500 mt-2">Supported 0 causes</div>
          </div>

          <div className="bg-[#0F0F0F] p-6 rounded-xl border border-white/5 relative overflow-hidden group hover:border-[#C5A358]/30 transition-colors">
             <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Wallet size={64} className="text-emerald-500" />
            </div>
            <div className="flex items-center gap-3 text-gray-500 font-bold uppercase tracking-widest text-[10px] mb-4">
              <div className="p-2 bg-white/5 text-gray-400 rounded"><Wallet size={16} /></div>
              Wallet Balance
            </div>
            <div className="text-3xl font-light text-white">
              {formatCurrency(0)}
            </div>
            <button className="text-xs text-[#C5A358] font-bold uppercase tracking-widest mt-3 hover:text-[#A68946]">Add Funds</button>
          </div>
        </div>

        {/* Active Investments */}
        <h2 className="text-xl font-light text-white mb-4">Active <span className="italic serif font-semibold">Investments</span></h2>
        <div className="bg-[#0A0A0A] border border-white/5 rounded-xl overflow-hidden mb-8">
          {activeInvestments.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#050505] border-b border-white/5 text-[10px] uppercase tracking-widest text-gray-500 font-bold">
                    <th className="p-4">Company</th>
                    <th className="p-4">Investment</th>
                    <th className="p-4">Implied Ownership</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {activeInvestments.map(({ transaction, campaign }) => {
                    if (!campaign || (campaign.type !== 'investment' && campaign.type !== 'equity')) return null;
                    
                    const impliedOwnership = campaign.valuation ? (transaction.amount / campaign.valuation) * 100 : 0;
                    
                    return (
                      <tr key={transaction.id} className="hover:bg-white/5 transition-colors">
                        <td className="p-4 flex items-center gap-3">
                          <img src={campaign.imageUrl || 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=800&q=80'} className="w-10 h-10 rounded border border-white/10 object-cover grayscale" alt="" />
                          <div>
                            <div className="font-semibold text-white">{campaign.companyName || campaign.title}</div>
                            <div className="text-[10px] uppercase tracking-widest text-gray-500">{campaign.industry || campaign.category}</div>
                          </div>
                        </td>
                        <td className="p-4 text-sm font-mono text-white">{formatCurrency(transaction.amount || 0)}</td>
                        <td className="p-4">
                          <div className="text-sm font-semibold text-[#C5A358]">{formatPercentage(impliedOwnership)}</div>
                          <div className="text-[10px] text-gray-500">Based on {formatCurrency(campaign.valuation || 0)} val.</div>
                        </td>
                        <td className="p-4 text-xs text-gray-400">{transaction.timestamp ? new Date(transaction.timestamp).toLocaleDateString() : transaction.createdAt ? new Date(transaction.createdAt.seconds * 1000).toLocaleDateString() : 'Recent'}</td>
                        <td className="p-4">
                          <Badge variant="success">Active</Badge>
                        </td>
                        <td className="p-4 text-right">
                          <Link to={`/campaign/${campaign.id}`} className="text-gray-500 hover:text-[#C5A358] transition-colors p-2 rounded hover:bg-white/5 inline-block">
                            <ArrowUpRight size={18} />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-8 text-center text-gray-500 text-sm">
              No active investments yet.
            </div>
          )}
        </div>

        {/* Recent Activity */}
        <h2 className="text-xl font-light text-white mb-4">Recent <span className="italic serif font-semibold">Activity</span></h2>
        <div className="bg-[#0A0A0A] border border-white/5 rounded-xl overflow-hidden">
          {myTransactions.length > 0 ? (
            <div className="divide-y divide-white/5">
              {myTransactions.map(t => (
                <div key={t.id} className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded border ${t.type === 'investment' || t.type === 'equity' ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'}`}>
                      <Activity size={16} />
                    </div>
                    <div>
                      <div className="font-semibold text-white text-sm">
                        {t.type === 'investment' || t.type === 'equity' ? 'Investment Commitment' : 'Donation'}
                      </div>
                      <div className="text-[10px] text-gray-500 flex items-center gap-2">
                        {t.timestamp ? new Date(t.timestamp).toLocaleDateString() : t.createdAt ? new Date(t.createdAt.seconds * 1000).toLocaleDateString() : 'Recent'}
                        <span className="w-1 h-1 bg-gray-700 rounded-full"></span>
                        Ref: {t.referenceNo || t.id.slice(0, 8).toUpperCase()}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-mono text-white">{formatCurrency(t.amount || 0)}</div>
                    <div className="text-[10px] uppercase tracking-widest text-emerald-500 font-bold mt-1">Completed</div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center text-gray-500 text-sm">
              No recent activity.
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
