// Server-only module - DO NOT import in client components
let admin: any;
let adminDb: any;

if (typeof window === 'undefined') {
  admin = require('firebase-admin');
  
  if (!admin.apps.length) {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_ADMIN_PROJECT_ID,
        clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, '\n')
      }),
      databaseURL: 'https://scannews-default-rtdb.firebaseio.com'
    });
  }
  
  adminDb = admin.database();
}

export const adminAuth = admin?.auth();
export { adminDb };
export default admin;
