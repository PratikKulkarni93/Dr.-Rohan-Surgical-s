function msg(){return "Hello Dr. Rohan Surgical’s,\nName: "+n.value+"\nPhone: "+p.value+"\nProduct: "+pr.value+"\nDetails: "+m.value}
f.addEventListener("submit",function(e){e.preventDefault();window.open("https://wa.me/"+NUM+"?text="+encodeURIComponent(msg()),"_blank","noopener")});
em.onclick=function(){if(!f.reportValidity())return;location.href="mailto:info@drrohans.in?subject="+encodeURIComponent("Inquiry: "+pr.value)+"&body="+encodeURIComponent(msg())};
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});document.querySelectorAll(".rv").forEach(function(x){io.observe(x)});
document.querySelectorAll(".rv").forEach(function(x,i){x.style.setProperty("--d",i%4)});
var hero=document.getElementById("top");hero.addEventListener("pointermove",function(e){var r=hero.getBoundingClientRect();hero.style.setProperty("--mx",(e.clientX-r.left)+"px");hero.style.setProperty("--my",(e.clientY-r.top)+"px")});
addEventListener("scroll",function(){var h=document.documentElement;document.getElementById("pg").style.width=(scrollY/(h.scrollHeight-innerHeight)*100)+"%"},{passive:true});
if(matchMedia("(hover:hover)").matches)document.querySelectorAll(".pc").forEach(function(c){c.addEventListener("pointermove",function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform="perspective(800px) rotateY("+x*8+"deg) rotateX("+(-y*8)+"deg) translateY(-6px)"});c.addEventListener("pointerleave",function(){c.style.transform=""})});
/* ---- enhancements ---- */
(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
/* theme toggle (remembers choice) */
var root=document.documentElement,tb=$("#theme");
function setTheme(t,save){root.setAttribute("data-theme",t);if(tb){tb.setAttribute("aria-pressed",t==="dark");tb.textContent=t==="dark"?"☀":"☾";tb.setAttribute("aria-label",t==="dark"?"Switch to light theme":"Switch to dark theme")}if(save){try{localStorage.setItem("rohan-theme",t)}catch(e){}}}
var saved=null;try{saved=localStorage.getItem("rohan-theme")}catch(e){}
setTheme(saved||"light",false);
if(tb)tb.addEventListener("click",function(){setTheme(root.getAttribute("data-theme")==="dark"?"light":"dark",true)});
/* mobile menu */
var bg=$("#burger"),mn=$("#menu");
function menu(o){mn.classList.toggle("open",o);bg.setAttribute("aria-expanded",o);bg.textContent=o?"✕":"☰"}
if(bg){bg.addEventListener("click",function(){menu(!mn.classList.contains("open"))});$$("a",mn).forEach(function(a){a.addEventListener("click",function(){menu(false)})});addEventListener("keydown",function(e){if(e.key==="Escape")menu(false)})}
/* product filter */
$$(".fl button").forEach(function(b){b.addEventListener("click",function(){var k=b.dataset.f;$$(".fl button").forEach(function(x){x.setAttribute("aria-pressed",x===b)});$$("#cards .pc").forEach(function(c,i){var show=k==="all"||PR[i].k===k;c.hidden=!show})})});
/* tag cards with type; thumbnail rail highlights */
/* form: fill product select from data, validation, quote prefill */
var sel=$("#pr");
if(sel){sel.innerHTML=PR.map(function(p){return "<option>"+p.n+" gloves</option>"}).join("")+"<option>Diapers</option><option>Gloves and diapers</option>"}
var ph=$("#p");if(ph){ph.pattern="[0-9+\\s\\-]{10,15}";ph.title="Enter a valid phone number, 10 to 15 digits";ph.inputMode="tel"}
$$("[data-fill]").forEach(function(a){a.addEventListener("click",function(){if(sel)sel.value=a.dataset.fill})});
/* back to top */
var up=$("#up");if(up){addEventListener("scroll",function(){up.classList.toggle("show",scrollY>700)},{passive:true});up.addEventListener("click",function(){scrollTo({top:0,behavior:"smooth"})})}
/* active nav link */
var links=$$("nav a[href^='#']:not(.btn)"),secs=links.map(function(a){return $(a.getAttribute("href"))}).filter(Boolean);
var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id)})}})},{rootMargin:"-45% 0px -50% 0px"});secs.forEach(function(s){so.observe(s)});
})();
