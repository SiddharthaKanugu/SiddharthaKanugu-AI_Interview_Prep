// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from "@firebase/auth";
import {getFirestore} from "@firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDSSPfXbqRc8xgOx95Gf3Yypz_E30ycxfs",
  authDomain: "sid-s-interview-prep.firebaseapp.com",
  databaseURL: "https://sid-s-interview-prep-default-rtdb.firebaseio.com",
  projectId: "sid-s-interview-prep",
  storageBucket: "sid-s-interview-prep.firebasestorage.app",
  messagingSenderId: "537428246986",
  appId: "1:537428246986:web:81e679b627ba952d150f33",
  measurementId: "G-CMWBP0WG9R"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);