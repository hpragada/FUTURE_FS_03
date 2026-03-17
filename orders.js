import { db, auth } from "./firebase.js"
import { addDoc, collection } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js"

export async function placeOrder(cart){

let user = auth.currentUser

if(!user){
alert("Login first")
return
}

await addDoc(collection(db,"orders"),{
userId: user.uid,
email: user.email,
items: cart,
total: cart.reduce((sum,i)=>sum+i.price,0),
status:"placed",
createdAt: new Date()
})

alert("Order saved 🔥")
}