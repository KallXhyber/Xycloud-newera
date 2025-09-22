// lib/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDt5U2y-YBpqjhTXZIVWT8IHPtQ5HKtNjM",
  authDomain: "xycloud-website.firebaseapp.com",
  projectId: "xycloud-website",
  storageBucket: "xycloud-website.firebasestorage.app",
  messagingSenderId: "1013045441950",
  appId: "1:1013045441950:web:8eb35e616c2806c4aa928f"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);