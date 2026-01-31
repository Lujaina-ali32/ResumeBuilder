import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBGRKISe_GTorTG_xV2lVfNLQUh6EOVLI0",
  authDomain: "hackathon-a320f.firebaseapp.com",
  projectId: "hackathon-a320f",
  storageBucket: "hackathon-a320f.firebasestorage.app",
  messagingSenderId: "1086588334782",
  appId: "1:1086588334782:web:b8d3d8ef63ccaea0bca4ef",
  measurementId: "G-EXR34DHSSC"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const realtimeDB = getDatabase(app);