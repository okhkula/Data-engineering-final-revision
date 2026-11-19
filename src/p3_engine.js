
/* ================= game engine ================= */
const app=document.getElementById('app');
const BOSS={id:'boss',emoji:'👑',color:'#ff5a6e',group:'Final',title:'FINAL BOSS: Mixed Exam',slides:'All 71 slides',learn:[],mem:[],code:[],calc:[],test:[],boss:true};
const ALL=[...TOPICS,BOSS];
const EDGES=['a fact table needs keys','dimensions become cube axes','DATE dimension → time series','load dates in Python','Timestamp index → transform & plot','change frequency / smooth it','next data type: images','pixels → NumPy → ML','next data type: text','everything → Final Boss'];
const SAYINGS=['One card at a time — you got this! 💪','Small steps → 100/100 🎯','Read it, picture it, say it out loud 🗣️','Your brain loves pictures. Look at the visual first 👀','Mistakes = XP for your brain 🧠','Exam wording matters — copy the key phrases ✍️','Breathe. Next card. 🌬️'];

let S={xp:0,streak:0,prog:{}};
try{const raw=localStorage.getItem('de_final_rev_v1');if(raw)S=Object.assign(S,JSON.parse(raw));}catch(e){}
function localSave(){try{localStorage.setItem('de_final_rev_v1',JSON.stringify(S));}catch(e){}}
function save(){localSave();dbSave();}
let PROGDOC=null,dbBusy=false,dbDirty=false,dbTimer=null;
function dbSave(){if(!PROGDOC)return;clearTimeout(dbTimer);dbTimer=setTimeout(async()=>{if(dbBusy){dbDirty=true;return;}dbBusy=true;
  try{await PROGDOC.set({S:JSON.parse(JSON.stringify(S)),updated:Date.now()});}catch(e){if(e&&(e.code==='invalid_argument'||e.code==='revoked'||e.code==='not_granted'))PROGDOC=null;}
  dbBusy=false;if(dbDirty){dbDirty=false;dbSave();}},1200);}
function progScore(x){if(!x||!x.prog)return 0;let n=x.xp||0;Object.values(x.prog).forEach(p=>{n+=(p.done?1000:0)+['learn','mem','code','calc','test'].filter(k=>p[k]).length*50;});return n;}
async function dbInit(){const db=await cap('db'),u=await cap('user');if(!db||!u)return;let id=null;try{id=await u.id();}catch(e){}if(!id)return;
  try{PROGDOC=db.doc('data/users/'+id+'/progress');const snap=await PROGDOC.get();
    if(snap.exists){const r=snap.data();if(r&&r.S&&progScore(r.S)>progScore(S)){S=Object.assign({xp:0,streak:0,prog:{}},JSON.parse(JSON.stringify(r.S)));localSave();hud();if(!CUR||!document.getElementById('stage'))(VIEW==='map'?map():home());toast('☁️ Progress restored');}else if(progScore(S)>progScore(r&&r.S))dbSave();}
    else if(progScore(S)>0)dbSave();}catch(e){PROGDOC=null;}}
let VIEW='home';
function mark(step,k){if(!CUR)return;const p=P(CUR.t.id);p.last={step,k:k||0};S.last={i:CUR.i,step,k:k||0,t:Date.now()};save();}
function checkDone(){const t=CUR.t,p=P(t.id);if(!p.done&&reqSteps(t).every(s=>p[s])){p.done=Date.now();save();setTimeout(()=>{fx.burst(170);toast(t.boss?'👑 Final Boss defeated!':`✅ Topic ${CUR.i+1} completed!`);},700);}}
function statusOf(i){const t=ALL[i],p=P(t.id),st=reqSteps(t),n=st.filter(s=>p[s]).length;
  if(p.done)return {cls:'done',txt:t.boss?'✅ Final Boss completed':`✅ Topic ${i+1} completed`,n,tot:st.length};
  if(n||p.last)return {cls:'prog',txt:`▶ In progress · ${STEPNAME[(p.last&&p.last.step)||st[0]]} · ${n}/${st.length} steps done`,n,tot:st.length};
  return {cls:'new',txt:'○ Not started',n,tot:st.length};}
function P(id){return S.prog[id]||(S.prog[id]={});}
function stepsOf(t){if(t.boss)return['test'];const s=['learn','mem'];if(t.code.length)s.push('code');if(t.calc.length)s.push('calc');s.push('test');s.push('flow');return s;}
function reqSteps(t){return stepsOf(t).filter(s=>s!=='flow');}
const STEPNAME={learn:'📖 Learn',mem:'🧠 Memorize',code:'💻 Code',calc:'🧮 Calc',test:'⚔️ Test',flow:'🧭 Review'};

