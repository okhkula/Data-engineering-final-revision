
/* ================= game engine ================= */
const app=document.getElementById('app');
const BOSS={id:'boss',emoji:'👑',color:'#ff5a6e',group:'Final',title:'FINAL BOSS: Mixed Exam',slides:'All 71 slides',learn:[],mem:[],code:[],calc:[],test:[],boss:true};
const ALL=[...TOPICS,BOSS];
const EDGES=['a fact table needs keys','dimensions become cube axes','DATE dimension → time series','load dates in Python','Timestamp index → transform & plot','change frequency / smooth it','next data type: images','pixels → NumPy → ML','next data type: text','everything → Final Boss'];
const SAYINGS=['One card at a time — you got this! 💪','Small steps → 100/100 🎯','Read it, picture it, say it out loud 🗣️','Your brain loves pictures. Look at the visual first 👀','Mistakes = XP for your brain 🧠','Exam wording matters — copy the key phrases ✍️','Breathe. Next card. 🌬️'];

let S={xp:0,streak:0,prog:{}};
try{const raw=localStorage.getItem('de_final_rev_v1');if(raw)S=Object.assign(S,JSON.parse(raw));}catch(e){}
function save(){try{localStorage.setItem('de_final_rev_v1',JSON.stringify(S));}catch(e){}}
function P(id){return S.prog[id]||(S.prog[id]={});}
function stepsOf(t){if(t.boss)return['test'];const s=['learn','mem'];if(t.code.length)s.push('code');if(t.calc.length)s.push('calc');s.push('test');return s;}
const STEPNAME={learn:'📖 Learn',mem:'🧠 Memorize',code:'💻 Code',calc:'🧮 Calc',test:'⚔️ Test'};

