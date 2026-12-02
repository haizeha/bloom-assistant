import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: "AIzaSyDYUOmQ8Sdw2phVpiaZpclZKSZdoKDBHyM",
    authDomain: "bloom-assistant-a58b1.firebaseapp.com",
    projectId: "bloom-assistant-a58b1",
    storageBucket: "bloom-assistant-a58b1.firebasestorage.app",
    messagingSenderId: "1018690340256",
    appId: "1:1018690340256:web:e2a33f6433dce8e98e50c5"
  };

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);