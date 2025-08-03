import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getAnalytics, isSupported } from 'firebase/analytics';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCqKsJ8wiFSYdRQVuIiCYQcj-2EcoIxqjY",
  authDomain: "college-great-app.firebaseapp.com",
  projectId: "college-great-app",
  storageBucket: "college-great-app.firebasestorage.app",
  messagingSenderId: "969810498554",
  appId: "1:969810498554:web:7e62a3ee10da172d70ca43",
  measurementId: "G-JGPE4M89X9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Auth
export const auth = getAuth(app);

// Initialize Analytics only if supported
const initAnalytics = async () => {
  try {
    if (await isSupported()) {
      return getAnalytics(app);
    }
    return null;
  } catch (e) {
    console.log("Analytics not supported", e);
    return null;
  }
};

export const analytics = initAnalytics();