"use strict";
// Public teaser clock only; the main application owns its own game clock.
const releaseAt=Date.parse("2026-12-31T14:00:00Z");
const playerUrl="https://goreadyconsulting.github.io/1473-2027/";
const gateImage="assets/portal-gate.webp", originalImage="assets/portal-front.webp";
const views=[
 {name:"The threshold",src:gateImage,zoom:1,origin:"50% 50%",position:"50% 50%",entry:true},
 {name:"Western ruins",src:gateImage,zoom:1.85,origin:"16% 54%",position:"13% 50%",entry:false},
 {name:"Carved crest",src:gateImage,zoom:2.05,origin:"50% 10%",position:"50% 10%",entry:false},
 {name:"Eastern ruins",src:gateImage,zoom:1.85,origin:"84% 55%",position:"87% 50%",entry:false},
 {name:"Closer approach",src:originalImage,zoom:1.06,origin:"50% 50%",position:"50% 50%",entry:true}
];
const $=id=>document.getElementById(id),world=document.querySelector(".world"),gate=$("gate"),layers=[$("sceneA"),$("sceneB")],strip=$("assetStrip");
let selected=0,shown=0,request=0;
function frame(img,v){img.style.setProperty("--zoom",v.zoom);img.style.setProperty("--origin",v.origin);img.style.setProperty("--position",v.position)}
function paint(){const v=views[selected];$("viewName").textContent=v.name.toUpperCase();[...strip.children].forEach((b,i)=>b.setAttribute("aria-pressed",String(i===selected)));$("enter").hidden=!v.entry;world.classList.toggle("detail",!v.entry)}
async function show(i){const ticket=++request,v=views[i],next=1-shown,img=layers[next];img.src=v.src;frame(img,v);try{await img.decode()}catch{return}if(ticket!==request)return;layers[shown].classList.remove("active");img.classList.add("active");shown=next;selected=i;paint()}
views.forEach((v,i)=>{const b=document.createElement("button"),wrap=document.createElement("span"),img=document.createElement("img"),label=document.createElement("span");b.type="button";b.className="asset-thumb";b.setAttribute("aria-label",v.name);wrap.className="thumb-frame";img.src=v.src;img.alt="";img.draggable=false;frame(img,v);wrap.append(img);label.textContent=v.name;b.append(wrap,label);b.addEventListener("click",()=>show(i));strip.append(b)});frame(layers[0],views[0]);paint();
function remaining(now){return Math.max(0,Math.ceil((releaseAt-now)/1000))}
function tick(){const total=remaining(Date.now()),values=[Math.floor(total/86400),Math.floor(total%86400/3600),Math.floor(total%3600/60),total%60];["days","hours","minutes","seconds"].forEach((id,i)=>{$(id).textContent=String(values[i]).padStart(2,"0")});const open=total===0;$("status").classList.toggle("open",open);$("statusText").textContent=open?"OPEN":"SEALED";$("entryLabel").textContent=open?"Cross the threshold":"Touch the portal";$("gateKicker").textContent=open?"THE THRESHOLD IS OPEN":"THE THRESHOLD IS SEALED";$("gateTitle").textContent=open?"The Crossing awaits":"No Entry";$("gateText").textContent=open?"The passage between worlds has opened.":"The passage between worlds is not yet open.";$("clock").hidden=open;$("crossLink").hidden=!open;if(open){$("crossLink").href=playerUrl}else{$("crossLink").removeAttribute("href")}}
$("enter").addEventListener("click",()=>{tick();if(!gate.open)gate.showModal()});$("close").addEventListener("click",()=>gate.close());$("return").addEventListener("click",()=>gate.close());$("crossLink").addEventListener("click",e=>{if(remaining(Date.now())>0){e.preventDefault();tick()}});gate.addEventListener("click",e=>{if(e.target===gate){const r=gate.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)gate.close()}});gate.addEventListener("close",()=>{if(!$("enter").hidden)$("enter").focus()});tick();setInterval(tick,1000);document.addEventListener("visibilitychange",tick);
