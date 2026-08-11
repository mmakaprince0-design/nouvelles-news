// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDukvUHmri7SgauqAx1rSYX5-vgvo2wvWk",
  authDomain: "nouvelles-news.firebaseapp.com",
  projectId: "nouvelles-news",
  storageBucket: "nouvelles-news.firebasestorage.app",
  messagingSenderId: "40164772848",
  appId: "1:40164772848:web:6b8f2500c8f82c521d6b35",
  measurementId: "G-0ZCG3P24XN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);