function hud(){const lv=Math.floor(S.xp/250)+1;document.getElementById('lvl').textContent='LV '+lv;document.getElementById('xpbar').style.width=((S.xp%250)/250*100)+'%';document.getElementById('xpn').textContent=S.xp+' XP';document.getElementById('streak').textContent='🔥 '+S.streak;}
function toast(m){const t=document.getElementById('toast');t.innerHTML=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),1600);}
function addXP(n,m){const before=Math.floor(S.xp/250);S.xp+=n;save();hud();if(m)toast(m+'  +'+n+' XP');if(Math.floor(S.xp/250)>before){setTimeout(()=>{fx.burst(140);toast('⭐ LEVEL UP! Level '+(Math.floor(S.xp/250)+1));},700);}}
function streak(ok){S.streak=ok?S.streak+1:0;save();hud();if(ok&&S.streak>0&&S.streak%5===0){fx.burst(60);toast('🔥 '+S.streak+' in a row!');}}
function toggleSound(){soundOn=!soundOn;document.getElementById('snd').textContent=soundOn?'🔊':'🔇';}
function mascot(){return `<div class="mascot"><div class="face">🤖</div><div class="say">${SAYINGS[Math.floor(Math.random()*SAYINGS.length)]}</div></div>`;}
function norm(s){return String(s).toLowerCase().replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/[\s'"`()]/g,'').replace(/\.$/,'');}
function topicStars(id){return P(id).stars||0;}
function nextTopic(){for(let i=0;i<ALL.length;i++){if(!P(ALL[i].id).done)return i;}return 0;}

/* ---------------- routing ---------------- */
function go(v){clearTimers();VIEW=v;CUR=null;window.scrollTo(0,0);if(v==='home')home();else if(v==='map')map();}

function home(){
  const started=Object.keys(S.prog).length>0,done=ALL.filter(t=>P(t.id).done).length;
  const L=S.last&&ALL[S.last.i]?S.last:null,lt=L?ALL[L.i]:null;
  const cont=started?`<div class="card" style="text-align:left;margin:22px auto 0;max-width:560px"><div class="kicker">⏯ Continue where you left off</div>
   ${lt?`<div class="row" style="gap:12px;margin:6px 0 10px"><div class="temoji" style="width:52px;height:52px;font-size:30px;border-color:${lt.color}">${lt.emoji}</div><div><b>${lt.boss?esc(lt.title):'Topic '+(L.i+1)+': '+esc(lt.title)}</b><div class="slides">${P(lt.id).done?'✅ Completed — next: '+(ALL[nextTopic()].boss?'Final Boss':'Topic '+(nextTopic()+1)):'You were on '+STEPNAME[L.step]+(L.step==='learn'||L.step==='code'||L.step==='calc'?' · card '+(L.k+1):'')}</div></div></div>`:''}
   <div class="meter"><i style="width:${done/ALL.length*100}%"></i></div><div class="slides" style="margin-bottom:10px">✅ ${done} of ${ALL.length} completed · ${S.xp} XP</div>
   <div class="row"><button class="btn lime" onclick="resume()">▶ Continue</button><button class="btn ghost" onclick="go('map')">🗺️ See all progress</button><button class="btn gold" onclick="arenaIntro()">🎲 New-Data Arena</button></div></div>`:`<div style="margin-top:14px"><button class="btn gold" onclick="arenaIntro()">🎲 New-Data Arena (mixed practice)</button></div>`;
  app.innerHTML=`<div class="hero"><div class="bot">🤖</div>
  <div class="kicker">Data Engineering · Chapter 6</div>
  <h1>Final Revision Quest</h1>
  <p>ETL of time-series, images, texts, and tabular data — every slide turned into a game. One small card at a time. No overwhelm.</p>
  ${started?'':`<button class="btn pink startbtn" onclick="go('map')">▶ START SESSION</button>`}
  ${cont}
  <div class="howto">
   <div><b>📖</b>Learn with pictures</div><div><b>🧠</b>Memorize exact exam wording</div><div><b>💻</b>Fill-in-the-code</div><div><b>🧮</b>Step-by-step calcs</div><div><b>⚔️</b>Test one question at a time</div></div>
  <p class="slides">${TOPICS.length} topics + Final Boss · covers all 71 slides · your progress is saved automatically</p></div>`;
}
function map(){
  const n=ALL.length,H=40+n*230;const pos=ALL.map((t,i)=>({x:300+170*Math.sin(i*1.25),y:80+i*230}));
  let edges='',nodes='';
  for(let i=0;i<n-1;i++){const a=pos[i],b=pos[i+1];const my=(a.y+b.y)/2;
    edges+=`<path d="M${a.x} ${a.y} C ${a.x} ${my}, ${b.x} ${my}, ${b.x} ${b.y}" stroke="${ALL[i].color}" stroke-width="5" fill="none" class="flowdash" opacity=".85"/>`;
    const lx=(a.x+b.x)/2,ly=my+12;edges+=`<g><rect x="${lx-108}" y="${ly-14}" width="216" height="26" rx="13" fill="#11143a" stroke="#3a4090"/><text x="${lx}" y="${ly+4}" fill="#cfd3ff" font-size="12.5" font-weight="700" text-anchor="middle">${EDGES[i]}</text></g>`;}
  // cross-link cube -> resampling
  const c=pos[2],r=pos[6];edges+=`<path d="M${c.x+44} ${c.y} C 665 ${c.y+150}, 665 ${r.y-150}, ${r.x+44} ${r.y}" stroke="#9b7bff" stroke-width="3" fill="none" stroke-dasharray="3 9" class="flowdash"/><text x="652" y="${(c.y+r.y)/2}" fill="#c9b8ff" font-size="12.5" font-weight="800" text-anchor="middle" transform="rotate(90 652 ${(c.y+r.y)/2})">Roll Up = downsampling · Drill down = upsampling</text>`;
  const nx=nextTopic(),here=(S.last&&ALL[S.last.i]&&!P(ALL[S.last.i].id).done)?S.last.i:nx;
  ALL.forEach((t,i)=>{const p=pos[i],st=topicStars(t.id),ss=statusOf(i);const words=t.title.split(' ');let l1='',l2='';words.forEach(w=>{if((l1+' '+w).trim().length<=22&&!l2)l1=(l1+' '+w).trim();else l2=(l2+' '+w).trim();});
    nodes+=`<g class="node" onclick="openTopic(${i})">${i===here?`<circle cx="${p.x}" cy="${p.y}" r="46" fill="none" stroke="${t.color}" stroke-width="4" class="ring"/><text x="${p.x+(p.x>330?-62:62)}" y="${p.y-28}" font-size="12" font-weight="800" fill="#ffd23f" text-anchor="${p.x>330?'end':'start'}">📍 You are here</text>`:''}
    <circle class="core" cx="${p.x}" cy="${p.y}" r="44" fill="${ss.cls==='done'?t.color:'#1f2350'}" stroke="${t.color}" stroke-width="4"/>${ss.cls==='prog'?`<circle cx="${p.x}" cy="${p.y}" r="44" fill="none" stroke="${t.color}" stroke-width="8" stroke-dasharray="${(ss.n/ss.tot*276.5).toFixed(1)} 400" transform="rotate(-90 ${p.x} ${p.y})" opacity=".9"/>`:''}${ss.cls==='done'?`<circle cx="${p.x+32}" cy="${p.y-32}" r="14" fill="#3ddc84" stroke="#0f1126" stroke-width="3"/><text x="${p.x+32}" y="${p.y-26}" font-size="16" font-weight="900" fill="#0f1126" text-anchor="middle">✓</text>`:''}
    <text x="${p.x}" y="${p.y+12}" font-size="34" text-anchor="middle">${t.emoji}</text>
    <text x="${p.x}" y="${p.y-54}" fill="${t.color}" font-size="12" font-weight="800" text-anchor="middle">${t.boss?'FINAL':'TOPIC '+(i+1)}</text>
    <text x="${p.x}" y="${p.y+64}" fill="#f3f4ff" font-size="14.5" font-weight="800" text-anchor="middle">${esc(l1)}</text>${l2?`<text x="${p.x}" y="${p.y+81}" fill="#f3f4ff" font-size="14.5" font-weight="800" text-anchor="middle">${esc(l2)}</text>`:''}
    <text x="${p.x}" y="${p.y+(l2?100:83)}" font-size="13" font-weight="800" text-anchor="middle"><tspan fill="#ffd23f">${'★'.repeat(st)}${'☆'.repeat(3-st)}</tspan>${ss.cls==='done'?`<tspan fill="#3ddc84"> · ✅ ${t.boss?'Completed':'Topic '+(i+1)+' completed'}</tspan>`:ss.cls==='prog'?`<tspan fill="#3ee6ff"> · ▶ ${ss.n}/${ss.tot} steps</tspan>`:''}</text></g>`;});
  const done=ALL.filter(t=>P(t.id).done).length;
  app.innerHTML=`<div class="thead"><div class="temoji">🗺️</div><div><small>Chapter 6 · ETL of time-series, images, texts, and tabular data</small><h2>Your Quest Map</h2></div></div>
  ${mascot()}
  <div class="legend"><span style="background:#3ee6ff">🧱 Tabular / Data Warehouse (1–3)</span><span style="background:#a6ff4d">📈 Time series (4–7)</span><span style="background:#9b7bff;color:#fff">🖼️ Images (8–9)</span><span style="background:#ffd23f">📝 Text (10)</span></div>
  <div class="row" style="justify-content:center;margin:10px 0"><button class="btn lime" onclick="openTopic(${here})">▶ ${S.last||done?'Continue':'Start'}: ${ALL[here].boss?'Final Boss':'Topic '+(here+1)}${P(ALL[here].id).last?' · '+STEPNAME[P(ALL[here].id).last.step]:''}</button><span class="pill">✅ ${done}/${ALL.length} completed</span></div>
  <div class="mapwrap map"><svg viewBox="0 0 690 ${H}">${edges}${nodes}</svg></div>
  <div class="card" style="margin-top:18px;border-color:#ff9f43;display:flex;gap:14px;align-items:center;flex-wrap:wrap"><div style="font-size:42px">🎲</div><div style="flex:1;min-width:220px"><div class="kicker" style="color:var(--orange)">Mixed practice · all topics</div><b>New-Data Arena</b><div class="slides">Calculations and code outputs with NEW numbers every round, so you learn the method, not the answer.${S.arena&&S.arena.rounds?` · ${S.arena.rounds} rounds · best ${S.arena.best}%`:''}</div></div><button class="btn gold" onclick="arenaIntro()">🎲 Play</button></div>
  <div class="card" style="margin-top:12px;border-color:#ff5a6e;display:flex;gap:14px;align-items:center;flex-wrap:wrap"><div style="font-size:42px">📕</div><div style="flex:1;min-width:220px"><div class="kicker" style="color:var(--red)">Your weak spots</div><b>Mistake Review</b><div class="slides">${missCount()?`${missCount()} question${missCount()>1?'s':''} you got wrong or didn't know, saved from all tests. Also offered after the Final Boss.`:'Empty for now — wrong or “I don’t know” answers will be collected here.'}</div></div><button class="btn red" onclick="missStart()" ${missCount()?'':'disabled'}>📕 Review (${missCount()})</button></div>
  ${progressList()}
  <div class="row" style="justify-content:center;margin-top:10px"><button class="btn ghost sm" onclick="resetAll()">↺ Reset progress</button></div>`;
}
function progressList(){return `<div class="card" style="margin-top:18px"><div class="kicker">📋 Your progress</div><div class="plist">${ALL.map((t,i)=>{const ss=statusOf(i),st=topicStars(t.id);
  return `<button class="prow ${ss.cls}" onclick="openTopic(${i})"><span class="pe">${t.emoji}</span><span class="pt"><b>${t.boss?esc(t.title):'Topic '+(i+1)+': '+esc(t.title)}</b><small>${ss.txt}</small><span class="pbar"><i style="width:${ss.n/ss.tot*100}%;background:${t.color}"></i></span></span><span class="ps">${ss.cls==='done'?'✅':''}<br>${'★'.repeat(st)}${'☆'.repeat(3-st)}</span></button>`;}).join('')}</div></div>`;}
function resetAll(){modal('Reset all progress, XP and stars?',()=>{S={xp:0,streak:0,prog:{}};save();hud();map();});}
function modal(msg,yes){const d=document.createElement('div');d.className='modal';d.innerHTML=`<div class="card center"><h3>${msg}</h3><div class="row" style="justify-content:center"><button class="btn red sm" id="my">Yes</button><button class="btn ghost sm" id="mn">Cancel</button></div></div>`;document.body.appendChild(d);d.querySelector('#my').onclick=()=>{d.remove();yes();};d.querySelector('#mn').onclick=()=>d.remove();}

/* ---------------- topic shell ---------------- */
let CUR=null;
function openTopic(i,step,k){clearTimers();VIEW='topic';const t=ALL[i];CUR={i,t};if(t.boss)buildBoss();const st=stepsOf(t),p=P(t.id);
  if(!step&&p.last&&!p.done&&st.includes(p.last.step)){step=p.last.step;k=p.last.k;if(step!=='learn'&&step!=='code'&&step!=='calc')k=0;}
  go2(step||st[0],k||0);}
function resume(){if(S.last&&ALL[S.last.i])openTopic(S.last.i);else openTopic(nextTopic());}
function shell(step,inner){const t=CUR.t,st=stepsOf(t),pr=P(t.id);
  const all=['learn','mem','code','calc','test','flow'];
  const pills=t.boss?'':all.map(s=>{if(!st.includes(s))return `<span class="step skip">${STEPNAME[s]}</span>`;return `<button class="step ${s===step?'on':''} ${pr[s]?'done':''}" onclick="go2('${s}',0)">${pr[s]&&s!==step?'✓ ':''}${STEPNAME[s]}</button>`;}).join('');
  app.innerHTML=`<div class="thead"><div class="temoji" style="border-color:${t.color}">${t.emoji}</div><div><small>${t.boss?'FINAL BOSS':'Topic '+(CUR.i+1)+' · '+t.group} · ${t.slides}</small><h2>${t.title}</h2>${pr.done?`<span class="chip g" style="margin-top:4px">✅ ${t.boss?'Final Boss':'Topic '+(CUR.i+1)} completed</span>`:''}</div></div>
  <div class="steps">${pills}</div>${mascot()}<div id="stage">${inner||''}</div>`;
  window.scrollTo({top:0,behavior:'smooth'});
  return document.getElementById('stage');}
function go2(step,k){clearTimers();if(step==='learn')learn(k);else if(step==='mem')mem();else if(step==='code')code(k);else if(step==='calc')calc(k);else if(step==='flow')flowStep();else test();}
function nextStep(cur){const st=stepsOf(CUR.t);const i=st.indexOf(cur);if(i<st.length-1)go2(st[i+1],0);}
function dots(n,k){return `<div class="dots">${Array.from({length:n},(_,i)=>`<i class="${i===k?'on':i<k?'ok':''}"></i>`).join('')}</div>`;}

/* ---------------- LEARN ---------------- */
const SLIDE_IMGS=["s02_1", "s02_2", "s05_1", "s06_1", "s08_1", "s08_2", "s09_1", "s11_1", "s11_2", "s12_1", "s12_2", "s13_1", "s15_1", "s16_1", "s17_1", "s18_1", "s19_1", "s20_1", "s21_1", "s22_1", "s24_1", "s24_2", "s26_1", "s26_2", "s27_1", "s27_2", "s28_1", "s28_2", "s28_3", "s29_1", "s29_2", "s30_1", "s30_2", "s30_3", "s32_1", "s32_2", "s33_1", "s34_1", "s34_2", "s35_1", "s36_1", "s36_2", "s36_3", "s37_1", "s38_1", "s39_1", "s39_2", "s40_1", "s41_1", "s42_1", "s44_1", "s44_2", "s45_1", "s45_2", "s46_1", "s47_3", "s48_1", "s49_1", "s51_1", "s52_1", "s52_2", "s53_1", "s53_2", "s54_1", "s55_1", "s56_1", "s57_1", "s58_1", "s60_1", "s61_1", "s62_1", "s63_1", "s64_1", "s65_1", "s66_1", "s67_1", "s67_2", "s67_3", "s67_4", "s67_5", "s68_1", "s68_2", "s68_3", "s68_4", "s68_5", "s68_6", "s69_1", "s70_1", "s71_1"];
function slideNums(str){const out=[];String(str).split(/[,\s]+/).forEach(t=>{const m=t.match(/^(\d+)[–-](\d+)$/);if(m){for(let n=+m[1];n<=+m[2];n++)out.push(n);}else if(/^\d+$/.test(t))out.push(+t);});return [...new Set(out)];}
/* pictures that show different patterns get grouped under a heading + a 1-line "what to look at" */
const PIC_INFO={
 s26_1:['📈 Trend','Stock price keeps going up from 2018 to 2023 → the average increases over time = <b>upward trend</b> (the small dip in 2021 doesn’t change the overall direction).'],
 s26_2:['🔴 Outlier (Anomaly)','The <b>red dots</b> are far above / below all the other values → <b>outliers</b>, easy to spot when plotted on a graph.'],
 s27_1:['🔁 Seasonality','Temperature goes up in the <b>warm seasons</b> and down in the <b>cold seasons</b>, every year → repeating pattern over a fixed interval (1 year).'],
 s27_2:['🔁 Seasonality','The peaks <b>repeat at regular intervals</b> (≈ every 12 points) = seasonality. The <b>red line</b> going up shows there is also an upward trend.'],
 s28_1:['⚡ Abrupt','<b>Change in mean</b>: the level suddenly jumps from ≈3 to ≈11, then drops to ≈8. The red <b>+</b> = change points.'],
 s28_2:['⚡ Abrupt','The <b>red boxes</b> mark sudden drops and jumps in the average daily gas.'],
 s28_3:['⚡ Abrupt','Abnormal ECG: the voltage suddenly <b>spikes</b> at ≈1.2 s → an uneven change that reveals an underlying phenomenon (a heart problem).'],
 s29_1:['📊 Variance (stationary vs non-stationary)','<b>Top</b>: stationary = constant variance (the ups and downs stay the same size). <b>Bottom</b>: non-stationary = the variance is not constant (flat, then big swings).'],
 s29_2:['📊 Variance (stationary vs non-stationary)','Variance = how far each number is from the mean (average).']};
function slidePics(str){const ns=slideNums(str);const list=SLIDE_IMGS.filter(f=>ns.includes(+f.slice(1,3)));if(!list.length)return '';
  if(list.some(f=>PIC_INFO[f])){const groups=[];list.forEach(f=>{const g=PIC_INFO[f]?PIC_INFO[f][0]:'Slide '+(+f.slice(1,3));let G=groups.find(x=>x.g===g);if(!G)groups.push(G={g,fs:[]});G.fs.push(f);});
    return `<details class="orig" open><summary>📷 Original picture${list.length>1?'s':''} from slide ${ns.join(', ')} (${list.length}) · grouped by pattern</summary>${groups.map(G=>`<div class="picgrp"><div class="picg">${G.g}</div><div class="origgrid">${G.fs.map(f=>`<figure><img src="img/${f}.jpg" alt="Picture from slide ${+f.slice(1,3)}" loading="lazy" onclick="zoomImg(this.src)"><figcaption>${PIC_INFO[f]?`<span class="picc">${PIC_INFO[f][1]}</span><br>`:''}slide ${+f.slice(1,3)} · tap to zoom</figcaption></figure>`).join('')}</div></div>`).join('')}</details>`;}
  return `<details class="orig" open><summary>📷 Original picture${list.length>1?'s':''} from slide ${ns.join(', ')} (${list.length})</summary><div class="origgrid">${list.map(f=>`<figure><img src="img/${f}.jpg" alt="Picture from slide ${+f.slice(1,3)}" loading="lazy" onclick="zoomImg(this.src)"><figcaption>slide ${+f.slice(1,3)} · tap to zoom</figcaption></figure>`).join('')}</div></details>`;}
function zoomImg(src){const d=document.createElement('div');d.className='modal';d.style.cursor='zoom-out';d.innerHTML=`<img src="${src}" style="max-width:96vw;max-height:92vh;border-radius:10px;background:#fff">`;d.onclick=()=>d.remove();document.body.appendChild(d);}

function learn(k){const t=CUR.t,L=t.learn;k=Math.min(Math.max(k||0,0),L.length-1);const c=L[k];mark('learn',k);
  const stg=shell('learn',`<div class="card"><div class="kicker">📖 Learn · card ${k+1} of ${L.length} <span class="slides">· slide ${c.s}</span></div><h3>${c.t}</h3>${c.html}${slidePics(c.s)}</div>
  ${dots(L.length,k)}<div class="row between"><button class="btn ghost" ${k?'':'disabled'} onclick="learn(${k-1})">◀ Back</button><button class="btn" onclick="${k<L.length-1?`learn(${k+1})`:`learnDone()`}">${k<L.length-1?'Next ▶':'Got it → Memorize 🧠'}</button></div>`);
  if(c.init)c.init(stg.querySelector('.card'));}
function learnDone(){const p=P(CUR.t.id);if(!p.learn){p.learn=1;addXP(20,'📖 Learn complete');}save();checkDone();nextStep('learn');}

/* ---------------- MEMORIZE ---------------- */
let MQ=[],MT=0,MDONE=0,MHIST=[];
function mem(){mark('mem',0);MHIST=[];MQ=CUR.t.mem.map((_,i)=>i);MT=MQ.length;MDONE=0;memCard();}
function blanks(x){return esc(x).replace(/\{([^}]+)\}/g,(m,a)=>`<span class="blank" data-a="${a.replace(/"/g,'&quot;')}" onclick="this.classList.add('show');if(![...document.querySelectorAll('#exb .blank')].some(b=>!b.classList.contains('show')))memHint()">${a}</span>`);}
function memCard(){const t=CUR.t;
  if(MQ.length&&t.mem[MQ[0]].ask){const c=t.mem[MQ[0]];const stg=shell('mem',`<div class="kicker">🧠 Memorize · ${MDONE}/${MT} locked in</div><div id="mq"></div><div class="row" style="margin-top:12px">${MHIST.length?`<button class="btn ghost sm" onclick="memBack()">◀ Previous card</button>`:''}<button class="btn ghost sm" onclick="memAns(false)">😅 Skip for now</button></div><div class="meter" style="margin-top:14px"><i style="width:${MDONE/MT*100}%"></i></div>`);
    askQ(c.ask,stg.querySelector('#mq'),ok=>memAns(ok),'🧩 Practice');return;}
  if(!MQ.length){shell('mem',`<div class="card center"><div class="kicker">🧠 Memorize · complete!</div><h3>Memory hook 🪝</h3><div class="memo" style="text-align:left">${t.mnemo}</div>
  <p class="simple">Say the hook out loud twice, then move on.</p><div class="row" style="justify-content:center"><button class="btn ghost" onclick="mem()">🔁 Run the cards again</button><button class="btn" onclick="memDone()">Continue ▶</button></div></div>`);fx.burst(50);return;}
  const i=MQ[0],c=t.mem[i];
  shell('mem',`<div class="card"><div class="kicker">🧠 Memorize · ${MDONE}/${MT} locked in</div>
  <div class="memsimple">❓ ${esc(c.q||c.s)}</div>
  <div class="slides" style="margin:-4px 0 10px">Try to answer in your head (or out loud) first, then check below.</div>
  <div class="exact" id="ex"><span class="lab">📜 Exam wording — tap each blank to reveal</span><div id="exb">${blanks(c.x)}</div></div>
  <div class="row" style="margin-top:12px"><button class="btn ghost sm" onclick="document.querySelectorAll('#exb .blank').forEach(b=>b.classList.add('show'));memHint()">👁 Reveal all</button><button class="btn gold sm" onclick="typeMode()">✍️ Type the blanks</button></div>
  <div id="memhint"></div>
  <div class="row between" style="margin-top:16px"><button class="btn red" onclick="memAns(false)">😅 Again later</button>${MHIST.length?`<button class="btn ghost sm" onclick="memBack()">◀ Previous card</button>`:''}<button class="btn lime" onclick="memAns(true)">✅ I know it</button></div></div>
  <div class="meter" style="margin-top:14px"><i style="width:${MDONE/MT*100}%"></i></div>`);}
function memHint(){const h=document.getElementById('memhint');if(!h||h.innerHTML)return;const c=CUR.t.mem[MQ[0]];h.innerHTML=`<div class="tip"><span class="e">💡</span><div><b>In simple words:</b> ${esc(c.s)}</div></div>`;}
function typeMode(){const box=document.getElementById('exb');box.querySelectorAll('.blank').forEach(b=>{const inp=document.createElement('input');inp.className='ans';inp.dataset.a=b.dataset.a;inp.style.cssText=`display:inline-block;width:${Math.max(70,b.dataset.a.length*10+20)}px;padding:2px 6px;font-size:15px;margin:2px`;b.replaceWith(inp);});
  const btn=document.createElement('button');btn.className='btn sm';btn.textContent='Check ✔';btn.style.marginTop='10px';btn.onclick=()=>{let ok=0,all=0;box.querySelectorAll('input').forEach(inp=>{all++;const good=norm(inp.value).replace(/[^a-z0-9+\-=]/g,'')===norm(inp.dataset.a).replace(/[^a-z0-9+\-=]/g,'');if(good)ok++;const s=document.createElement('span');s.className='blank show';s.style.color=good?'#7dffb5':'#ff9aa6';s.textContent=inp.dataset.a+(good?' ✓':' ✗');inp.replaceWith(s);});snd(ok===all);if(ok===all){fx.burst(40);}btn.remove();memHint();toast(`${ok}/${all} blanks exact`);};box.appendChild(document.createElement('br'));box.appendChild(btn);}
function memBack(){const h=MHIST.pop();if(!h)return;MQ=h.q;MDONE=h.d;memCard();}
function memAns(ok){MHIST.push({q:MQ.slice(),d:MDONE});const i=MQ.shift();if(ok){MDONE++;addXP(5);snd(true);}else{MQ.push(i);snd(false);}memCard();}
function memDone(){const p=P(CUR.t.id);if(!p.mem){p.mem=1;addXP(25,'🧠 Memorized');}save();checkDone();nextStep('mem');}


/* ---------- flexible maths answer checking ---------- */
function evalMath(str){let t=String(str).toLowerCase().trim();
  t=t.replace(/[−–—]/g,'-').replace(/[×x✕∙·]/g,'*').replace(/÷/g,'/').replace(/\^/g,'**');
  t=t.replace(/[⁻⁺]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,m=>'**('+[...m].map(c=>c==='⁻'?'-':c==='⁺'?'':'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('')+')');
  t=t.replace(/(\d),(?=\d{3}(\D|$))/g,'$1');          // 2,000 -> 2000
  t=t.replace(/(\d)\s+(?=\d{3}(\D|$))/g,'$1');         // 230 400 -> 230400
  t=t.replace(/%/g,'/100').replace(/[$£€]/g,'');
  t=t.replace(/[a-z]+(?:\s+[a-z]+)*\s*$/,'').replace(/^\s*[a-z][a-z\s:]*?(?=[-\d(.])/,''); // trailing units / leading words
  t=t.trim();
  if(!t||!/^[\d+\-*/().\se]+$/.test(t)||/e[^\d+\-]|[a-df-z]/.test(t))return null;
  if(/[+\-*/]{3,}|\*\*\*/.test(t))return null;
  try{const v=Function('"use strict";return ('+t+')')();return (typeof v==='number'&&isFinite(v))?v:null;}catch(e){return null;}}
function mathCheck(input,target,tol,alts){const near=v=>v!==null&&[target,...(alts||[])].some(a=>Math.abs(v-a)<=Math.max(tol||0.01,Math.abs(a)*1e-9));
  const raw=String(input).trim();if(!raw)return {ok:false};
  const parts=raw.split(/=|≈|→|->|\bis\b|\bequals\b/).map(x=>x.trim()).filter(Boolean);
  const vals=parts.map(evalMath);
  // 1) final value (after the last "=") is the answer
  const last=vals[vals.length-1];
  if(near(last)){const wrong=vals.slice(0,-1).some(v=>v!==null&&!near(v));return {ok:!wrong,val:last,wrongWork:wrong};}
  // 2) a single expression that works out to the answer
  if(parts.length===1&&near(vals[0]))return {ok:true,val:vals[0]};
  // 3) fallback: the last number written anywhere ("the answer is 64 sales")
  const nums=raw.replace(/(\d),(?=\d{3}(\D|$))/g,'$1').match(/-?\d+(\.\d+)?(e-?\d+)?/gi);
  if(nums&&parts.length===1&&near(parseFloat(nums[nums.length-1])))return {ok:true,val:parseFloat(nums[nums.length-1])};
  return {ok:false,val:last};}
const MONTHS=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
function parseDateAny(str){let t=String(str).toLowerCase().trim().replace(/(\d)(st|nd|rd|th)\b/g,'$1').replace(/,/g,' ');let m;
  if((m=t.match(/^(\d{4})[-/. ](\d{1,2})[-/. ](\d{1,2})$/)))return [+m[1],+m[2],+m[3]];
  if((m=t.match(/^(\d{1,2})[-/. ](\d{1,2})[-/. ](\d{4})$/))){const a=+m[1],b=+m[2];return a>12?[+m[3],b,a]:b>12?[+m[3],a,b]:[+m[3],b,a,'amb',a];}
  if((m=t.match(/^(\d{1,2})\s+([a-z]+)\s+(\d{4})$/))&&MONTHS.indexOf(m[2].slice(0,3))>=0)return [+m[3],MONTHS.indexOf(m[2].slice(0,3))+1,+m[1]];
  if((m=t.match(/^([a-z]+)\s+(\d{1,2})\s+(\d{4})$/))&&MONTHS.indexOf(m[1].slice(0,3))>=0)return [+m[3],MONTHS.indexOf(m[1].slice(0,3))+1,+m[2]];
  return null;}
function dateMatch(input,target){const a=parseDateAny(input),b=parseDateAny(target);if(!a||!b)return false;
  if(a[0]===b[0]&&a[1]===b[1]&&a[2]===b[2])return true;
  return a[3]==='amb'&&a[0]===b[0]&&a[4]===b[1]&&a[1]===b[2];} // 11/13/2023 vs 13/11/2023 both ok
function answerOk(q,val){
  if(typeof q.a==='number')return mathCheck(val,q.a,q.tol,q.alts);
  if(q.a.some(a=>norm(a)===norm(val)))return {ok:true};
  if(q.a.some(a=>parseDateAny(a)&&dateMatch(val,a)))return {ok:true};
  const nums=q.a.map(a=>Number(a)).filter(n=>!isNaN(n)&&String(n)!=='');
  if(nums.length){for(const n of nums){const r=mathCheck(val,n,q.tol,q.alts);if(r.ok||r.wrongWork)return r;}}
  if(!nums.length){const v=norm(val);if(/[a-z]/.test(v)&&q.a.some(a=>{const n=norm(a);const m=n.length>=9?2:n.length>=5?1:0;return m&&semLev(n,v,m)<=m;}))return {ok:true,typo:true};}
  return {ok:false};}

/* ---------------- question engine ---------------- */
function askQ(q,host,onNext,label){
  const typeLab=q.tag||{drag:'🧲 Drag & drop',fill:'🧩 Fill in the blanks',table:'🧩 Fill in the table',mcq:'🔘 MCQ · memory',word:'✏️ One-word answer',exam:'📝 Exam question (write it like the slides)',calc:'🧮 Calculation'}[q.type]||'';
  host.innerHTML=`<div class="card"><div class="kicker">${label||''}</div><span class="qtype ${q.type}">${typeLab}</span><div class="qq">${q.q}</div><div id="qa"></div><div id="fb"></div><div class="row end" id="nx" style="margin-top:12px"></div></div>`;
  const qa=host.querySelector('#qa'),fb=host.querySelector('#fb'),nx=host.querySelector('#nx');
  const finish=(ok,html)=>{fb.innerHTML=`<div class="fb ${ok?'ok':'no'}">${html}</div>`;snd(ok);streak(ok);if(ok){fx.burst(35);}nx.innerHTML=`<button class="btn" id="nb">Next ▶</button>`;nx.querySelector('#nb').onclick=()=>onNext(ok);nx.querySelector('#nb').focus();};
  if(q.type==='mcq'){qa.innerHTML=`<div class="opts">${q.o.map((o,i)=>`<button class="opt" data-i="${i}">${String.fromCharCode(65+i)}. ${esc(o)}</button>`).join('')}</div>`;
    qa.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,ok=i===q.a;qa.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(+x.dataset.i===q.a)x.classList.add('right');});if(!ok)b.classList.add('wrong');if(ok)addXP(15);finish(ok,(ok?'✅ Correct! ':'❌ Not quite. ')+`<div class="model">${q.why||''}</div>`);});}
  else if(q.type==='word'||q.type==='calc'){qa.innerHTML=`<div class="row"><input class="ans" id="wi" placeholder="Type your answer…" style="flex:1;min-width:180px" autocomplete="off"><button class="btn sm" id="ws">Submit</button></div>`;
    const wi=qa.querySelector('#wi');wi.focus();const sub=()=>{if(!wi.value.trim())return;let ok;
      const res=answerOk(q,wi.value);ok=res.ok;const note=res.wrongWork?'<div class="model">⚠️ Your final answer is right, but a step in your working doesn’t equal it — check the maths.</div>':(ok&&res.val!==undefined&&String(wi.value).trim()!==String(res.val)?`<div class="model">Your working = <b>${+res.val.toFixed(6)}</b> ✔</div>`:'');
      wi.disabled=true;qa.querySelector('#ws').disabled=true;if(ok)addXP(q.type==='calc'?20:15);
      finish(ok,(ok?'✅ Correct! ':'❌ Answer: <b>'+esc(Array.isArray(q.a)?q.a[0]:q.a)+'</b> ')+note+`<div class="model">${q.why||''}</div>`);};
    qa.querySelector('#ws').onclick=sub;wi.onkeydown=e=>{if(e.key==='Enter')sub();};}
  else if(q.type==='fill'){qa.innerHTML=`<div class="row" style="margin-top:6px"><button class="btn sm" id="tgc">Check ✔</button><button class="btn ghost sm" id="tgk">I don't know — show me</button></div>`;
    const ins=[...host.querySelectorAll('.fcell')];if(ins[0])ins[0].focus();
    ins.forEach((inp,i)=>inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();(ins[i+1]||qa.querySelector('#tgc')).focus();}});
    const chk=skip=>{let right=0;ins.forEach(inp=>{const k=+inp.dataset.k;const v=norm(inp.value);const good=!skip&&q.blanks[k].some(a=>{const n=norm(a);const mx=n.length>=9?2:n.length>=5?1:0;return n===v||(mx&&semLev(n,v,mx)<=mx);});if(good)right++;
        inp.style.borderColor=good?'#3ddc84':'#ff5a6e';inp.style.background=good?'#c9f7dc':'#ffd5da';if(!good)inp.value=q.answers[k];inp.disabled=true;});
      qa.querySelectorAll('button').forEach(b=>b.disabled=true);const ok=right===ins.length;if(ok)addXP(25);
      finish(ok,`${ok?'✅ All '+(/face/i.test(q.tag||'')?'faces':'blanks')+' right!':`❌ ${right}/${ins.length} right — wrong boxes now show the answer (red).`}<div class="model">${q.why||''}</div>`);};
    qa.querySelector('#tgc').onclick=()=>{if(ins.some(i=>!i.value.trim())){toast('Fill every box first');return;}chk(false);};qa.querySelector('#tgk').onclick=()=>chk(true);}
  else if(q.type==='drag'){dragQ(q,host,qa,finish);}
  else if(q.type==='table'){const G=q.grid;
    qa.innerHTML=`<div class="vis" style="margin:0"><table class="t" id="tg"><tr>${G.head.map(h=>`<th>${h}</th>`).join('')}</tr>${G.rows.map((r,ri)=>`<tr><td><b>${r[0]}</b></td>${r.slice(1).map((c,ci)=>`<td><input class="ans tcell" data-r="${ri}" data-c="${ci+1}" style="width:110px;padding:6px 8px;font-size:14px" autocomplete="off"></td>`).join('')}</tr>`).join('')}</table></div><div class="row" style="margin-top:10px"><button class="btn sm" id="tgc">Check table ✔</button><button class="btn ghost sm" id="tgk">I don't know — show me</button></div>`;
    const ins=[...qa.querySelectorAll('.tcell')];if(ins[0])ins[0].focus();
    ins.forEach((inp,i)=>inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();(ins[i+1]||qa.querySelector('#tgc')).focus();}});
    const chk=skip=>{let right=0;ins.forEach(inp=>{const alts=G.rows[+inp.dataset.r][+inp.dataset.c];const good=!skip&&alts.some(a=>norm(a)===norm(inp.value));if(good)right++;
        inp.style.borderColor=good?'var(--green)':'var(--red)';if(!good){inp.value=alts[0];inp.style.color='#ff9aa6';}else inp.style.color='#7dffb5';inp.disabled=true;});
      qa.querySelectorAll('button').forEach(b=>b.disabled=true);const ok=right===ins.length;if(ok)addXP(25);
      finish(ok,`${ok?'✅ Table complete!':`❌ ${right}/${ins.length} cells right — wrong cells now show the answer in red.`}<div class="model">${q.why||''}</div>`);};
    qa.querySelector('#tgc').onclick=()=>{if(ins.some(i=>!i.value.trim())){toast('Fill every cell first');return;}chk(false);};qa.querySelector('#tgk').onclick=()=>chk(true);}
  else if(q.type==='exam'){qa.innerHTML=`<textarea class="ans" id="ea" placeholder="Write your full answer, the way you would in the exam…"></textarea><div class="row" style="margin-top:8px"><button class="btn pink sm" id="es">Submit answer</button><button class="btn ghost sm" id="ek">I don't know — show me</button></div>`;
    const ea=qa.querySelector('#ea');
    const grade=async(skip)=>{delete q._aiNote;const ans=skip?'':ea.value;const A=ans.toLowerCase().replace(/[’‘]/g,"'");const A2=A.replace(/\s+/g,'');
      const escRe=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
      const res=semanticKeys(q.keys,ans);
      const hits=res.filter(r=>r.hit).length,pct=Math.round(hits/res.length*100);let ok=pct>=60;
      let segs=esc(q.model).split(/(<[^>]+>)/);
      res.forEach(r=>{let done=false;r.alts.forEach(a=>{if(done)return;const ea=esc(a);const short=a.replace(/[^a-z0-9]/gi,'').length<=2;const re=short?new RegExp('(^|[^A-Za-z0-9])('+escRe(ea)+')(?=[^A-Za-z0-9]|$)','i'):new RegExp('()('+escRe(ea)+')','i');
        for(let i=0;i<segs.length&&!done;i+=2){if(re.test(segs[i])){const parts=segs[i].replace(re,(m,p1,p2)=>p1+'\u0000'+p2+'\u0001').split(/\u0000|\u0001/);segs.splice(i,1,parts[0],`<span class="${r.hit?'kw-hit':'kw-miss'}">`,parts[1],'</span>',parts[2]);done=true;}}});});
      let model=segs.join('');
      model=model.replace(/\n/g,'<br>');
      ea.disabled=true;qa.querySelectorAll('button').forEach(b=>b.disabled=true);
      if(!ok&&!skip){const ai=await semClaude(q,ans,fb);if(ai&&ai.correct){ok=true;q._aiNote=ai.note||'';}}
      if(ok)addXP(30);
      finish(ok,`${ok?'✅ Strong answer!':'📚 Keep these key phrases:'}${q._aiNote!==undefined&&ok&&pct<60?' <span class="chip c">🤖 Claude: same meaning as the model answer</span>':''} Key-phrase score <b>${pct}%</b> (${hits}/${res.length})<div class="meter"><i style="width:${pct}%"></i></div>
       <div class="slides">Missing key phrases: ${res.filter(r=>!r.hit).map(r=>`<span class="kw-miss">${esc(r.k)}</span>`).join(' ')||'none 🎉'}</div>
       <div class="model"><b>Model answer (slide wording):</b><br>${model}</div>${!ok&&!skip?`<button class="btn lime sm" style="margin-top:8px" id="ov">My answer had it ✅ (self-mark)</button>`:''}`);
      const ov=fb.querySelector('#ov');if(ov)ov.onclick=()=>{ov.remove();addXP(30);nx.querySelector('#nb').onclick=()=>onNext(true);fb.querySelector('.fb').className='fb ok';toast('Self-marked as correct');};};
    qa.querySelector('#es').onclick=()=>{if(ea.value.trim().length<3){ea.focus();return;}grade(false);};qa.querySelector('#ek').onclick=()=>grade(true);}
}

