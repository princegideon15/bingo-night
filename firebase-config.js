/* Binguhan — Firebase settings for Google sign-in.
   Paste the values from Firebase console → Project settings → Your apps → Web app → SDK setup and configuration ("Config").
   Keep this file in the same folder as index.html. These values are safe to publish;
   your Firestore security rules are what protect each player's saved progress.
   To turn sign-in off, set window.FIREBASE_CONFIG = null; */
window.FIREBASE_CONFIG = {
  apiKey: "PASTE-YOUR-API-KEY",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.firebasestorage.app",
  messagingSenderId: "000000000000",
  appId: "1:000000000000:web:0000000000000000"
};
