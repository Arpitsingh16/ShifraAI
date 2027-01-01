import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "shifraai-6f4a6.firebaseapp.com",
  projectId: "shifraai-6f4a6",
  storageBucket: "shifraai-6f4a6.firebasestorage.app",
  messagingSenderId: "481074681627",
  appId: "1:481074681627:web:989087babb303a011f65be",
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };