
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAkBTwGbfkeEw1zFw8SHWdrvOzZi1QiguY",
  authDomain: "teamcheck-2026.firebaseapp.com",
  projectId: "teamcheck-2026",
  storageBucket: "teamcheck-2026.firebasestorage.app",
  messagingSenderId: "799318471725",
  appId: "1:799318471725:web:b7a7a86dd254d6959f74a4",
  measurementId: "G-VXX6P1RFRD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);
