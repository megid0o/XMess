import { initializeApp } from 'firebase/app';
import { getAuth, updateProfile } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyCUAMZl0Esai9vZu1SZXS1i7RKWLCnnPqU",
  authDomain: "my-rn-app-f96e0.firebaseapp.com",
  projectId: "my-rn-app-f96e0",
  storageBucket: "my-rn-app-f96e0.firebasestorage.app",
  messagingSenderId: "671123295838",
  appId: "1:671123295838:web:d9a495ae501658ffd06ecf",
  measurementId: "G-4M78FFVVL6"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export { updateProfile };
export default app;