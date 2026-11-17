
/* ================= core utilities (needed by content) ================= */
let timers=[];
function clearTimers(){timers.forEach(t=>clearInterval(t));timers=[];}
function hl(src){
  const re=/(#[^\n]*)|('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*")|\b(import|from|as|for|in|print|True|False|None|def|return)\b|\b(\d+(?:\.\d+)?)\b/g;
  let out='',last=0,m;
  while((m=re.exec(src))){out+=esc(src.slice(last,m.index));
    if(m[1])out+=`<span class="c">${esc(m[0])}</span>`;else if(m[2])out+=`<span class="s">${esc(m[0])}</span>`;else if(m[3])out+=`<span class="k">${m[0]}</span>`;else out+=`<span class="n">${m[0]}</span>`;
    last=m.index+m[0].length;}
  return out+esc(src.slice(last));
}
let soundOn=true,actx=null;
function snd(ok){if(!soundOn)return;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const t=actx.currentTime;
  const notes=ok?[523,659,784]:[220,175];notes.forEach((f,i)=>{const o=actx.createOscillator(),g=actx.createGain();o.type=ok?'triangle':'sawtooth';o.frequency.value=f;g.gain.setValueAtTime(0.0001,t+i*0.08);g.gain.exponentialRampToValueAtTime(ok?0.15:0.08,t+i*0.08+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t+i*0.08+0.18);o.connect(g).connect(actx.destination);o.start(t+i*0.08);o.stop(t+i*0.08+0.2);});}catch(e){}}
const fx={parts:[],cv:null,ctx:null,run:false,
  init(){this.cv=document.getElementById('fx');this.ctx=this.cv.getContext('2d');const r=()=>{this.cv.width=innerWidth;this.cv.height=innerHeight;};r();addEventListener('resize',r);},
  burst(n=90){const cols=['#3ee6ff','#ff5fa2','#ffd23f','#a6ff4d','#9b7bff','#ff9f43'];for(let i=0;i<n;i++)this.parts.push({x:innerWidth/2,y:innerHeight*0.45,vx:(Math.random()-0.5)*14,vy:-Math.random()*13-3,g:0.35,s:Math.random()*7+4,c:cols[i%cols.length],r:Math.random()*6,life:110});if(!this.run){this.run=true;this.loop();}},
  loop(){const c=this.ctx;c.clearRect(0,0,this.cv.width,this.cv.height);this.parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.r+=0.15;p.life--;c.save();c.translate(p.x,p.y);c.rotate(p.r);c.fillStyle=p.c;c.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);c.restore();});this.parts=this.parts.filter(p=>p.life>0&&p.y<innerHeight+40);if(this.parts.length)requestAnimationFrame(()=>this.loop());else{this.run=false;c.clearRect(0,0,this.cv.width,this.cv.height);}}};
