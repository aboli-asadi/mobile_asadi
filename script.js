const langButton=document.getElementById("langSwitch");
const menuButton=document.getElementById("menuToggle");
const nav=document.getElementById("mainNav");
let currentLang="fa";
function setLanguage(lang){
  currentLang=lang;
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==="fa"?"rtl":"ltr";
  document.querySelectorAll("[data-fa][data-en]").forEach(el=>{
    el.textContent=el.dataset[lang];
  });
  langButton.innerHTML=lang==="fa"?"<span>FA</span><b>EN</b>":"<b>FA</b><span>EN</span>";
  document.title=lang==="fa"?"موبایل اسدی | Asadi Mobile":"Asadi Mobile | Professional Phone Repair";
}
langButton.addEventListener("click",()=>setLanguage(currentLang==="fa"?"en":"fa"));
menuButton.addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
