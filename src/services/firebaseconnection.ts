
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyCwswQx4LNU6tNPTJMEvpLlidnA2f4a2vw",
  authDomain: "tarefasplus-5681c.firebaseapp.com",
  projectId: "tarefasplus-5681c",
  storageBucket: "tarefasplus-5681c.firebasestorage.app",
  messagingSenderId: "43785888239",
  appId: "1:43785888239:web:b6bf70b4ca22119168561a"
};


const firebaseApp = initializeApp(firebaseConfig);

const db = getFirestore(firebaseApp)

export { db };