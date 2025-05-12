import { initializeApp } from "firebase/app";
import { getAuth }       from "firebase/auth";
import { getDatabase }   from "firebase/database";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDp1MIPt7_wmWYrur6_zA-CZWopRqvwl1s",
    authDomain: "revieuer.firebaseapp.com",
    databaseURL: "https://revieuer-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "revieuer",
    storageBucket: "revieuer.firebasestorage.app",
    messagingSenderId: "695225681228",
    appId: "1:695225681228:web:a609d64c4e1264ac427be9"
};

const app  = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db   = getDatabase(app);
export default app;