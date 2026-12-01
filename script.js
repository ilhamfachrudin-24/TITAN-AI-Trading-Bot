/*
TITAN AI Landing Page v1.0
script.js
*/


// Mobile Menu

const menuButton = document.querySelector(".menu-btn");

const nav = document.querySelector("nav");


if(menuButton){

menuButton.addEventListener("click",()=>{

nav.classList.toggle("active");

});

}





// Close menu after click


const navLinks = document.querySelectorAll("nav a");


navLinks.forEach(link=>{


link.addEventListener("click",()=>{


if(nav){

nav.classList.remove("active");

}


});


});







// Scroll Animation


const observer = new IntersectionObserver(


(entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";


}


});


},


{

threshold:0.15

}



);






const animatedElements = document.querySelectorAll(

".market-card, .feature-card, .flow-card, .roadmap-card, .vision-box, .dashboard-section"

);





animatedElements.forEach(element=>{


element.style.opacity="0";

element.style.transform="translateY(40px)";

element.style.transition="all .7s ease";


observer.observe(element);


});







// Footer Year Update


const copyright = document.querySelector(".copyright");


if(copyright){


copyright.innerHTML =

"© " + new Date().getFullYear() +

" TITAN AI. All rights reserved.";


}







// Button Hover Effect


const buttons = document.querySelectorAll(

".primary-btn, .secondary-btn"

);



buttons.forEach(button=>{


button.addEventListener("mouseenter",()=>{


button.style.transform="translateY(-3px)";


});




button.addEventListener("mouseleave",()=>{


button.style.transform="translateY(0)";


});


});






console.log(

"TITAN AI Landing Page Loaded Successfully 🤖"

);
