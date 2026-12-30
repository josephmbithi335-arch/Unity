importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: "AIzaSyB4kHx9g47F4VG0DxRzVlqM-Ks13v1o2Fc",
  authDomain: "unity-ae9a8.firebaseapp.com",
  projectId: "unity-ae9a8",
  storageBucket: "unity-ae9a8.firebasestorage.app",
  messagingSenderId: "575639433898",
  appId: "1:575639433898:web:d1d34e80735dff91f316d3"
});
firebase.messaging(); // shows incoming notifications when the app is closed
