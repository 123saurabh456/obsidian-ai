// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "obsidian-ai-3e893.firebaseapp.com",
  projectId: "obsidian-ai-3e893",
  storageBucket: "obsidian-ai-3e893.firebasestorage.app",
  messagingSenderId: "27748483104",
  appId: "1:27748483104:web:0a236171bdc70523cefc45"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig)
export const auth=getAuth(app)
export const googleProvider=new GoogleAuthProvider()