function hud(){const lv=Math.floor(S.xp/250)+1;document.getElementById('lvl').textContent='LV '+lv;document.getElementById('xpbar').style.width=((S.xp%250)/250*100)+'%';document.getElementById('xpn').textContent=S.xp+' XP';document.getElementById('streak').textContent='🔥 '+S.streak;}
function toast(m){const t=document.getElementById('toast');t.innerHTML=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),1600);}
function addXP(n,m){const before=Math.floor(S.xp/250);S.xp+=n;save();hud();if(m)toast(m+'  +'+n+' XP');if(Math.floor(S.xp/250)>before){setTimeout(()=>{fx.burst(140);toast('⭐ LEVEL UP! Level '+(Math.floor(S.xp/250)+1));},700);}}
function streak(ok){S.streak=ok?S.streak+1:0;save();hud();if(ok&&S.streak>0&&S.streak%5===0){fx.burst(60);toast('🔥 '+S.streak+' in a row!');}}
function toggleSound(){soundOn=!soundOn;document.getElementById('snd').textContent=soundOn?'🔊':'🔇';}
function mascot(){return `<div class="mascot"><div class="face">🤖</div><div class="say">${SAYINGS[Math.floor(Math.random()*SAYINGS.length)]}</div></div>`;}
function norm(s){return String(s).toLowerCase().replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/[\s'"`()]/g,'').replace(/\.$/,'');}
function topicStars(id){return P(id).stars||0;}
function nextTopic(){for(let i=0;i<ALL.length;i++){if(!P(ALL[i].id).stars)return i;}return 0;}

/* ---------------- routing ---------------- */
function go(v){clearTimers();window.scrollTo(0,0);if(v==='home')home();else if(v==='map')map();}

function home(){
  const started=Object.keys(S.prog).length>0;
  app.innerHTML=`<div class="hero"><div class="bot">🤖</div>
  <div class="kicker">Data Engineering · Chapter 6</div>
  <h1>Final Revision Quest</h1>
  <p>ETL of time-series, images, texts, and tabular data — every slide turned into a game. One small card at a time. No overwhelm.</p>
  <button class="btn pink startbtn" onclick="go('map')">▶ ${started?'CONTINUE SESSION':'START SESSION'}</button>
  <div class="howto">
   <div><b>📖</b>Learn with pictures</div><div><b>🧠</b>Memorize exact exam wording</div><div><b>💻</b>Fill-in-the-code</div><div><b>🧮</b>Step-by-step calcs</div><div><b>⚔️</b>Test one question at a time</div></div>
  <p class="slides">${TOPICS.length} topics + Final Boss · covers all 71 slides · progress is kept in this browser</p></div>`;
}

function map(){
  const n=ALL.length,H=40+n*230;const pos=ALL.map((t,i)=>({x:300+170*Math.sin(i*1.25),y:80+i*230}));
  let edges='',nodes='';
  for(let i=0;i<n-1;i++){const a=pos[i],b=pos[i+1];const my=(a.y+b.y)/2;
    edges+=`<path d="M${a.x} ${a.y} C ${a.x} ${my}, ${b.x} ${my}, ${b.x} ${b.y}" stroke="${ALL[i].color}" stroke-width="5" fill="none" class="flowdash" opacity=".85"/>`;
    const lx=(a.x+b.x)/2,ly=my+12;edges+=`<g><rect x="${lx-108}" y="${ly-14}" width="216" height="26" rx="13" fill="#11143a" stroke="#3a4090"/><text x="${lx}" y="${ly+4}" fill="#cfd3ff" font-size="12.5" font-weight="700" text-anchor="middle">${EDGES[i]}</text></g>`;}
  // cross-link cube -> resampling
  const c=pos[2],r=pos[6];edges+=`<path d="M${c.x+44} ${c.y} C 665 ${c.y+150}, 665 ${r.y-150}, ${r.x+44} ${r.y}" stroke="#9b7bff" stroke-width="3" fill="none" stroke-dasharray="3 9" class="flowdash"/><text x="652" y="${(c.y+r.y)/2}" fill="#c9b8ff" font-size="12.5" font-weight="800" text-anchor="middle" transform="rotate(90 652 ${(c.y+r.y)/2})">Roll Up = downsampling · Drill down = upsampling</text>`;
  const nx=nextTopic();
  ALL.forEach((t,i)=>{const p=pos[i],st=topicStars(t.id);const words=t.title.split(' ');let l1='',l2='';words.forEach(w=>{if((l1+' '+w).trim().length<=22&&!l2)l1=(l1+' '+w).trim();else l2=(l2+' '+w).trim();});
    nodes+=`<g class="node" onclick="openTopic(${i})">${i===nx?`<circle cx="${p.x}" cy="${p.y}" r="46" fill="none" stroke="${t.color}" stroke-width="4" class="ring"/>`:''}
    <circle class="core" cx="${p.x}" cy="${p.y}" r="44" fill="${st?t.color:'#1f2350'}" stroke="${t.color}" stroke-width="4"/>
    <text x="${p.x}" y="${p.y+12}" font-size="34" text-anchor="middle">${t.emoji}</text>
    <text x="${p.x}" y="${p.y-54}" fill="${t.color}" font-size="12" font-weight="800" text-anchor="middle">${t.boss?'FINAL':'TOPIC '+(i+1)}</text>
    <text x="${p.x}" y="${p.y+64}" fill="#f3f4ff" font-size="14.5" font-weight="800" text-anchor="middle">${esc(l1)}</text>${l2?`<text x="${p.x}" y="${p.y+81}" fill="#f3f4ff" font-size="14.5" font-weight="800" text-anchor="middle">${esc(l2)}</text>`:''}
    <text x="${p.x}" y="${p.y+(l2?100:83)}" font-size="14" text-anchor="middle" fill="#ffd23f">${'★'.repeat(st)}${'☆'.repeat(3-st)}</text></g>`;});
  const done=TOPICS.filter(t=>P(t.id).stars).length;
  app.innerHTML=`<div class="thead"><div class="temoji">🗺️</div><div><small>Chapter 6 · ETL of time-series, images, texts, and tabular data</small><h2>Your Quest Map</h2></div></div>
  ${mascot()}
  <div class="legend"><span style="background:#3ee6ff">🧱 Tabular / Data Warehouse (1–3)</span><span style="background:#a6ff4d">📈 Time series (4–7)</span><span style="background:#9b7bff;color:#fff">🖼️ Images (8–9)</span><span style="background:#ffd23f">📝 Text (10)</span></div>
  <div class="row" style="justify-content:center;margin:10px 0"><button class="btn lime" onclick="openTopic(${nx})">▶ ${done?'Continue':'Start'}: ${ALL[nx].boss?'Final Boss':'Topic '+(nx+1)}</button><span class="pill">${done}/${TOPICS.length} topics cleared</span></div>
  <div class="mapwrap map"><svg viewBox="0 0 690 ${H}">${edges}${nodes}</svg></div>
  <div class="row" style="justify-content:center;margin-top:10px"><button class="btn ghost sm" onclick="resetAll()">↺ Reset progress</button></div>`;
}
function resetAll(){modal('Reset all XP and stars?',()=>{S={xp:0,streak:0,prog:{}};save();hud();map();});}
function modal(msg,yes){const d=document.createElement('div');d.className='modal';d.innerHTML=`<div class="card center"><h3>${msg}</h3><div class="row" style="justify-content:center"><button class="btn red sm" id="my">Yes</button><button class="btn ghost sm" id="mn">Cancel</button></div></div>`;document.body.appendChild(d);d.querySelector('#my').onclick=()=>{d.remove();yes();};d.querySelector('#mn').onclick=()=>d.remove();}

/* ---------------- topic shell ---------------- */
let CUR=null;
function openTopic(i,step){clearTimers();const t=ALL[i];CUR={i,t};if(t.boss)buildBoss();const st=stepsOf(t);go2(step||st[0],0);}
function shell(step,inner){const t=CUR.t,st=stepsOf(t),pr=P(t.id);
  const all=['learn','mem','code','calc','test'];
  const pills=t.boss?'':all.map(s=>{if(!st.includes(s))return `<span class="step skip">${STEPNAME[s]}</span>`;return `<button class="step ${s===step?'on':''} ${pr[s]?'done':''}" onclick="go2('${s}',0)">${pr[s]&&s!==step?'✓ ':''}${STEPNAME[s]}</button>`;}).join('');
  app.innerHTML=`<div class="thead"><div class="temoji" style="border-color:${t.color}">${t.emoji}</div><div><small>${t.boss?'FINAL BOSS':'Topic '+(CUR.i+1)+' · '+t.group} · ${t.slides}</small><h2>${t.title}</h2></div></div>
  <div class="steps">${pills}</div>${mascot()}<div id="stage">${inner||''}</div>`;
  window.scrollTo({top:0,behavior:'smooth'});
  return document.getElementById('stage');}
function go2(step,k){clearTimers();if(step==='learn')learn(k);else if(step==='mem')mem();else if(step==='code')code(k);else if(step==='calc')calc(k);else test();}
function nextStep(cur){const st=stepsOf(CUR.t);const i=st.indexOf(cur);if(i<st.length-1)go2(st[i+1],0);}
function dots(n,k){return `<div class="dots">${Array.from({length:n},(_,i)=>`<i class="${i===k?'on':i<k?'ok':''}"></i>`).join('')}</div>`;}

/* ---------------- LEARN ---------------- */
function learn(k){const t=CUR.t,L=t.learn,c=L[k];
  const stg=shell('learn',`<div class="card"><div class="kicker">📖 Learn · card ${k+1} of ${L.length} <span class="slides">· slide ${c.s}</span></div><h3>${c.t}</h3>${c.html}</div>
  ${dots(L.length,k)}<div class="row between"><button class="btn ghost" ${k?'':'disabled'} onclick="learn(${k-1})">◀ Back</button><button class="btn" onclick="${k<L.length-1?`learn(${k+1})`:`learnDone()`}">${k<L.length-1?'Next ▶':'Got it → Memorize 🧠'}</button></div>`);
  if(c.init)c.init(stg.querySelector('.card'));}
function learnDone(){const p=P(CUR.t.id);if(!p.learn){p.learn=1;addXP(20,'📖 Learn complete');}save();nextStep('learn');}

/* ---------------- MEMORIZE ---------------- */
let MQ=[],MT=0,MDONE=0;
function mem(){MQ=CUR.t.mem.map((_,i)=>i);MT=MQ.length;MDONE=0;memCard();}
function blanks(x){return esc(x).replace(/\{([^}]+)\}/g,(m,a)=>`<span class="blank" data-a="${a.replace(/"/g,'&quot;')}" onclick="this.classList.add('show')">${a}</span>`);}
function memCard(){const t=CUR.t;
  if(!MQ.length){shell('mem',`<div class="card center"><div class="kicker">🧠 Memorize · complete!</div><h3>Memory hook 🪝</h3><div class="memo" style="text-align:left">${t.mnemo}</div>
  <p class="simple">Say the hook out loud twice, then move on.</p><div class="row" style="justify-content:center"><button class="btn ghost" onclick="mem()">🔁 Run the cards again</button><button class="btn" onclick="memDone()">Continue ▶</button></div></div>`);fx.burst(50);return;}
  const i=MQ[0],c=t.mem[i];
  shell('mem',`<div class="card"><div class="kicker">🧠 Memorize · ${MDONE}/${MT} locked in</div>
  <div class="memsimple">💡 ${c.s}</div>
  <div class="exact" id="ex"><span class="lab">📜 Exam wording — tap each blank to reveal</span><div id="exb">${blanks(c.x)}</div></div>
  <div class="row" style="margin-top:12px"><button class="btn ghost sm" onclick="document.querySelectorAll('#exb .blank').forEach(b=>b.classList.add('show'))">👁 Reveal all</button><button class="btn gold sm" onclick="typeMode()">✍️ Type the blanks</button></div>
  <div class="row between" style="margin-top:16px"><button class="btn red" onclick="memAns(false)">😅 Again later</button><button class="btn lime" onclick="memAns(true)">✅ I know it</button></div></div>
  <div class="meter" style="margin-top:14px"><i style="width:${MDONE/MT*100}%"></i></div>`);}
function typeMode(){const box=document.getElementById('exb');box.querySelectorAll('.blank').forEach(b=>{const inp=document.createElement('input');inp.className='ans';inp.dataset.a=b.dataset.a;inp.style.cssText=`display:inline-block;width:${Math.max(70,b.dataset.a.length*10+20)}px;padding:2px 6px;font-size:15px;margin:2px`;b.replaceWith(inp);});
  const btn=document.createElement('button');btn.className='btn sm';btn.textContent='Check ✔';btn.style.marginTop='10px';btn.onclick=()=>{let ok=0,all=0;box.querySelectorAll('input').forEach(inp=>{all++;const good=norm(inp.value).replace(/[^a-z0-9+\-=]/g,'')===norm(inp.dataset.a).replace(/[^a-z0-9+\-=]/g,'');if(good)ok++;const s=document.createElement('span');s.className='blank show';s.style.color=good?'#7dffb5':'#ff9aa6';s.textContent=inp.dataset.a+(good?' ✓':' ✗');inp.replaceWith(s);});snd(ok===all);if(ok===all){fx.burst(40);}btn.remove();toast(`${ok}/${all} blanks exact`);};box.appendChild(document.createElement('br'));box.appendChild(btn);}
function memAns(ok){const i=MQ.shift();if(ok){MDONE++;addXP(5);snd(true);}else{MQ.push(i);snd(false);}memCard();}
function memDone(){const p=P(CUR.t.id);if(!p.mem){p.mem=1;addXP(25,'🧠 Memorized');}save();nextStep('mem');}

/* ---------------- question engine ---------------- */
function askQ(q,host,onNext,label){
  const typeLab={mcq:'🔘 MCQ · memory',word:'✏️ One-word answer',exam:'📝 Exam question (write it like the slides)',calc:'🧮 Calculation'}[q.type]||'';
  host.innerHTML=`<div class="card"><div class="kicker">${label||''}</div><span class="qtype ${q.type}">${typeLab}</span><div class="qq">${q.q}</div><div id="qa"></div><div id="fb"></div><div class="row end" id="nx" style="margin-top:12px"></div></div>`;
  const qa=host.querySelector('#qa'),fb=host.querySelector('#fb'),nx=host.querySelector('#nx');
  const finish=(ok,html)=>{fb.innerHTML=`<div class="fb ${ok?'ok':'no'}">${html}</div>`;snd(ok);streak(ok);if(ok){fx.burst(35);}nx.innerHTML=`<button class="btn" id="nb">Next ▶</button>`;nx.querySelector('#nb').onclick=()=>onNext(ok);nx.querySelector('#nb').focus();};
  if(q.type==='mcq'){qa.innerHTML=`<div class="opts">${q.o.map((o,i)=>`<button class="opt" data-i="${i}">${String.fromCharCode(65+i)}. ${esc(o)}</button>`).join('')}</div>`;
    qa.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,ok=i===q.a;qa.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(+x.dataset.i===q.a)x.classList.add('right');});if(!ok)b.classList.add('wrong');if(ok)addXP(15);finish(ok,(ok?'✅ Correct! ':'❌ Not quite. ')+`<div class="model">${q.why||''}</div>`);});}
  else if(q.type==='word'||q.type==='calc'){qa.innerHTML=`<div class="row"><input class="ans" id="wi" placeholder="Type your answer…" style="flex:1;min-width:180px" autocomplete="off"><button class="btn sm" id="ws">Submit</button></div>`;
    const wi=qa.querySelector('#wi');wi.focus();const sub=()=>{if(!wi.value.trim())return;let ok;
      if(typeof q.a==='number'){const v=parseFloat(wi.value.replace(/,/g,''));ok=Math.abs(v-q.a)<=(q.tol||0.01);}else ok=q.a.some(a=>norm(a)===norm(wi.value));
      wi.disabled=true;qa.querySelector('#ws').disabled=true;if(ok)addXP(q.type==='calc'?20:15);
      finish(ok,(ok?'✅ Correct! ':'❌ Answer: <b>'+esc(Array.isArray(q.a)?q.a[0]:q.a)+'</b> ')+`<div class="model">${q.why||''}</div>`);};
    qa.querySelector('#ws').onclick=sub;wi.onkeydown=e=>{if(e.key==='Enter')sub();};}
  else if(q.type==='exam'){qa.innerHTML=`<textarea class="ans" id="ea" placeholder="Write your full answer, the way you would in the exam…"></textarea><div class="row" style="margin-top:8px"><button class="btn pink sm" id="es">Submit answer</button><button class="btn ghost sm" id="ek">I don't know — show me</button></div>`;
    const ea=qa.querySelector('#ea');
    const grade=(skip)=>{const ans=skip?'':ea.value;const A=ans.toLowerCase().replace(/[’‘]/g,"'");const A2=A.replace(/\s+/g,'');
      const escRe=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
      const has=a=>{const al=a.toLowerCase();if(al.replace(/[^a-z0-9]/g,'').length<=2)return new RegExp('(^|[^a-z0-9])'+escRe(al)+'([^a-z0-9]|$)','i').test(A);return A.includes(al)||A2.includes(al.replace(/\s+/g,''));};
      const res=q.keys.map(k=>{const alts=k.split('|');return {k:alts[0],alts,hit:alts.some(has)};});
      const hits=res.filter(r=>r.hit).length,pct=Math.round(hits/res.length*100),ok=pct>=60;
      let segs=esc(q.model).split(/(<[^>]+>)/);
      res.forEach(r=>{let done=false;r.alts.forEach(a=>{if(done)return;const ea=esc(a);const short=a.replace(/[^a-z0-9]/gi,'').length<=2;const re=short?new RegExp('(^|[^A-Za-z0-9])('+escRe(ea)+')(?=[^A-Za-z0-9]|$)','i'):new RegExp('()('+escRe(ea)+')','i');
        for(let i=0;i<segs.length&&!done;i+=2){if(re.test(segs[i])){const parts=segs[i].replace(re,(m,p1,p2)=>p1+'\u0000'+p2+'\u0001').split(/\u0000|\u0001/);segs.splice(i,1,parts[0],`<span class="${r.hit?'kw-hit':'kw-miss'}">`,parts[1],'</span>',parts[2]);done=true;}}});});
      let model=segs.join('');
      model=model.replace(/\n/g,'<br>');
      ea.disabled=true;qa.querySelectorAll('button').forEach(b=>b.disabled=true);if(ok)addXP(30);
      finish(ok,`${ok?'✅ Strong answer!':'📚 Keep these key phrases:'} Key-phrase score <b>${pct}%</b> (${hits}/${res.length})<div class="meter"><i style="width:${pct}%"></i></div>
       <div class="slides">Missing key phrases: ${res.filter(r=>!r.hit).map(r=>`<span class="kw-miss">${esc(r.k)}</span>`).join(' ')||'none 🎉'}</div>
       <div class="model"><b>Model answer (slide wording):</b><br>${model}</div>${!ok&&!skip?`<button class="btn lime sm" style="margin-top:8px" id="ov">My answer had it ✅ (self-mark)</button>`:''}`);
      const ov=fb.querySelector('#ov');if(ov)ov.onclick=()=>{ov.remove();addXP(30);nx.querySelector('#nb').onclick=()=>onNext(true);fb.querySelector('.fb').className='fb ok';toast('Self-marked as correct');};};
    qa.querySelector('#es').onclick=()=>{if(ea.value.trim().length<3){ea.focus();return;}grade(false);};qa.querySelector('#ek').onclick=()=>grade(true);}
}

