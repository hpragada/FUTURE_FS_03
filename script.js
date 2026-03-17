function reserveTable(){

alert("Please Sign In First To Reserve A Table");

window.location.href = "signin.html";

}
function toggleMenu(){

let menu=document.getElementById("dropdownMenu")

if(menu.style.display==="flex"){
menu.style.display="none"
}else{
menu.style.display="flex"
}

}