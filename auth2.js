import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
getAuth,
createUserWithEmailAndPassword,
GoogleAuthProvider,
signInWithPopup
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
apiKey:"YOUR_API_KEY",
authDomain:"rika-noir.firebaseapp.com",
projectId:"rika-noir",
storageBucket:"rika-noir.appspot.com",
messagingSenderId:"828486617893",
appId:"1:828486617893:web:c4f39b09f4996b42c528cc"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// 🔥 EXPORT FUNCTIONS
export async function signupUser(email,password){
try{
let userCredential = await createUserWithEmailAndPassword(auth,email,password);

let user = userCredential.user;

localStorage.setItem("currentUser", JSON.stringify({
name: email.split("@")[0],
email: user.email
}));

return { success:true };

}catch(err){
return { success:false, message:err.message };
}
}

export async function googleSignupUser(){
try{
const provider = new GoogleAuthProvider();

let result = await signInWithPopup(auth,provider);

let user = result.user;

localStorage.setItem("currentUser", JSON.stringify({
name: user.displayName || "Google User",
email: user.email
}));

return { success:true };

}catch(err){
return { success:false };
}
}