// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDiGusfpfWqQLTj8aFNJF41gnpED01rIiA",
  authDomain: "varsha-4f4c8.firebaseapp.com",
  projectId: "varsha-4f4c8",
  storageBucket: "varsha-4f4c8.firebasestorage.app",
  messagingSenderId: "723028417289",
  appId: "1:723028417289:web:2eb230674c3849cd0311d8",
  measurementId: "G-W91E1MN075"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();