/* ---------------- CODE ---------------- */
function code(k){const t=CUR.t,C=t.code;k=Math.min(Math.max(k||0,0),C.length-1);const c=C[k];mark('code',k);
  const stg=shell('code',`<div id="cq"></div>${dots(C.length,k)}<div class="row" style="margin-top:12px"><button class="btn ghost sm" onclick="code(${k-1})" ${k===0?'disabled':''}>◀ Previous question</button></div>`);const host=stg.querySelector('#cq');
  const nextFn=()=>{if(k<C.length-1)code(k+1);else{const p=P(t.id);if(!p.code){p.code=1;addXP(25,'💻 Code complete');}save();checkDone();nextStep('code');}};
  if(c.type!=='fill'){askQ(c,host,nextFn,`💻 Code · ${k+1} of ${C.length}`);return;}
  const parts=c.src.split(/\{\{(.+?)\}\}/);let html='';parts.forEach((p,i)=>{if(i%2===0)html+=hl(p);else{const alts=p.split('|');html+=`<input data-a="${esc(p)}" style="--w:${Math.max(60,alts[0].length*9+26)}px" autocomplete="off" spellcheck="false">`;}});
  host.innerHTML=`<div class="card"><div class="kicker">💻 Code · ${k+1} of ${C.length}</div><span class="qtype calc">⌨️ Fill in the missing code</span><h3>${c.t}</h3><pre class="code">${html}</pre>
  <div class="row"><button class="btn sm" id="ck">Check ✔</button><button class="btn ghost sm" id="cs">Show answers</button></div><div id="fb"></div><div class="row end" id="nx" style="margin-top:12px"></div></div>`;
  const ins=[...host.querySelectorAll('pre input')];if(ins[0])ins[0].focus();
  ins.forEach((inp,i)=>inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();(ins[i+1]||host.querySelector('#ck')).focus();if(!ins[i+1])check(false);}});
  const check=(show)=>{let ok=0;ins.forEach(inp=>{const alts=inp.dataset.a.split('|');const good=alts.some(a=>norm(a)===norm(inp.value));if(show){inp.value=alts[0];inp.className='ok';}else{inp.className=good?'ok':'bad';if(good)ok++;}});
    if(show){host.querySelector('#fb').innerHTML=`<div class="fb no">👀 Answers filled in. Read the code line by line once.<div class="model">${c.why}</div></div>`;}
    else{const all=ok===ins.length;snd(all);streak(all);if(all){addXP(20);fx.burst(40);}host.querySelector('#fb').innerHTML=`<div class="fb ${all?'ok':'no'}">${all?'✅ Perfect code!':`❌ ${ok}/${ins.length} correct — red boxes are wrong. Try again or show answers.`}<div class="model">${all?c.why:''}</div></div>`;if(!all)return;}
    host.querySelector('#nx').innerHTML=`<button class="btn" id="nb">Next ▶</button>`;host.querySelector('#nb').onclick=nextFn;};
  host.querySelector('#ck').onclick=()=>check(false);host.querySelector('#cs').onclick=()=>check(true);}

