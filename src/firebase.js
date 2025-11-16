// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBUQbgTKknGiUwGD4tRetQjecU_sJgGEvY",
  authDomain: "loginauth-517ab.firebaseapp.com",
  projectId: "loginauth-517ab",
  storageBucket: "loginauth-517ab.firebasestorage.app",    messagingSenderId: "110742253182",
  appId: "1:110742253182:web:3cb173ff83a78df291f22f",
  measurementId: "G-2T1YCH51M6"
};

// Firebase 초기화
const app = initializeApp(firebaseConfig);

// 🔥 React App.jsx에서 쓰는 auth export (이게 제일 중요)
export const auth = getAuth(app);
