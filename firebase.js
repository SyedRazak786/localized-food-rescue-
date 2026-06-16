import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAL8wURXS-od-ZTbmMgTjOrXhZ5M0awCR4",
  authDomain: "localized-food-rescue-c78a4.firebaseapp.com",
  projectId: "localized-food-rescue-c78a4",
  storageBucket: "localized-food-rescue-c78a4.firebasestorage.app",
  messagingSenderId: "701824510774",
  appId: "1:701824510774:web:c6257f82eb786bbd402197"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth (login/register)
export const auth = getAuth(app);

// Database (store donor/taker/volunteer data)
export const db = getFirestore(app);