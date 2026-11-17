
/* ================= Ask-a-question box + slides link ================= */
const SITE_URL='https://data-engineering-final-revision.vercel.app';
const PPT_PATH=(location.hostname.endsWith('vercel.app')?'':SITE_URL+'/')+'Chapter6_ETL_of_time-series_images_texts_and_tabular_data.pptx';
const PPT_NAME='Chapter6_ETL_of_time-series_images_texts_and_tabular_data.pptx';
async function cap(n){try{return window.claude?await window.claude.use(n):null;}catch(e){return null;}}
let KB=null,ASKH=[],askBusy=false,askCtl=null;
function buildKB(){if(KB)return KB;
  const strip=h=>String(h).replace(/<[^>]+>/g,' ').replace(/&gt;/g,'>').replace(/&lt;/g,'<').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/\s+/g,' ').trim();
  let t='=== RAW TEXT OF THE 71 SLIDES ===\n'+RAW_SLIDES+'\n\n=== STUDY NOTES PER TOPIC (these describe the slide pictures, diagrams, code screenshots and their outputs) ===\n';
  TOPICS.forEach((tp,i)=>{t+=`\n## Topic ${i+1}: ${tp.title} (${tp.slides})\n`;
    tp.learn.forEach(c=>t+=`- [slide ${c.s}] ${c.t}: ${strip(c.html)}\n`);
    tp.mem.forEach(m=>t+=`- exact slide wording: ${m.x.replace(/[{}]/g,'')}\n`);
    tp.code.forEach(c=>{if(c.src)t+=`- code (${c.t}): ${c.src.replace(/\{\{(.+?)\}\}/g,(m,a)=>a.split('|')[0])}\n`;});});
  return KB=t;}

/* ---------- free in-browser slide search ---------- */
const STOP=new Set('a an the is are was were be been of to in on for and or with by as at from that this these those it its what which who whom how why when where do does did can could should would will i you we they he she me my your our their explain define definition describe tell about give list mean means meaning difference between vs versus please slide slides chapter use used using example examples'.split(' '));
const SYN={pk:'primary key',fk:'foreign key',olap:'cube operation',downsample:'downsampling',upsample:'upsampling',rollup:'roll up',drilldown:'drill down',ts:'time series',timeseries:'time series',pil:'pil pillow image',pillow:'pil image',grayscale:'convert l black white',greyscale:'convert l black white',bw:'black white',ann:'neural network',dl:'deep learning',ml:'machine learning',df:'dataframe',np:'numpy',pd:'pandas',moving:'rolling',window:'rolling window',stationary:'constant variance stationary',dims:'dimension',measure:'measure aggregated',keys:'key',spam:'binary classification spam',opsd:'open power systems data'};
function stem(w){return w.replace(/(ies)$/,'y').replace(/(ing|ed|es|s)$/,'').replace(/(ation)$/,'ate');}
function toks(t){t=String(t).toLowerCase().replace(/[_\-]/g,' ').replace(/[^a-z0-9+=. ]/g,' ');let out=[];t.split(/\s+/).forEach(w=>{w=w.replace(/^\.+|\.+$/g,'');if(!w||STOP.has(w))return;out.push(stem(w));if(Object.prototype.hasOwnProperty.call(SYN,w))SYN[w].split(' ').forEach(x=>out.push(stem(x)));});return out;}
let IDX=null;
function buildIndex(){if(IDX)return IDX;const strip=h=>String(h).replace(/<[^>]+>/g,' ').replace(/&gt;/g,'>').replace(/&lt;/g,'<').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/\s+/g,' ').trim();
  const docs=[];
  RAW_SLIDES.split(/=== SLIDE /).slice(1).forEach(b=>{const n=b.match(/^\d+/)[0];const body=b.replace(/^\d+\n?/,'').replace(/NOTES:/,'(notes)').trim();if(body.length>20)docs.push({kind:'slide',slide:n,title:body.split('\n')[0],text:body.split('\n').slice(1).join(' ').trim()||body});});
  TOPICS.forEach((tp,ti)=>{tp.learn.forEach(c=>docs.push({kind:'note',slide:c.s,title:c.t,topic:ti,text:strip(c.html)}));
    tp.mem.forEach(m=>docs.push({kind:'exact',slide:tp.slides.replace('Slides ',''),title:m.s,topic:ti,text:m.x.replace(/[{}]/g,'')}));
    tp.code.forEach(c=>{if(c.src)docs.push({kind:'code',slide:tp.slides.replace('Slides ',''),title:c.t,topic:ti,text:c.src.replace(/\{\{(.+?)\}\}/g,(m,a)=>a.split('|')[0])});});});
  docs.forEach(d=>{d.tk=toks(d.title+' '+d.title+' '+d.text);d.tf={};d.tk.forEach(w=>d.tf[w]=(d.tf[w]||0)+1);});
  const df={};docs.forEach(d=>Object.keys(d.tf).forEach(w=>df[w]=(df[w]||0)+1));
  const avg=docs.reduce((a,d)=>a+d.tk.length,0)/docs.length;
  return IDX={docs,df,avg,N:docs.length};}
