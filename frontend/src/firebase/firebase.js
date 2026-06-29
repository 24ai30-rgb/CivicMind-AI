import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD8G2GtgS2DxzZZBQpZkm5iQw4u4NZkMhM",
  authDomain: "civicmind-ai-8f093.firebaseapp.com",
  projectId: "civicmind-ai-8f093",
  storageBucket: "civicmind-ai-8f093.firebasestorage.app",
  messagingSenderId: "400883947602",
  appId: "1:400883947602:web:124f3705a032c5f6b1e78b",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);