/* ---------------- CALC ---------------- */
function calc(k){const t=CUR.t,C=t.calc;k=Math.min(Math.max(k||0,0),C.length-1);const c=C[k];let s=0;mark('calc',k);
  const stg=shell('calc',`<div class="card"><div class="kicker">🧮 Calculation · ${k+1} of ${C.length}</div><h3>${c.t}</h3><div class="slides">Worked example — reveal one step at a time</div><div id="steps"></div><div class="row" style="margin-top:8px"><button class="btn lime sm" id="ns">Next step ⬇</button></div></div><div id="pq" style="margin-top:14px"></div>${dots(C.length,k)}<div class="row" style="margin-top:12px"><button class="btn ghost sm" onclick="calc(${k-1})" ${k===0?'disabled':''}>◀ Previous question</button></div>`);
  const box=stg.querySelector('#steps'),ns=stg.querySelector('#ns');
  const step=()=>{box.insertAdjacentHTML('beforeend',`<div class="calcstep">${s+1}. ${c.steps[s]}</div>`);s++;snd(true);if(s>=c.steps.length){ns.remove();
    askQ({type:'calc',q:'🎯 Your turn: '+c.q,a:c.a,tol:c.tol,alts:c.alts,why:'Use the same steps as the worked example.'},stg.querySelector('#pq'),()=>{if(k<C.length-1)calc(k+1);else{const p=P(t.id);if(!p.calc){p.calc=1;addXP(25,'🧮 Calc complete');}save();checkDone();nextStep('calc');}},'Practice');}};
  ns.onclick=step;step();}

