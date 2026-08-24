export type UserRole = 'user' | 'creator' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  isVerified: boolean;
  joinedAt: string;
}

export type CampaignCategory = 
  | 'Startups' | 'Small Businesses' | 'Education' | 'Healthcare' 
  | 'Emergency' | 'Community Development' | 'Social Impact' 
  | 'Technology' | 'Agriculture' | 'Women Entrepreneurship' 
  | 'Youth' | 'Balochistan Development' | 'Innovation' | 'Nonprofits' | 'Other';

export type CampaignType = 'donation' | 'reward' | 'investment';

export type CampaignStatus = 'draft' | 'pending' | 'active' | 'funded' | 'failed' | 'completed';

export interface Location {
  province: string;
  city: string;
  address?: string;
}

export interface CampaignBase {
  id: string;
  creatorId: string;
  title: string;
  description: string;
  shortDescription: string;
  category: CampaignCategory;
  type: CampaignType;
  status: CampaignStatus;
  location: Location;
  imageUrl: string;
  images?: string[];
  targetAmount: number;
  raisedAmount: number;
  supportersCount: number;
  startDate: string;
  endDate: string;
  createdAt: string;
}

export interface DonationCampaign extends CampaignBase {
  type: 'donation' | 'reward';
}

export interface StartupInvestment extends CampaignBase {
  type: 'investment';
  companyName: string;
  industry: string;
  stage: 'Idea' | 'Prototype' | 'MVP' | 'Revenue' | 'Growth';
  valuation: number;
  equityOffered: number;
  minimumInvestment: number;
  pitchDeckUrl?: string;
  financialsSummary?: string;
  risks?: string;
}

export type Campaign = DonationCampaign | StartupInvestment;

export interface Transaction {
  id: string;
  userId: string;
  campaignId: string;
  amount: number;
  type: 'donation' | 'investment';
  status: 'pending' | 'completed' | 'failed';
  paymentMethod: string;
  timestamp: string;
  referenceNo: string;
}

export interface CampaignUpdate {
  id: string;
  campaignId: string;
  title: string;
  content: string;
  createdAt: string;
}
