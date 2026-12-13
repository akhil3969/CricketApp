import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

// Values come from the .env file (see .env.example and the README).
const firebaseConfig = {
    apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
    authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
    storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.REACT_APP_FIREBASE_APP_ID,
};

export const isFirebaseConfigured = Boolean(firebaseConfig.apiKey);

// getAuth() throws without an API key, which would crash the whole site,
// so auth stays null until Firebase is configured.
export const auth = isFirebaseConfigured ? getAuth(initializeApp(firebaseConfig)) : null;

export const googleProvider = new GoogleAuthProvider();

export const FIREBASE_NOT_CONFIGURED =
    'Login is not set up yet. Add your Firebase keys to the .env file (see README).';

export function getAuthErrorMessage(error) {
    switch (error?.code) {
        case 'auth/invalid-credential':
        case 'auth/wrong-password':
        case 'auth/user-not-found':
            return 'Incorrect email or password.';
        case 'auth/invalid-email':
            return 'Please enter a valid email address.';
        case 'auth/email-already-in-use':
            return 'An account with this email already exists. Try logging in.';
        case 'auth/weak-password':
            return 'Password must be at least 6 characters.';
        case 'auth/too-many-requests':
            return 'Too many attempts. Please wait a moment and try again.';
        case 'auth/popup-closed-by-user':
            return 'Google sign-in was cancelled.';
        case 'auth/configuration-not-found':
            return 'Firebase Authentication is not set up. In the Firebase console, open Build > Authentication and click "Get started".';
        case 'auth/operation-not-allowed':
            return 'This sign-in method is turned off. Enable it in the Firebase console under Authentication > Sign-in method.';
        case 'auth/network-request-failed':
            return 'Network error. Check your internet connection.';
        default:
            return error?.message || 'Something went wrong. Please try again.';
    }
}
