// Server-only module - DO NOT import in client components
let jwt: any;

if (typeof window === 'undefined') {
  jwt = require('jsonwebtoken');
}

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export interface SessionPayload {
  userId: string;
  phone: string;
  plan: 'daily' | 'weekly';
  expiresAt: number;
  deviceId: string;
}

export function generateToken(payload: SessionPayload): string {
  if (typeof window !== 'undefined') {
    throw new Error('Token generation can only be done on the server');
  }
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token: string): SessionPayload | null {
  if (typeof window !== 'undefined') {
    throw new Error('Token verification can only be done on the server');
  }
  try {
    return jwt.verify(token, JWT_SECRET) as SessionPayload;
  } catch {
    return null;
  }
}

export function generateDeviceId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}
