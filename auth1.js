// 🔥 FIREBASE IMPORTS
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js"
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js"

// 🔥 CONFIG
const firebaseConfig = {
apiKey:"YOUR_API_KEY",
authDomain:"rika-noir.firebaseapp.com",
projectId:"rika-noir",
storageBucket:"rika-noir.appspot.com",
messagingSenderId:"828486617893",
appId:"1:828486617893:web:c4f39b09f4996b42c528cc"
}

// INIT
const app = initializeApp(firebaseConfig)
const auth = getAuth(app)

// 🔥 AUTO LOGIN CHECK
onAuthStateChanged(auth,(user)=>{

if(user){

// save to localStorage (sync)
localStorage.setItem("user", JSON.stringify({
name: user.displayName || user.email.split("@")[0],
email: user.email,
photo: user.photoURL
}))

}else{

// remove user
localStorage.removeItem("user")

// 🔒 PROTECT PAGE
if(window.location.pathname.includes("profile.html")){
window.location.href = "signin.html"
}

}

})

// 🔥 LOGOUT GLOBAL
window.logout = function(){
signOut(auth).then(()=>{
localStorage.removeItem("user")
window.location.href="signin.html"
})
}