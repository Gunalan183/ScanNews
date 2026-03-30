import type { NextApiRequest, NextApiResponse } from 'next';
import { adminDb } from '@/lib/firebaseAdmin.server';
import jwt from 'jsonwebtoken';

const verifyAdmin = (req: NextApiRequest) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return false;

  const token = authHeader.replace('Bearer ', '');
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key') as any;
    return decoded.role === 'admin';
  } catch {
    return false;
  }
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!verifyAdmin(req)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const [usersSnapshot, paymentsSnapshot, articlesSnapshot] = await Promise.all([
      adminDb.ref('users').once('value'),
      adminDb.ref('payments').orderByChild('status').equalTo('completed').once('value'),
      adminDb.ref('articles').once('value')
    ]);

    const usersObj = usersSnapshot.val() || {};
    const paymentsObj = paymentsSnapshot.val() || {};
    const articlesObj = articlesSnapshot.val() || {};

    const users = Object.values(usersObj);
    const payments = Object.values(paymentsObj);

    const totalRevenue = payments.reduce((sum: number, p: any) => sum + (p.amount / 100), 0);
    const dailyPlanCount = users.filter((u: any) => u.plan === 'daily').length;
    const weeklyPlanCount = users.filter((u: any) => u.plan === 'weekly').length;

    const recentPayments = payments
      .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 10);

    res.status(200).json({
      totalRevenue,
      totalUsers: users.length,
      totalArticles: Object.keys(articlesObj).length,
      dailyPlanCount,
      weeklyPlanCount,
      recentPayments
    });
  } catch (error) {
    console.error('Failed to fetch analytics:', error);
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
}
