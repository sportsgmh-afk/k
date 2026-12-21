// Firebase SDK Import (Modular v10)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

// আপনার LiSpo প্রজেক্টের কনফিগারেশন (apiKey-এর শেষের অংশটি আপনার Firebase Console থেকে মিলিয়ে নেবেন)
const firebaseConfig = {
  apiKey: "AIzaSyDn9a38R99n_OeydNIyFBG4oMbnV1KBwk4",
  authDomain: "lispo8609.firebaseapp.com",
  projectId: "lispo8609",
  storageBucket: "lispo8609.firebasestorage.app",
  messagingSenderId: "1088368292893",
  appId: "1:1088368292893:web:2d1cd2a149c9a0184dc2f4",
  measurementId: "G-0CNDF02GWB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getDatabase(app);
