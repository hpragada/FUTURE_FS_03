import { db, auth } from "./firebase.js"
import { addDoc, collection } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js"

export async function bookTable(date,time,guests){

let user = auth.currentUser

await addDoc(collection(db,"bookings"),{
userId:user.uid,
email:user.email,
date,
time,
guests,
status:"confirmed"
})

alert("Table Booked 🍽")
}