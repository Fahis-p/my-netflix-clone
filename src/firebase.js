
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth/cordova";
import { addDoc, collection, getFirestore } from "firebase/firestore/lite";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyBkKYsWPzlOoUAeiCklrusNMcaWSPd7rN4",
  authDomain: "netflix-clone-e0e7e.firebaseapp.com",
  projectId: "netflix-clone-e0e7e",
  storageBucket: "netflix-clone-e0e7e.firebasestorage.app",
  messagingSenderId: "944950041124",
  appId: "1:944950041124:web:2ca2cc39dd1996597d56b1",
  measurementId: "G-JF56DWPS98"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password)=>{
       try {
        const res = await createUserWithEmailAndPassword(auth, email, password );      
        const user = res.user;
        await addDoc(collection(db, "user"), {
             uid: user.uid,
             name,
             authProvider: "local",
             email,
        });
           
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));
       }
}

const login = async (email, password)=>{
   try {
      await signInWithEmailAndPassword(auth, email, password);
   } catch (error) {
    console.log(error);
    toast.error(error.code.split('/')[1].split('-').join(" "));
   }
}

const logout = ()=>{
   signOut(auth);
}

export {auth, db, login, signup, logout };