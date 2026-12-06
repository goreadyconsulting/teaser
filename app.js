"use strict";
const releaseAt=Date.parse("2026-12-31T14:00:00Z"),playerUrl="https://goreadyconsulting.github.io/1473-2027/";
const $=id=>document.getElementById(id),gate=$("gate"),walk=$("walk"),flash=$("flash"),fallback=$("fallback"),step=$("step");
let navigator3d=null,progress=0,pan=0,crossing=false,blockedUntil=0;
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
function remaining(now=Date.now()){return Math.max(0,Math.ceil((releaseAt-now)/1000))}
function tick(){const t=remaining(),values=[Math.floor(t/86400),Math.floor(t%86400/3600),Math.floor(t%3600/60),t%60];["days","hours","minutes","seconds"].forEach((id,i)=>{$(id).textContent=String(values[i]).padStart(2,"0")});$("clock").setAttribute("aria-label",values[0]+" days, "+values[1]+" hours, "+values[2]+" minutes, "+values[3]+" seconds");if(t===0&&gate.open)gate.close()}
function effect(el,cls){el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls)}
function attempt(){if(crossing||gate.open)return;if(remaining()>0){effect(flash,"denied");tick();gate.showModal();return}crossing=true;flash.classList.add("crossing");setTimeout(()=>location.assign(playerUrl),reduced?0:500)}
window.crossingTeaser={ready(handler){navigator3d=handler;document.body.classList.add("has3d")},fallback(){navigator3d=null;document.body.classList.remove("has3d")},attempt};
function fallbackMove(x,y){if(y>.86){progress=Math.max(0,progress-1);pan*=.7}else if(x<.27||x>.73){pan=Math.max(-9,Math.min(9,pan+(x<.27?3:-3)))}else if(progress<5){progress++;pan*=.6}else{attempt();return}fallback.style.setProperty("--zoom",1+progress*.16);fallback.style.setProperty("--pan",pan+"%");fallback.style.setProperty("--brightness",.87+progress*.026)}
walk.addEventListener("click",e=>{if(gate.open||crossing||performance.now()<blockedUntil)return;const rect=walk.getBoundingClientRect(),x=e.detail===0?.5:Math.max(0,Math.min(1,(e.clientX-rect.left)/rect.width)),y=e.detail===0?.48:Math.max(0,Math.min(1,(e.clientY-rect.top)/rect.height));blockedUntil=performance.now()+280;step.style.setProperty("--x",x*100+"%");step.style.setProperty("--y",y*100+"%");if(!reduced)effect(step,"pulse");if(navigator3d)navigator3d(x,y);else fallbackMove(x,y)});
$("close").addEventListener("click",()=>gate.close());gate.addEventListener("click",e=>{if(e.target===gate){const r=gate.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)gate.close()}});gate.addEventListener("close",()=>walk.focus({preventScroll:true}));tick();setInterval(tick,1000);document.addEventListener("visibilitychange",tick);
