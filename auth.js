import { auth, db } from "./firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";

import {
  setDoc,
  doc
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js";


// ✅ REGISTER USER
export async function registerUser(email, password, role, name, phone, location) {
  try {
    
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);

    const user = userCredential.user;

    // Save extra details in Firestore
    await setDoc(doc(db, "users", user.uid), {
      name: name,
      email: email,
      phone: phone,
      role: role,
      location: location
    });

    alert("Registration Successful ✅");

    // Redirect based on role
    if(role === "donor"){
      window.location.href = "donor-dashboard.html";
    }
    else if(role === "taker"){
      window.location.href = "taker-dashboard.html";
    }
    else{
      window.location.href = "volunteer-dashboard.html";
    }

  } catch(error){
    alert(error.message);
  }
}


// ✅ LOGIN USER
export async function loginUser(email, password, role) {
  try {

    await signInWithEmailAndPassword(auth, email, password);

    alert("Login Successful ✅");

    if(role === "donor"){
      window.location.href = "donor-dashboard.html";
    }
    else if(role === "taker"){
      window.location.href = "taker-dashboard.html";
    }
    else{
      window.location.href = "volunteer-dashboard.html";
    }

  } catch(error){
    alert(error.message);
  }
}