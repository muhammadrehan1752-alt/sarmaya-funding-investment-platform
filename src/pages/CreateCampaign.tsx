import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Button } from '../components/ui/Button';
import { Loader2, Upload, Target, Briefcase, FileText, Video, Users, Link as LinkIcon, ImagePlus, X, CheckCircle2 } from 'lucide-react';
import { resizeImageToBase64 } from '../lib/imageUtils';

export const CreateCampaign = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [coverIndex, setCoverIndex] = useState<number>(0);
  const [isProcessingImages, setIsProcessingImages] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    companyName: '',
    shortDescription: '',
    fullDescription: '',
    category: 'Technology',
    type: 'equity' as 'equity' | 'donation',
    targetAmount: '',
    minimumInvestment: '',
    equityOffered: '',
    pitchDeckUrl: '',
    videoUrl: '',
    teamBackground: ''
  });

  // Redirect if not logged in
  if (!loading && !user) {
    navigate('/login', { state: { from: { pathname: '/create-campaign' } } });
    return null;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    
    setIsProcessingImages(true);
    try {
      const files = Array.from(e.target.files) as File[];
      const newBase64Images = await Promise.all(
        files.map(file => resizeImageToBase64(file))
      );
      
      setImages(prev => [...prev, ...newBase64Images]);
    } catch (error) {
      console.error("Error processing images:", error);
      alert("Failed to process images. Please try smaller files.");
    } finally {
      setIsProcessingImages(false);
      // Reset input
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const removeImage = (indexToRemove: number) => {
    setImages(prev => prev.filter((_, idx) => idx !== indexToRemove));
    if (coverIndex === indexToRemove) {
      setCoverIndex(0);
    } else if (coverIndex > indexToRemove) {
      setCoverIndex(prev => prev - 1);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (images.length === 0) {
      alert("Please upload at least one image.");
      return;
    }

    setIsSubmitting(true);
    try {
      const campaignData = {
        title: formData.title,
        companyName: formData.companyName,
        shortDescription: formData.shortDescription,
        fullDescription: formData.fullDescription,
        category: formData.category,
        type: formData.type,
        targetAmount: Number(formData.targetAmount),
        raisedAmount: 0,
        supportersCount: 0,
        status: 'active',
        creatorId: user.uid,
        imageUrl: images[coverIndex] || images[0],
        images: images,
        pitchDeckUrl: formData.pitchDeckUrl,
        videoUrl: formData.videoUrl,
        teamBackground: formData.teamBackground,
        createdAt: serverTimestamp(),
        // Equity specific
        ...(formData.type === 'equity' ? {
          minimumInvestment: Number(formData.minimumInvestment),
          equityOffered: Number(formData.equityOffered),
          valuation: Number(formData.targetAmount) / (Number(formData.equityOffered) / 100),
        } : {})
      };

      const docRef = await addDoc(collection(db, 'campaigns'), campaignData);
      navigate(`/campaign/${docRef.id}`);
    } catch (error) {
      console.error("Error creating campaign:", error);
      alert("Failed to create campaign. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <div className="pt-32 flex justify-center"><Loader2 className="w-8 h-8 animate-spin text-[#C5A358]" /></div>;
  }

  return (
    <div className="pt-32 pb-20 min-h-screen bg-[#050505] px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-light text-white mb-2">Start a <span className="italic serif font-semibold">Campaign</span></h1>
          <p className="text-gray-400 mb-10">Pitch your startup to our network of investors or raise donations for a cause.</p>

          <form onSubmit={handleSubmit} className="space-y-8 bg-[#0a0a0a] border border-white/5 p-8 rounded-2xl shadow-2xl">
            
            {/* Basic Info */}
            <div className="space-y-6">
              <h2 className="text-xl font-light text-white flex items-center gap-2 border-b border-white/5 pb-4">
                <Briefcase className="w-5 h-5 text-[#C5A358]" /> Basic Information
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">Campaign Type</label>
                  <select 
                    name="type" 
                    value={formData.type} 
                    onChange={handleChange}
                    className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#C5A358] transition-colors"
                  >
                    <option value="equity">Equity Investment (Startup)</option>
                    <option value="donation">Donation / Crowdfunding</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">Category</label>
                  <select 
                    name="category" 
                    value={formData.category} 
                    onChange={handleChange}
                    className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#C5A358] transition-colors"
                  >
                    <option value="Technology">Technology</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Education">Education</option>
                    <option value="Sustainability">Sustainability</option>
                    <option value="Real Estate">Real Estate</option>
                    <option value="Social Impact">Social Impact</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">Campaign Title</label>
                <input 
                  type="text" 
                  name="title" 
                  required 
                  value={formData.title} 
                  onChange={handleChange}
                  placeholder="e.g., Revolutionizing Agritech in Pakistan"
                  className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#C5A358] transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">Company / Project Name</label>
                <input 
                  type="text" 
                  name="companyName" 
                  required 
                  value={formData.companyName} 
                  onChange={handleChange}
                  placeholder="e.g., AgriTech Solutions"
                  className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#C5A358] transition-colors"
                />
              </div>
            </div>

            {/* Financials */}
            <div className="space-y-6 pt-4">
              <h2 className="text-xl font-light text-white flex items-center gap-2 border-b border-white/5 pb-4">
                <Target className="w-5 h-5 text-[#C5A358]" /> Financial Details
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">Target Amount (PKR)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-mono">Rs.</span>
                    <input 
                      type="number" 
                      name="targetAmount" 
                      required 
                      value={formData.targetAmount} 
                      onChange={handleChange}
                      placeholder="5000000"
                      className="w-full bg-[#111111] border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-[#C5A358] transition-colors"
                    />
                  </div>
                </div>

                {formData.type === 'equity' && (
                  <>
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">Equity Offered (%)</label>
                      <div className="relative">
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-mono">%</span>
                        <input 
                          type="number" 
                          name="equityOffered" 
                          required={formData.type === 'equity'}
                          value={formData.equityOffered} 
                          onChange={handleChange}
                          placeholder="10"
                          max="100"
                          step="0.1"
                          className="w-full bg-[#111111] border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-[#C5A358] transition-colors"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">Minimum Investment (PKR)</label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-mono">Rs.</span>
                        <input 
                          type="number" 
                          name="minimumInvestment" 
                          required={formData.type === 'equity'}
                          value={formData.minimumInvestment} 
                          onChange={handleChange}
                          placeholder="100000"
                          className="w-full bg-[#111111] border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-[#C5A358] transition-colors"
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6 pt-4">
              <h2 className="text-xl font-light text-white flex items-center gap-2 border-b border-white/5 pb-4">
                <FileText className="w-5 h-5 text-[#C5A358]" /> Pitch & Project Details
              </h2>
              
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">Short Pitch (One liner)</label>
                <input 
                  type="text" 
                  name="shortDescription" 
                  required 
                  maxLength={120}
                  value={formData.shortDescription} 
                  onChange={handleChange}
                  placeholder="Summarize your project in one sentence..."
                  className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#C5A358] transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">Full Description</label>
                <textarea 
                  name="fullDescription" 
                  required 
                  rows={6}
                  value={formData.fullDescription} 
                  onChange={handleChange}
                  placeholder="Describe the problem, your solution, market size, and why people should back you..."
                  className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#C5A358] transition-colors resize-none"
                />
              </div>
            </div>

            {/* Documents & Media */}
            <div className="space-y-6 pt-4">
              <h2 className="text-xl font-light text-white flex items-center gap-2 border-b border-white/5 pb-4">
                <Video className="w-5 h-5 text-[#C5A358]" /> Documents & Media
              </h2>
              
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">Project Images</label>
                <div className="bg-[#111111] border border-white/10 rounded-xl p-4">
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-4">
                    {images.map((img, idx) => (
                      <div 
                        key={idx} 
                        className={`relative aspect-video rounded-lg overflow-hidden border-2 transition-colors cursor-pointer group ${coverIndex === idx ? 'border-[#C5A358]' : 'border-transparent'}`}
                        onClick={() => setCoverIndex(idx)}
                      >
                        <img src={img} alt={`Upload ${idx}`} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="text-[10px] uppercase tracking-widest text-white font-bold bg-black/60 px-2 py-1 rounded">
                            {coverIndex === idx ? 'Cover' : 'Set Cover'}
                          </span>
                        </div>
                        {coverIndex === idx && (
                          <div className="absolute top-2 left-2 bg-[#C5A358] text-black rounded-full p-0.5 shadow-lg">
                            <CheckCircle2 size={14} />
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); removeImage(idx); }}
                          className="absolute top-2 right-2 bg-black/60 text-white rounded-full p-1 hover:bg-red-500/80 transition-colors"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ))}
                    
                    <label className="aspect-video rounded-lg border-2 border-dashed border-white/20 hover:border-[#C5A358]/50 flex flex-col items-center justify-center cursor-pointer bg-white/5 transition-colors">
                      {isProcessingImages ? (
                        <Loader2 className="w-6 h-6 text-gray-400 animate-spin" />
                      ) : (
                        <>
                          <ImagePlus className="w-6 h-6 text-gray-400 mb-2" />
                          <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Add Image</span>
                        </>
                      )}
                      <input 
                        ref={fileInputRef}
                        type="file" 
                        accept="image/*" 
                        multiple 
                        className="hidden" 
                        onChange={handleImageUpload}
                        disabled={isProcessingImages}
                      />
                    </label>
                  </div>
                  <p className="text-xs text-gray-500 italic">Upload as many pictures as you want. Click an image to set it as the cover picture.</p>
                </div>
              </div>

              {formData.type === 'equity' && (
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">Pitch Deck Link (Google Drive / Dropbox)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"><LinkIcon size={16} /></span>
                    <input 
                      type="url" 
                      name="pitchDeckUrl" 
                      value={formData.pitchDeckUrl} 
                      onChange={handleChange}
                      placeholder="Link to your PDF presentation..."
                      className="w-full bg-[#111111] border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-[#C5A358] transition-colors"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">Promotional Video URL (YouTube / Vimeo)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"><Video size={16} /></span>
                  <input 
                    type="url" 
                    name="videoUrl" 
                    value={formData.videoUrl} 
                    onChange={handleChange}
                    placeholder="https://youtube.com/watch?v=..."
                    className="w-full bg-[#111111] border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-[#C5A358] transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Team */}
            <div className="space-y-6 pt-4">
              <h2 className="text-xl font-light text-white flex items-center gap-2 border-b border-white/5 pb-4">
                <Users className="w-5 h-5 text-[#C5A358]" /> Team & Execution
              </h2>
              
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">Team Background & Experience</label>
                <textarea 
                  name="teamBackground" 
                  rows={4}
                  value={formData.teamBackground} 
                  onChange={handleChange}
                  placeholder="Introduce the core founders and their relevant industry experience..."
                  className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#C5A358] transition-colors resize-none"
                />
              </div>
            </div>

            <div className="pt-6 border-t border-white/5 flex justify-end">
              <Button type="submit" size="lg" disabled={isSubmitting}>
                {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <Upload className="w-5 h-5 mr-2" />}
                {isSubmitting ? 'Creating...' : 'Launch Campaign'}
              </Button>
            </div>
          </form>

        </motion.div>
      </div>
    </div>
  );
};
