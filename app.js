"use strict";
const releaseAt = Date.parse("2026-12-31T14:00:00Z");
const views=[{id:"front",name:"The approach"},{id:"west",name:"Western arch"},{id:"side",name:"Outer passage"},{id:"rear",name:"Far side"},{id:"east",name:"Eastern arch"}];
const $=id=>document.getElementById(id), gate=$("gate"), world=$("world"), layers=[$("sceneA"),$("sceneB")];
let selected=0, shown=0, request=0, touch=null;
const fallback=id=>"assets/portal-"+id+".svg";
const preferred=id=>"assets/portal-"+id+".webp";
const cache=new Map();
function loadView(id){if(!cache.has(id))cache.set(id,new Promise(resolve=>{const image=new Image();image.onload=()=>resolve(image.src);image.onerror=()=>resolve(fallback(id));image.src=preferred(id)}));return cache.get(id)}
function paintNav(){ $("viewName").textContent=views[selected].name.toUpperCase(); [...$("dots").children].forEach((b,i)=>b.setAttribute("aria-current",String(i===selected))); }
async function show(index){selected=(index+views.length)%views.length;paintNav();const ticket=++request;const src=await loadView(views[selected].id);if(ticket!==request)return;const next=1-shown;const incoming=layers[next];incoming.src=src;try{await incoming.decode()}catch{incoming.src=fallback(views[selected].id);try{await incoming.decode()}catch{return}}if(ticket!==request)return;layers[shown].classList.remove("active");incoming.classList.add("active");shown=next;loadView(views[(selected+1)%views.length].id);loadView(views[(selected+views.length-1)%views.length].id)}
views.forEach((v,i)=>{const b=document.createElement("button");b.type="button";b.className="dot";b.setAttribute("aria-label",v.name);b.addEventListener("click",()=>show(i));$("dots").append(b)});paintNav();
loadView("front").then(src=>{if(request===0)layers[0].src=src});views.forEach(v=>loadView(v.id));
$("prev").addEventListener("click",()=>show(selected-1));$("next").addEventListener("click",()=>show(selected+1));
function tick(){const total=Math.max(0,Math.ceil((releaseAt-Date.now())/1000));const values=[Math.floor(total/86400),Math.floor(total%86400/3600),Math.floor(total%3600/60),total%60];["days","hours","minutes","seconds"].forEach((id,i)=>{$(id).textContent=String(values[i]).padStart(2,"0")});if(total===0){$("gateText").textContent="The appointed hour has arrived. The passage awaits activation.";}}
$("enter").addEventListener("click",()=>{tick();if(!gate.open)gate.showModal()});$("close").addEventListener("click",()=>gate.close());$("return").addEventListener("click",()=>gate.close());gate.addEventListener("click",e=>{if(e.target===gate){const r=gate.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)gate.close()}});gate.addEventListener("close",()=>$("enter").focus());
document.addEventListener("keydown",e=>{if(gate.open||e.altKey||e.ctrlKey||e.metaKey)return;if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();show(selected+(e.key==="ArrowLeft"?-1:1))}});
world.addEventListener("touchstart",e=>{touch=e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null},{passive:true});world.addEventListener("touchend",e=>{if(!touch)return;const t=e.changedTouches[0],dx=t.clientX-touch.x,dy=t.clientY-touch.y;touch=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4)show(selected+(dx<0?1:-1))},{passive:true});world.addEventListener("touchcancel",()=>{touch=null},{passive:true});
tick();setInterval(tick,1000);document.addEventListener("visibilitychange",tick);
