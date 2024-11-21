// fireBase.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCY5f-8oTa1EE19-pblBfoyCaoVck75Cc4",
  authDomain: "digitalmoi.firebaseapp.com",
  projectId: "digitalmoi",
  storageBucket: "digitalmoi.firebasestorage.app",
  messagingSenderId: "827530546895",
  appId: "1:827530546895:web:a22c6c3983775e521ff1ba",
  measurementId: "G-R83DMX2THZ"
};

// Initialize Firebase app and auth
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);


export default app;
export const db = getFirestore(app);
