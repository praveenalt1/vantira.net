import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported as isAnalyticsSupported } from 'firebase/analytics';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase configuration for Vantira Dashboard
const firebaseConfig = {
  apiKey: 'AIzaSyAsxmZBzM6g2sR7zamSkODoBTlhshdpIGo',
  authDomain: 'altitude-projects-6a04b.firebaseapp.com',
  projectId: 'altitude-projects-6a04b',
  storageBucket: 'altitude-projects-6a04b.firebasestorage.app',
  messagingSenderId: '486616862449',
  appId: '1:486616862449:web:2630858d74ac34ee602350',
  measurementId: 'G-QM2ZJS3JBT',
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account',
});

// Initialize Analytics safely (only in supported browser contexts)
export let analytics: ReturnType<typeof getAnalytics> | null = null;
isAnalyticsSupported()
  .then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  })
  .catch(() => {
    analytics = null;
  });

export default app;
