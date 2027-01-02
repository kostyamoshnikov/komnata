'use strict';
(()=>{
 const aud=document.querySelector('audio'),sel=document.querySelectorAll('[data-voice]'),msg=document.getElementById('msg'),key='komnata:read-aloud:voice:v1';
 let voice;
 function set(v){
  const resume=!aud.paused&&!aud.ended;aud.pause();voice=v;
  sel.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.voice===v)));
  aud.src=aud.dataset[v];aud.setAttribute('aria-label','Listen to this page · '+v.toUpperCase());aud.load();
  msg.textContent='Recording · '+v.toUpperCase();
  if(resume)aud.play().catch(()=>{msg.textContent='Press play to continue.'});
 }
 let initial='f5';try{if(localStorage.getItem(key)==='m3')initial='m3'}catch{}
 sel.forEach(b=>b.onclick=()=>{if(b.dataset.voice!==voice){set(b.dataset.voice);try{localStorage.setItem(key,voice)}catch{}}});
 aud.onerror=()=>{msg.textContent='Audio unavailable. The transcript is below.'};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)aud.pause()});
 window.addEventListener('pagehide',()=>aud.pause());set(initial);
})();