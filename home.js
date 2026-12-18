"use strict";
const menuButton=document.getElementById("menuButton");
const mainNav=document.getElementById("mainNav");
if(menuButton&&mainNav){
  menuButton.addEventListener("click",()=>{
    const open=mainNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded",String(open));
    menuButton.setAttribute("aria-label",open?"Close menu":"Open menu");
  });
  mainNav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
    mainNav.classList.remove("open");
    menuButton.setAttribute("aria-expanded","false");
    menuButton.setAttribute("aria-label","Open menu");
  }));
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape"){
      mainNav.classList.remove("open");
      menuButton.setAttribute("aria-expanded","false");
      menuButton.setAttribute("aria-label","Open menu");
    }
  });
}