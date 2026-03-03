import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDw5jkhsVsV4iFhoy_qg9CUcGuRghhvw_U",
  authDomain: "stockracer-9993c.firebaseapp.com",
  projectId: "stockracer-9993c",
  storageBucket: "stockracer-9993c.firebasestorage.app",
  messagingSenderId: "949452164686",
  appId: "1:949452164686:web:ebeb7506a61725cebe7d1f",
  measurementId: "G-SEGY3GW39Z",
};

export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
