// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth,GoogleAuthProvider} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewai-1dcd0.firebaseapp.com",
  projectId: "interviewai-1dcd0",
  storageBucket: "interviewai-1dcd0.firebasestorage.app",
  messagingSenderId: "202290702373",
  appId: "1:202290702373:web:7f54d7acd4d1b8b0b0b7cc"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider();
export {auth,provider}