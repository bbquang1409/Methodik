const readerFirebase = {
  apiKey: "AIzaSyDNbheiHAPiMfw0NSlamt8wlu0PgPRZhQo",
  authDomain: "mein-app-quang.firebaseapp.com",
  projectId: "mein-app-quang",
  storageBucket: "mein-app-quang.firebasestorage.app",
  messagingSenderId: "215855240355",
  appId: "1:215855240355:web:90ccbd1a6f6796b6005b16",
  measurementId: "G-8V1SEDSLFT"
};
// Per-browser account pinning is enforced in account.js. Server rules must enforce UID ownership.
function readerOwner(user){return Boolean(user.uid)}
