
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCnb3quxG_rkkxe5SmNlzXfB70b1CbrDWI",
  authDomain: "pureenza-81408.firebaseapp.com",
  projectId: "pureenza-81408",
  storageBucket: "pureenza-81408.firebasestorage.app",
  messagingSenderId: "57528054308",
  appId: "1:57528054308:web:d66993935395f9d7e4deb1",
  measurementId: "G-2RB536J2R0"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
