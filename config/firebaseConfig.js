// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAdWZUkB3p9udS5yFRergC9QWrv-c7xnsg",
  authDomain: "dine-fd023.firebaseapp.com",
  projectId: "dine-fd023",
  storageBucket: "dine-fd023.firebasestorage.app",
  messagingSenderId: "99923710248",
  appId: "1:99923710248:web:d6118a0dc2b04be7b8801d"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);