/* ---------------- CODE ---------------- */
function code(k){const t=CUR.t,C=t.code,c=C[k];
  const stg=shell('code',`<div id="cq"></div>${dots(C.length,k)}`);const host=stg.querySelector('#cq');
  const nextFn=()=>{if(k<C.length-1)code(k+1);else{const p=P(t.id);if(!p.code){p.code=1;addXP(25,'💻 Code complete');}save();nextStep('code');}};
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
function calc(k){const t=CUR.t,C=t.calc,c=C[k];let s=0;
  const stg=shell('calc',`<div class="card"><div class="kicker">🧮 Calculation · ${k+1} of ${C.length}</div><h3>${c.t}</h3><div class="slides">Worked example — reveal one step at a time</div><div id="steps"></div><div class="row" style="margin-top:8px"><button class="btn lime sm" id="ns">Next step ⬇</button></div></div><div id="pq" style="margin-top:14px"></div>${dots(C.length,k)}`);
  const box=stg.querySelector('#steps'),ns=stg.querySelector('#ns');
  const step=()=>{box.insertAdjacentHTML('beforeend',`<div class="calcstep">${s+1}. ${c.steps[s]}</div>`);s++;snd(true);if(s>=c.steps.length){ns.remove();
    askQ({type:'calc',q:'🎯 Your turn: '+c.q,a:c.a,tol:c.tol,why:'Use the same steps as the worked example.'},stg.querySelector('#pq'),()=>{if(k<C.length-1)calc(k+1);else{const p=P(t.id);if(!p.calc){p.calc=1;addXP(25,'🧮 Calc complete');}save();nextStep('calc');}},'Practice');}};
  ns.onclick=step;step();}

/* ---------------- TEST ---------------- */
let TQ=[],TK=0,TS=0,TWRONG=[];
function test(retry){const t=CUR.t;TQ=retry?TWRONG.slice():t.test.slice();TK=0;TS=0;TWRONG=[];
  const intro=shell('test',`<div class="card center"><div class="kicker">⚔️ ${t.boss?'Final Boss':'Topic test'}</div><h3>${retry?'Retry the ones you missed':'Ready? '+TQ.length+' questions, one at a time.'}</h3>
  <p class="simple">🔘 MCQ (memory) → ✏️ one-word → 📝 exam-style answers. Take your time. Only one question is on screen at once.</p>
  <button class="btn pink startbtn" onclick="testQ()">⚔️ Begin</button></div>`);}
function testQ(){const t=CUR.t;if(TK>=TQ.length)return testEnd();const q=TQ[TK];
  const stg=shell('test',`<div class="meter"><i style="width:${TK/TQ.length*100}%"></i></div><div id="tq"></div>`);
  askQ(q,stg.querySelector('#tq'),ok=>{if(ok)TS++;else TWRONG.push(q);TK++;testQ();},`⚔️ Question ${TK+1} of ${TQ.length} · score ${TS}`);}
function testEnd(){const t=CUR.t,pct=Math.round(TS/TQ.length*100),stars=pct>=90?3:pct>=70?2:pct>=40?1:0;const p=P(t.id);
  if(stars>(p.stars||0)){p.stars=stars;}p.test=1;save();if(stars)fx.burst(150);addXP(stars*20,'⚔️ Test finished');
  const nx=CUR.i<ALL.length-1?CUR.i+1:null;
  shell('test',`<div class="card result"><div class="kicker">Results</div><div class="stars">${[0,1,2].map(i=>`<span style="animation-delay:${i*0.25}s">${i<stars?'⭐':'☆'}</span>`).join('')}</div>
  <div class="score">${TS} / ${TQ.length}</div><p class="simple">${pct>=90?'Exam-ready! The professor can nitpick all he wants 😎':pct>=70?'Very good — retry the missed ones to reach 100.':'Go back to 🧠 Memorize, then retry. You’re building it!'}</p>
  <div class="row" style="justify-content:center">${TWRONG.length?`<button class="btn gold" onclick="test(true)">🔁 Retry ${TWRONG.length} missed</button>`:''}<button class="btn ghost" onclick="go2('mem',0)">🧠 Review cards</button>${nx!==null?`<button class="btn lime" onclick="openTopic(${nx})">Next: ${ALL[nx].boss?'Final Boss 👑':'Topic '+(nx+1)} ▶</button>`:''}<button class="btn" onclick="go('map')">🗺️ Map</button></div></div>`);}
function buildBoss(){const pool=[];TOPICS.forEach(t=>t.test.forEach(q=>pool.push(q)));for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
  const pick=[...pool.filter(q=>q.type==='mcq').slice(0,8),...pool.filter(q=>q.type==='word').slice(0,6),...pool.filter(q=>q.type==='exam').slice(0,6)];BOSS.test=pick;}

/* ---------------- boot ---------------- */
fx.init();hud();home();
</script>
</body>
</html>
