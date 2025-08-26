import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDNn8zT_Qtm2cV00gFj2x8u7we_fE4lBAE",
  authDomain: "mini-hackatoon-project.firebaseapp.com",
  projectId: "mini-hackatoon-project",
  storageBucket: "mini-hackatoon-project.firebasestorage.app",
  messagingSenderId: "1085362833758",
  appId: "1:1085362833758:web:89e82fa7c02938e88427cf",
  measurementId: "G-P54Y0DYMEB"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