/* ---------------- TEST ---------------- */
let TQ=[],TK=0,TS=0,TWRONG=[],TRES=[];
function test(retry){const t=CUR.t;mark('test',0);TQ=retry?TWRONG.slice():t.test.slice();TK=0;TS=0;TWRONG=[];TRES=[];
  const intro=shell('test',`<div class="card center"><div class="kicker">⚔️ ${t.boss?'Final Boss':'Topic test'}</div><h3>${retry?'Retry the ones you missed':'Ready? '+TQ.length+' questions, one at a time.'}</h3>
  <p class="simple">🔘 MCQ (memory) → ✏️ one-word → 🧮 calculations (data given) → 📝 exam-style answers. Take your time. Only one question is on screen at once.</p>
  <button class="btn pink startbtn" onclick="testQ()">⚔️ Begin</button></div>`);}
function testBack(){if(TK>0){TK--;TRES.length=TK;TS=TRES.filter(Boolean).length;testQ();}}
function testQ(){const t=CUR.t;if(TK>=TQ.length){TWRONG=TQ.filter((q,i)=>!TRES[i]);return testEnd();}const q=TQ[TK];
  const stg=shell('test',`<div class="meter"><i style="width:${TK/TQ.length*100}%"></i></div><div id="tq"></div><div class="row" style="margin-top:12px"><button class="btn ghost sm" onclick="testBack()" ${TK===0?'disabled':''}>◀ Previous question</button></div>`);
  askQ(q,stg.querySelector('#tq'),ok=>{missRecord(q,ok);TRES[TK]=ok;TS=TRES.filter(Boolean).length;TK++;testQ();},`⚔️ Question ${TK+1} of ${TQ.length} · score ${TS}`);}
