document.addEventListener("DOMContentLoaded", function(){

const transition = document.querySelector(".page-transition");

document.querySelectorAll("a").forEach(link => {

link.addEventListener("click", function(e){

let url = this.getAttribute("href");

if(!url) return;

e.preventDefault();

transition.classList.add("active");

setTimeout(function(){

window.location.href = url;

},500);

});

});

});