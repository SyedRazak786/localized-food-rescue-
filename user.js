import { auth, db } from "./firebase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js";

// Get current logged-in user data
export function loadUser(callback){

  onAuthStateChanged(auth, async (user) => {

    if(user){

      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);

      if(docSnap.exists()){
        callback(docSnap.data(), user.uid);
      }

    } else {
      window.location.href = "login.html";
    }

  });

}