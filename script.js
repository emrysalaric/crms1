const CONFIG={companyName:"MAHARLIKA",contactEmail:"emrysalaric84@gmail.com",accent:"#00e5ff"};
document.documentElement.style.setProperty("--cyan",CONFIG.accent);
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
const menu=document.querySelector(".menu"),nav=document.getElementById("nav");
menu?.addEventListener("click",()=>nav.classList.toggle("open"));
document.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
const form=document.getElementById("contactForm");
form?.addEventListener("submit",e=>{e.preventDefault();const n=document.getElementById("name").value,e=document.getElementById("email").value,m=document.getElementById("message").value;location.href=`mailto:${CONFIG.contactEmail}?subject=${encodeURIComponent("Maharlika website inquiry from "+n)}&body=${encodeURIComponent("Name: "+n+"\nEmail: "+e+"\n\n"+m)}`;});