function searchSlides(q){const I=buildIndex();const qt=[...new Set(toks(q))];if(!qt.length)return [];const ql=q.toLowerCase();
  const res=I.docs.map(d=>{let s=0;qt.forEach(w=>{const f=d.tf[w];if(!f)return;const idf=Math.log(1+(I.N-I.df[w]+0.5)/(I.df[w]+0.5));s+=idf*f*2.2/(f+1.2*(0.25+0.75*d.tk.length/I.avg));});
    const words=ql.replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(w=>w.length>2&&!STOP.has(w));for(let i=0;i<words.length-1;i++){if((d.title+' '+d.text).toLowerCase().includes(words[i]+' '+words[i+1]))s+=2;}
    if(d.kind==='exact')s*=1.25;if(d.kind==='slide')s*=1.1;return {d,s};}).filter(r=>r.s>0).sort((a,b)=>b.s-a.s);
  const seen=new Set(),out=[];for(const r of res){const k=r.d.text.slice(0,80);if(seen.has(k))continue;seen.add(k);out.push(r);if(out.length>=3)break;}return out;}
function searchAnswer(q){const r=searchSlides(q);
  if(!r.length||r[0].s<1.2)return `🔎 I couldn't find this in the Chapter 6 slides. Try different words (e.g. “slice”, “rolling window”, “surrogate key”, “thumbnail”).`;
  const lab={slide:'📄 Slide text',exact:'📜 Exam wording',note:'📖 Study note',code:'💻 Code'};
  const cut=t=>t.length>420?t.slice(0,420)+'…':t;
  return r.map((x,i)=>`${i===0?'**Best match**':'**Also related**'} · ${lab[x.d.kind]} · slide ${x.d.slide}${x.d.topic!==undefined?' · Topic '+(x.d.topic+1):''}\n**${x.d.title}**\n${x.d.kind==='code'?'```\n'+x.d.text+'\n```':cut(x.d.text)}`).join('\n\n');}
function md(s){let h=esc(s);h=h.replace(/```(?:\w+)?\n?([\s\S]*?)```/g,(m,c)=>`<pre class="code" style="margin:6px 0">${c}</pre>`).replace(/`([^`]+)`/g,'<code style="background:#0b0d22;padding:1px 5px;border-radius:5px;color:#8be9fd">$1</code>').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/^\s*[-•] (.*)$/gm,'• $1').replace(/\n/g,'<br>');return h;}
function askToggle(open){const p=document.getElementById('askp');const show=open===undefined?p.style.display==='none':open;p.style.display=show?'flex':'none';if(show)setTimeout(()=>document.getElementById('askin').focus(),50);}
async function askSend(){if(askBusy)return;const inp=document.getElementById('askin');const q=inp.value.trim();if(!q)return;
  const log=document.getElementById('asklog');const sample=await cap('sample');
  log.insertAdjacentHTML('beforeend',`<div class="amsg me">${esc(q)}</div>`);inp.value='';
  const a=document.createElement('div');a.className='amsg bot';a.innerHTML='<span class="slides">Thinking…</span>';log.appendChild(a);log.scrollTop=log.scrollHeight;
  if(!sample){const ans=searchAnswer(q);a.innerHTML=md(ans)+'<div class="slides" style="margin-top:6px">Slide search mode · free · works offline</div>';ASKH.push({q,a:ans});log.scrollTop=a.offsetTop-60;return;}
  askBusy=true;document.getElementById('asksend').disabled=true;askCtl=new AbortController();
  const where=CUR&&document.getElementById('stage')?`The student is currently studying Topic: "${CUR.t.title}".`:'';
  const instr=`You are a friendly tutor for a university Data Engineering course, Chapter 6 "ETL of time-series, images, texts, and tabular data". Answer the student's question using ONLY the course material below (slide text + study notes). Rules:
- If the answer is in the material, answer simply and clearly, in short points. When it is a definition, ALSO give the exact slide wording in quotes, because the professor marks on exact wording. Mention the slide number(s).
- If the question is about code, show the code exactly as in the slides.
- If the material does not cover the question, say plainly "This isn't covered in the Chapter 6 slides" and do not invent slide content. You may add one short general hint, clearly labelled as "Outside the slides".
- Keep answers under 180 words. Use **bold** for key terms. No headings.
${where}

