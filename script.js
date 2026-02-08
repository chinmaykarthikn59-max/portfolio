import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
import { getDatabase, ref, push } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-database.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBp9or2eEg5XgApuqMVpVrEjeDANvX4BZ4",
  authDomain: "portfolio-94c2a.firebaseapp.com",
  databaseURL: "https://portfolio-94c2a-default-rtdb.firebaseio.com",
  projectId: "portfolio-94c2a",
  storageBucket: "portfolio-94c2a.firebasestorage.app",
  messagingSenderId: "863332194466",
  appId: "1:863332194466:web:520c73615e74d2771cdffb"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const feedbackRef = ref(database, "feedbacks");

// Form
const form = document.getElementById("feedbackForm");
const status = document.getElementById("status");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  push(feedbackRef, {
    name: name,
    email: email,
    message: message,
    createdAt: new Date().toISOString()
  })
  .then(() => {
    status.textContent = "Feedback sent successfully 🚀";
    status.style.color = "lightgreen";
    form.reset();
  })
  .catch((error) => {
    status.textContent = "Error sending feedback ❌";
    status.style.color = "red";
    console.error(error);
  });
});
