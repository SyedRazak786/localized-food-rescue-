import { auth, db } from "./firebase.js";

import {
  createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";

import {
  setDoc,
  doc
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js";


// ===================== DEBUG CHECK =====================
console.log("register.js loaded");


// ===================== DONOR REGISTER =====================
window.registerDonor = async function () {

  console.log("Clicked donor button");

  const card = document.querySelector("#donor");

  if (!card) {
    console.log("ERROR: #donor section not found");
    return;
  }

  const inputs = card.querySelectorAll("input");

  console.log("Inputs found:", inputs.length);

  const name = inputs[0]?.value;
  const email = inputs[1]?.value;
  const phone = inputs[2]?.value;
  const address = inputs[3]?.value;
  const password = inputs[4]?.value;

  try {

    console.log("Donor register processing...");

    const userCred = await createUserWithEmailAndPassword(auth, email, password);

    await setDoc(doc(db, "users", userCred.user.uid), {
      name,
      email,
      phone,
      address,
      role: "donor"
    });

    alert("Donor Registered Successfully ✅");
    window.location.href = "donor-dashboard.html";

  } catch (error) {
    console.log(error);
    alert(error.message);
  }
};


// ===================== TAKER REGISTER =====================
window.registerTaker = async function () {

  console.log("Clicked taker button");

  const card = document.querySelector("#taker");

  if (!card) {
    console.log("ERROR: #taker section not found");
    return;
  }

  const inputs = card.querySelectorAll("input");

  const name = inputs[0]?.value;
  const email = inputs[1]?.value;
  const phone = inputs[2]?.value;
  const address = inputs[3]?.value;
  const needType = inputs[4]?.value;
  const password = inputs[5]?.value;

  try {

    const userCred = await createUserWithEmailAndPassword(auth, email, password);

    await setDoc(doc(db, "users", userCred.user.uid), {
      name,
      email,
      phone,
      address,
      needType,
      role: "taker"
    });

    alert("Taker Registered Successfully ✅");
    window.location.href = "taker-dashboard.html";

  } catch (error) {
    console.log(error);
    alert(error.message);
  }
};


// ===================== VOLUNTEER REGISTER =====================
window.registerVolunteer = async function () {

  console.log("Clicked volunteer button");

  const card = document.querySelector("#volunteer");

  if (!card) {
    console.log("ERROR: #volunteer section not found");
    return;
  }

  const inputs = card.querySelectorAll("input");

  const name = inputs[0]?.value;
  const email = inputs[1]?.value;
  const phone = inputs[2]?.value;
  const address = inputs[3]?.value;
  const area = inputs[4]?.value;
  const vehicle = inputs[5]?.value;
  const availability = inputs[6]?.value;
  const password = inputs[7]?.value;

  const location = document.getElementById("volunteerLocation")?.value;

  try {

    if (!email || !password) {
      alert("Email and Password required");
      return;
    }

    const userCred = await createUserWithEmailAndPassword(auth, email, password);

    await setDoc(doc(db, "users", userCred.user.uid), {
      name,
      email,
      phone,
      address,
      area,
      location,
      vehicle,
      availability,
      role: "volunteer"
    });

    alert("Volunteer Registered Successfully ✅");
    window.location.href = "volunteer-dashboard.html";

  } catch (error) {
    console.log(error);
    alert(error.message);
  }
};