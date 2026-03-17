import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
getAuth,
onAuthStateChanged,
signOut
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


// ✅ LOAD USER (LOCAL FIRST)
window.addEventListener("DOMContentLoaded",()=>{

let localUser = JSON.parse(localStorage.getItem("currentUser"));

if(localUser){
document.getElementById("userName").innerText = localUser.name;
document.getElementById("userEmail").innerText = localUser.email;
}

});


// 🔥 FIREBASE SYNC (backup)
onAuthStateChanged(auth,(user)=>{

if(user){

let data = {
name: user.displayName || "Customer",
email: user.email
};

localStorage.setItem("currentUser", JSON.stringify(data));

document.getElementById("userName").innerText = data.name;
document.getElementById("userEmail").innerText = data.email;

}

});


// 🚪 LOGOUT
window.logout = function(){

signOut(auth).then(()=>{

localStorage.removeItem("currentUser");

alert("Logged out successfully");

window.location.href="signin.html";

});

}