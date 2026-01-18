import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBiEA4LFaafXFbwpMhd_G39dk884FA2T2Q",
  authDomain: "assignmet2-34220.firebaseapp.com",
  projectId: "assignmet2-34220",
  storageBucket: "assignmet2-34220.firebasestorage.app",
  messagingSenderId: "184430324809",
  appId: "1:184430324809:web:4b5d4492876b14686b6398"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth };
