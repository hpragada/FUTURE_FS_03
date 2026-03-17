// Firebase imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
getAuth,
createUserWithEmailAndPassword,
signInWithEmailAndPassword,
GoogleAuthProvider,
signInWithPopup,
signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
getFirestore,
collection,
addDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
apiKey: "AIzaSyAyKFb5ZONZV0pcUhUX2VgoM4zZ_OgxKqY",
authDomain: "rika-noir.firebaseapp.com",
projectId: "rika-noir",
storageBucket: "rika-noir.firebasestorage.app",
messagingSenderId: "828486617893",
appId: "1:828486617893:web:c4f39b09f4996b42c528cc"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

export {
auth,
db,
collection,
addDoc,
createUserWithEmailAndPassword,
signInWithEmailAndPassword,
GoogleAuthProvider,
signInWithPopup,
signOut
};