COURSE MATERIAL:
${buildKB()}`;
  const msgs=[];ASKH.slice(-4).forEach(h=>{msgs.push({role:'user',content:h.q});msgs.push({role:'assistant',content:h.a});});
  msgs.push({role:'user',content:(msgs.length?'':instr+'\n\nSTUDENT QUESTION: ')+q});
  if(msgs.length>1)msgs[0].content=instr+'\n\nSTUDENT QUESTION: '+msgs[0].content;
  try{const r=await sample(msgs,{cache:false,signal:askCtl.signal,onText:({text})=>{a.innerHTML=md(text);log.scrollTop=log.scrollHeight;}});
    a.innerHTML=md(r.text);ASKH.push({q,a:r.text});addXP(5);}
  catch(e){const why=e&&e.code==='not_granted'?'Claude permission not given':e&&e.code==='rate_limited'?'Claude is busy':'Claude unavailable';a.innerHTML=md(searchAnswer(q))+`<div class="slides" style="margin-top:6px">${why} — showing slide search results instead</div>`;}
  askBusy=false;document.getElementById('asksend').disabled=false;log.scrollTop=log.scrollHeight;}
(function mountExtras(){
  const css=document.createElement('style');css.textContent=`
.askfab{position:fixed;left:18px;bottom:18px;z-index:40;border:0;border-radius:999px;padding:13px 18px;font-weight:800;font-size:15px;color:#fff;background:linear-gradient(135deg,var(--pink),var(--violet));box-shadow:0 8px 24px #0009,0 0 0 3px #ffffff22;animation:glow 2.4s ease-in-out infinite}
.askp{position:fixed;left:18px;bottom:78px;z-index:41;width:min(380px,calc(100vw - 24px));height:min(520px,calc(100vh - 120px));display:flex;flex-direction:column;background:#151838;border:2px solid var(--violet);border-radius:18px;box-shadow:0 20px 50px #000b;overflow:hidden}
.askh{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;background:linear-gradient(90deg,#3b1b5c,#1b2b5c);font-weight:800}
.askh small{display:block;font-weight:600;color:var(--mute);font-size:12px}
#asklog{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px}
.amsg{border-radius:14px;padding:9px 12px;font-size:14.5px;line-height:1.5;max-width:92%;word-wrap:break-word}
.amsg.me{align-self:flex-end;background:var(--cyan);color:#14143a;font-weight:700}
.amsg.bot{align-self:flex-start;background:#262b66;border:1px solid #3a4090}
.amsg pre.code{font-size:12px;white-space:pre-wrap}
.askf{display:flex;gap:6px;padding:10px;border-top:1px solid #2d3274}
.askf textarea{flex:1;resize:none;height:46px;background:#0c0f2a;border:2px solid var(--line);color:var(--ink);border-radius:12px;padding:8px;font-family:inherit;font-size:14px}
.sugg{display:flex;flex-wrap:wrap;gap:6px}
.sugg button{background:#1f2350;border:1px solid #3a4090;color:var(--cyan);border-radius:999px;padding:4px 10px;font-size:12.5px;font-weight:700}
.pptfoot{max-width:900px;margin:30px auto 90px;padding:0 16px}
.pptfoot .card{display:flex;gap:14px;align-items:center;flex-wrap:wrap}
.pptfoot .ic{font-size:38px}
.pptfoot a.lnk{color:var(--cyan);font-weight:800}`;
  document.head.appendChild(css);
  const foot=document.createElement('div');foot.className='pptfoot';
  foot.innerHTML=`<div class="card"><div class="ic">📎</div><div style="flex:1;min-width:220px"><div class="kicker">Original lecture slides</div><b>Chapter 6 – ETL of time-series, images, texts, and tabular data (.pptx)</b><div class="slides">Data Engineering · Dr. Salam Fraihat and Dr. Ghazi · 71 slides</div></div>
  <div class="row"><a class="btn sm" style="text-decoration:none" href="${PPT_PATH}" target="_blank" rel="noopener">⬇ Download the PPT</a></div></div>`;
  document.getElementById('app').after(foot);
  const fab=document.createElement('button');fab.className='askfab';fab.innerHTML='❓ Ask a question';fab.onclick=()=>askToggle();document.body.appendChild(fab);
  const p=document.createElement('div');p.className='askp';p.id='askp';p.style.display='none';
  p.innerHTML=`<div class="askh"><div>🤖 Ask about the slides<small id="askmode">Answers come only from the Chapter 6 slides</small></div><button class="iconbtn" onclick="askToggle(false)">✕</button></div>
  <div id="asklog"><div class="amsg bot">Hi! Ask me anything from Chapter 6 — a definition, a piece of code, or something you didn't understand. I'll answer from the slides and give you the exact wording to memorize. 📚</div>
  <div class="sugg"><button>What is the difference between slice and dice?</button><button>Why is the first rolling mean on 2006-01-04?</button><button>Explain the PIL image modes</button><button>Natural key vs surrogate key?</button></div></div>
  <div class="askf"><textarea id="askin" placeholder="Type your question…"></textarea><button class="btn pink sm" id="asksend" onclick="askSend()">Send</button></div>`;
  document.body.appendChild(p);
  p.querySelectorAll('.sugg button').forEach(b=>b.onclick=()=>{document.getElementById('askin').value=b.textContent;askSend();});
  cap('sample').then(x=>{const m=document.getElementById('askmode');if(m)m.textContent=x?'Claude mode · answers from the Chapter 6 slides':'Slide search mode · free · finds the exact slide text';});
  document.getElementById('askin').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();askSend();}});
})();
