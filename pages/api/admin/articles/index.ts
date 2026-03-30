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

  if (req.method === 'GET') {
    try {
      const snapshot = await adminDb.ref('articles').orderByChild('publishedAt').limitToLast(100).once('value');
      const articlesObj = snapshot.val() || {};
      
      const articles = Object.keys(articlesObj).map(key => ({
        id: key,
        ...articlesObj[key]
      })).reverse();

      res.status(200).json({ articles });
    } catch (error) {
      console.error('Failed to fetch articles:', error);
      res.status(500).json({ error: 'Failed to fetch articles' });
    }
  } else if (req.method === 'POST') {
    try {
      const articleData = {
        ...req.body,
        publishedAt: new Date().toISOString(),
        source: 'Admin',
        tags: []
      };

      const newRef = adminDb.ref('articles').push();
      await newRef.set(articleData);
      
      res.status(201).json({ id: newRef.key, ...articleData });
    } catch (error) {
      console.error('Failed to create article:', error);
      res.status(500).json({ error: 'Failed to create article' });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}