function testEnd(){const t=CUR.t,pct=Math.round(TS/TQ.length*100),stars=pct>=90?3:pct>=70?2:pct>=40?1:0;const p=P(t.id);
  if(stars>(p.stars||0)){p.stars=stars;}p.test=1;save();checkDone();if(stars)fx.burst(150);addXP(stars*20,'⚔️ Test finished');
  const nx=CUR.i<ALL.length-1?CUR.i+1:null;
  shell('test',`<div class="card result"><div class="kicker">Results</div><div class="stars">${[0,1,2].map(i=>`<span style="animation-delay:${i*0.25}s">${i<stars?'⭐':'☆'}</span>`).join('')}</div>
  <div class="score">${TS} / ${TQ.length}</div><p class="simple">${pct>=90?'Exam-ready! The professor can nitpick all he wants 😎':pct>=70?'Very good — retry the missed ones to reach 100.':'Go back to 🧠 Memorize, then retry. You’re building it!'}</p>
  ${t.boss&&missCount()?`<div class="tip" style="justify-content:center;text-align:left"><span class="e">📕</span><div>You have <b>${missCount()}</b> question${missCount()>1?'s':''} you got wrong or didn't know (from all tests). Answer them again now to fix them.</div></div><div class="row" style="justify-content:center;margin:12px 0"><button class="btn pink startbtn" onclick="missStart()">📕 Review my ${missCount()} mistakes</button></div>`:''}
  ${!t.boss?`<div class="row" style="justify-content:center;margin:12px 0"><button class="btn pink" onclick="go2('flow',0)">🧭 Review: Topic ${CUR.i+1} flow diagram</button></div>`:''}
  <div class="row" style="justify-content:center">${TWRONG.length?`<button class="btn gold" onclick="test(true)">🔁 Retry ${TWRONG.length} missed</button>`:''}<button class="btn ghost" onclick="go2('mem',0)">🧠 Review cards</button>${nx!==null?`<button class="btn lime" onclick="openTopic(${nx})">Next: ${ALL[nx].boss?'Final Boss 👑':'Topic '+(nx+1)} ▶</button>`:''}<button class="btn" onclick="go('map')">🗺️ Map</button></div></div>`);}
function buildBoss(){const pool=[];TOPICS.forEach(t=>t.test.forEach(q=>pool.push(q)));for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
  const pick=[...pool.filter(q=>q.type==='mcq').slice(0,8),...pool.filter(q=>q.type==='word').slice(0,5),...pool.filter(q=>q.type==='calc').slice(0,2),...pool.filter(q=>q.type==='exam').slice(0,6)];BOSS.test=pick;}

/* ---------------- boot ---------------- */
TOPICS.forEach((t,i)=>t.test.forEach((q,j)=>{q.qid='T'+i+'_'+j;}));
fx.init();hud();home();dbInit();
</script>
</body>
</html>
