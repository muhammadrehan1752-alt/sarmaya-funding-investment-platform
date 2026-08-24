import { Campaign, User, Transaction } from '../types';

export const mockUsers: User[] = [
  {
    id: 'u1',
    name: 'Ahmed Khan',
    email: 'ahmed@example.com',
    role: 'creator',
    isVerified: true,
    joinedAt: '2025-01-15T10:00:00Z',
    avatarUrl: 'https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?q=80&w=256&auto=format&fit=crop'
  },
  {
    id: 'u2',
    name: 'Sarah Baloch',
    email: 'sarah@example.com',
    role: 'user',
    isVerified: true,
    joinedAt: '2025-02-20T14:30:00Z',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256&auto=format&fit=crop'
  }
];

export const mockCampaigns: Campaign[] = [
  {
    id: 'c1',
    creatorId: 'u1',
    type: 'investment',
    title: 'AgriTech Balochistan: Smart Irrigation',
    shortDescription: 'IoT-based smart irrigation system designed for water-scarce regions in Balochistan, reducing water usage by 40%.',
    description: 'Our startup is building affordable, solar-powered IoT sensors that monitor soil moisture and weather conditions to automate irrigation. We have successfully piloted this in 5 farms in Quetta and Pishin. We are seeking investment to manufacture 1,000 units and expand our team.',
    category: 'Agriculture',
    status: 'active',
    location: {
      province: 'Balochistan',
      city: 'Quetta'
    },
    imageUrl: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=1200&auto=format&fit=crop',
    targetAmount: 15000000,
    raisedAmount: 6500000,
    supportersCount: 12,
    startDate: '2026-07-01T00:00:00Z',
    endDate: '2026-09-30T00:00:00Z',
    createdAt: '2026-06-15T00:00:00Z',
    companyName: 'WaterSmart PK',
    industry: 'AgriTech',
    stage: 'MVP',
    valuation: 100000000,
    equityOffered: 15,
    minimumInvestment: 500000,
    risks: 'Hardware supply chain delays, adoption resistance from traditional farmers.'
  },
  {
    id: 'c2',
    creatorId: 'u2',
    type: 'donation',
    title: 'Clean Drinking Water for Chaman Schools',
    shortDescription: 'Installing 10 industrial-grade RO water filtration plants in primary schools across Chaman.',
    description: 'Access to clean drinking water is a fundamental right. We are raising funds to install reverse osmosis (RO) plants in 10 government primary schools in Chaman, providing safe water to over 3,000 students daily.',
    category: 'Community Development',
    status: 'active',
    location: {
      province: 'Balochistan',
      city: 'Chaman'
    },
    imageUrl: 'https://images.unsplash.com/photo-1541810452331-419b6736ddac?q=80&w=1200&auto=format&fit=crop',
    targetAmount: 2500000,
    raisedAmount: 1850000,
    supportersCount: 145,
    startDate: '2026-08-01T00:00:00Z',
    endDate: '2026-09-15T00:00:00Z',
    createdAt: '2026-07-20T00:00:00Z'
  },
  {
    id: 'c3',
    creatorId: 'u1',
    type: 'investment',
    title: 'Gwadar Logistics Hub Software',
    shortDescription: 'A centralized port logistics management software for SME freight forwarders in Gwadar.',
    description: 'As Gwadar port grows, small logistics companies struggle with paper-based systems. Our SaaS platform digitizes clearing, forwarding, and trucking operations. We already have 3 paying business customers.',
    category: 'Technology',
    status: 'active',
    location: {
      province: 'Balochistan',
      city: 'Gwadar'
    },
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop',
    targetAmount: 5000000,
    raisedAmount: 1200000,
    supportersCount: 3,
    startDate: '2026-08-10T00:00:00Z',
    endDate: '2026-10-10T00:00:00Z',
    createdAt: '2026-08-01T00:00:00Z',
    companyName: 'PortSync',
    industry: 'Logistics Tech',
    stage: 'Revenue',
    valuation: 50000000,
    equityOffered: 10,
    minimumInvestment: 100000,
    risks: 'Regulatory changes in port operations, slow adoption of digital tools.'
  },
  {
    id: 'c4',
    creatorId: 'u2',
    type: 'reward',
    title: 'Balochi Traditional Crafts Marketplace',
    shortDescription: 'Helping female artisans in rural Balochistan sell their traditional embroidery globally.',
    description: 'We are building an e-commerce cooperative that directly connects rural female artisans making traditional Balochi embroidery with international buyers, cutting out the middlemen.',
    category: 'Women Entrepreneurship',
    status: 'active',
    location: {
      province: 'Balochistan',
      city: 'Quetta'
    },
    imageUrl: 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?q=80&w=1200&auto=format&fit=crop',
    targetAmount: 1000000,
    raisedAmount: 950000,
    supportersCount: 85,
    startDate: '2026-07-15T00:00:00Z',
    endDate: '2026-08-30T00:00:00Z',
    createdAt: '2026-07-01T00:00:00Z'
  }
];

export const mockTransactions: Transaction[] = [
  {
    id: 't1',
    userId: 'u2',
    campaignId: 'c1',
    amount: 500000,
    type: 'investment',
    status: 'completed',
    paymentMethod: 'Bank Transfer',
    timestamp: '2026-08-05T10:30:00Z',
    referenceNo: 'IBFT-938274932'
  }
];
