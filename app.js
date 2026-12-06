"use strict";
const releaseAt=Date.parse("2026-12-31T14:00:00Z"),playerUrl="https://goreadyconsulting.github.io/1473-2027/";
const $=id=>document.getElementById(id),gate=$("gate"),walk=$("walk"),flash=$("flash"),step=$("step");
let crossing=false,blockedUntil=0;
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
function remaining(now=Date.now()){return Math.max(0,Math.ceil((releaseAt-now)/1000))}
function tick(){const t=remaining(),values=[Math.floor(t/86400),Math.floor(t%86400/3600),Math.floor(t%3600/60),t%60];["days","hours","minutes","seconds"].forEach((id,i)=>{$(id).textContent=String(values[i]).padStart(2,"0")});$("clock").setAttribute("aria-label",values[0]+" days, "+values[1]+" hours, "+values[2]+" minutes, "+values[3]+" seconds");if(t===0&&gate.open)gate.close()}
function effect(el,cls){el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls)}
function attempt(){if(crossing||gate.open)return;if(remaining()>0){effect(flash,"denied");tick();gate.showModal();return}crossing=true;flash.classList.add("crossing");setTimeout(()=>location.assign(playerUrl),reduced?0:500)}

const layers=[$("sceneA"),$("sceneB")];
const scenes=[
 {src:"assets/scenes/01-world.png",position:"50% 50%"},
 {src:"assets/scenes/02-causeway.png",position:"50% 50%"},
 {src:"assets/scenes/04-final-approach.png",position:"60% 50%"},
 {parts:["assets/scenes/03-threshold.part1","assets/scenes/03-threshold.part2"],position:"50% 50%"}
];
const cache=new Map();let current=0,shown=0,pan=0,busy=false;
function load(index){if(!cache.has(index)){const v=scenes[index];cache.set(index,(async()=>{let src=v.src;if(v.parts){const parts=await Promise.all(v.parts.map(async path=>{const res=await fetch(path);if(!res.ok)throw Error("Scene download failed");return res.arrayBuffer()}));src=URL.createObjectURL(new Blob(parts,{type:"image/png"}))}const img=new Image();img.src=src;await img.decode();return src})().catch(()=>{cache.delete(index);return null}))}return cache.get(index)}
function frame(img,index){img.style.setProperty("--position",scenes[index].position);img.style.setProperty("--pan",pan+"%");img.style.setProperty("--zoom",Math.abs(pan)>0?1.14:1.025)}
function warm(index){if(index>=0&&index<scenes.length)load(index)}
async function move(index){if(busy||index===current)return;busy=true;const src=await load(index);if(!src){busy=false;effect(layers[shown],"stride");return}const incoming=layers[1-shown];pan=0;incoming.classList.remove("entering","stride");incoming.src=src;frame(incoming,index);try{await incoming.decode()}catch{busy=false;return}const outgoing=layers[shown];outgoing.classList.remove("active","entering","stride");incoming.classList.add("active");if(!reduced)effect(incoming,"entering");shown=1-shown;current=index;warm(index+1);warm(index-1);setTimeout(()=>{busy=false},reduced?0:560)}
frame(layers[0],0);warm(1);
walk.addEventListener("click",e=>{if(gate.open||crossing||busy||performance.now()<blockedUntil)return;const r=walk.getBoundingClientRect(),x=e.detail===0?.5:Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),y=e.detail===0?.48:Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));blockedUntil=performance.now()+280;step.style.setProperty("--x",x*100+"%");step.style.setProperty("--y",y*100+"%");if(!reduced)effect(step,"pulse");
if(y>.87){if(current>0)move(current-1);else{pan=0;frame(layers[shown],current)}return}
if(x<.20||x>.80){pan=Math.max(-5,Math.min(5,pan+(x<.20?2.5:-2.5)));frame(layers[shown],current);return}
if(current===scenes.length-1){attempt();return}move(current+1)});
$("close").addEventListener("click",()=>gate.close());gate.addEventListener("click",e=>{if(e.target===gate){const r=gate.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)gate.close()}});gate.addEventListener("close",()=>walk.focus({preventScroll:true}));tick();setInterval(tick,1000);document.addEventListener("visibilitychange",tick);
