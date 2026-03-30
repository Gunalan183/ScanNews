export interface NewsArticle {
  id: string;
  title: string;
  description: string;
  content: string;
  imageUrl: string;
  category: Category;
  publishedAt: string;
  source: string;
  isSensitive: boolean;
  tags: string[];
  district?: string;
}

export type Category = 'technology' | 'sports' | 'politics' | 'education' | 'awards' | 'business' | 'all';

export interface User {
  id: string;
  phone: string;
  plan: 'daily' | 'weekly';
  purchaseDate: string;
  expiresAt: string;
  deviceId: string;
  safeMode: boolean;
}

export interface Payment {
  id: string;
  userId: string;
  amount: number;
  plan: 'daily' | 'weekly';
  status: 'pending' | 'completed' | 'failed';
  razorpayOrderId: string;
  razorpayPaymentId?: string;
  createdAt: string;
}

export interface Session {
  token: string;
  userId: string;
  deviceId: string;
  expiresAt: number;
}
