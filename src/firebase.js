// Import the functions you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; // ✅ Import Authentication

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA1JILboGubkSCX2o_TVjNQb0Oi04hAqeI",
  authDomain: "ai-job-market-place.firebaseapp.com",
  projectId: "ai-job-market-place",
  storageBucket: "ai-job-market-place.appspot.com", // ✅ FIXED THIS LINE
  messagingSenderId: "46818321133",
  appId: "1:46818321133:web:bf0197e9a8003a2f41e2e4",
  measurementId: "G-H8L3CJSC14",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Initialize Firebase Authentication
const auth = getAuth(app);

export { auth };
