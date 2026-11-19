
/* ================= 🧲 Drag-and-drop questions ================= */
function starSvgPlain(){ // slide-5 dimensional model WITHOUT the PK / FK markers
  const R=22,HD=26,W=170;
  const box=(x,y,title,rows,col,fact)=>{let g=`<rect x="${x}" y="${y}" width="${W}" height="${HD+rows.length*R+6}" rx="6" fill="${fact?'#2a2410':'#1a1e46'}" stroke="${col}" stroke-width="2.5"/><rect x="${x}" y="${y}" width="${W}" height="${HD}" rx="6" fill="${col}"/><text x="${x+W/2}" y="${y+18}" text-anchor="middle" font-weight="800" font-size="14" fill="#0f1126">${title}</text>`;
    g+=`<line x1="${x+30}" x2="${x+30}" y1="${y+HD}" y2="${y+HD+rows.length*R+6}" stroke="${col}" stroke-opacity=".5"/>`;
    rows.forEach((r,i)=>{const yy=y+HD+i*R+16;g+=`<rect x="${x+5}" y="${yy-12}" width="20" height="16" rx="3" fill="#000"/><text x="${x+40}" y="${yy}" font-size="13" fill="#f3f4ff" ${i===0?'text-decoration="underline" font-weight="800"':''}>${r}</text>`;if(i===0)g+=`<line x1="${x}" x2="${x+W}" y1="${y+HD+R+2}" y2="${y+HD+R+2}" stroke="${col}" stroke-opacity=".7"/>`;});return g;};
  const rowY=(y,i)=>y+HD+i*R+11;
  const C={x:20,y:20},D={x:20,y:250},O={x:290,y:80},S={x:570,y:30},P={x:570,y:240},col='#7aa2e8';
  const link=d=>`<path d="${d}" stroke="#cfd3ff" stroke-width="1.6" fill="none"/>`;
  const many=(x,y,dir)=>`<path d="M${x} ${y} l ${dir*10} -6 M${x} ${y} l ${dir*10} 6 M${x} ${y} l ${dir*10} 0" stroke="#cfd3ff" stroke-width="1.4" fill="none"/><circle cx="${x+dir*14}" cy="${y}" r="3.5" fill="#0f1126" stroke="#cfd3ff"/>`;
  const one=(x,y,dir)=>`<path d="M${x+dir*6} ${y-6} v12 M${x+dir*10} ${y-6} v12" stroke="#cfd3ff" stroke-width="1.4"/>`;
  let g='';
  g+=link(`M${O.x} ${rowY(O.y,1)} H245 V${rowY(C.y,2)} H${C.x+W}`)+many(O.x,rowY(O.y,1),-1)+one(C.x+W,rowY(C.y,2),1);
  g+=link(`M${O.x} ${rowY(O.y,4)} H245 V${rowY(D.y,4)} H${D.x+W}`)+many(O.x,rowY(O.y,4),-1)+one(D.x+W,rowY(D.y,4),1);
  g+=link(`M${O.x+W} ${rowY(O.y,2)} H520 V${rowY(S.y,1)} H${S.x}`)+many(O.x+W,rowY(O.y,2),1)+one(S.x,rowY(S.y,1),-1);
  g+=link(`M${O.x+W} ${rowY(O.y,4)} H530 V${rowY(P.y,3)} H${P.x}`)+many(O.x+W,rowY(O.y,4),1)+one(P.x,rowY(P.y,3),-1);
  g+=box(C.x,C.y,'Customers',['id','first_name','last_name','dob','email'],col)+box(D.x,D.y,'Dates',['id','month','year','quarter'],col)+box(S.x,S.y,'Stores',['id','city','country'],col)+box(P.x,P.y,'Products',['id','name','description','price'],col)+box(O.x,O.y,'Orders',['id','customer_id','product_id','store_id','date_id','quantity','amount'],'#e8a93a',true);
  return `<svg viewBox="0 0 760 400" style="width:100%;max-width:760px;display:block;margin:auto;font-family:Nunito,sans-serif">${g}</svg>`;}

const SLIDE5_DRAG={type:'drag',tag:'🧲 Drag & drop',
  q:`<b>Identify the fact table, primary key, foreign keys, dimension tables, measures and attributes</b> in this Dimensional Model (slide 5). Drag each word into its blank (or tap a word, then tap a blank).<div class="vis" style="margin-top:10px">${starSvgPlain()}<p class="center slides">The black boxes hide the key markers. Lines: ⟨○ = many (Orders side), || = one (dimension side).</p></div>`,
  groups:[
    {label:'Fact table',ans:['Orders']},
    {label:'Primary key (in every table)',ans:['id']},
    {label:'Foreign keys (in the fact table)',ans:['customer_id','product_id','store_id','date_id']},
    {label:'Dimension tables',ans:['Customers','Stores','Products','Dates']},
    {label:'Measures',ans:['quantity','amount']},
    {label:'Attributes of Customers',ans:['first_name','last_name','dob','email']},
    {label:'Attributes of Stores',ans:['city','country']},
    {label:'Attributes of Products',ans:['name','description','price']},
    {label:'Attributes of Dates',ans:['month','year','quarter']}],
  extra:['Sales','total_price','customer_name'],
  why:'Fact table = <b>Orders</b> (one row per order, in the middle). Every table’s <b>primary key</b> is <b>id</b>. Orders’ <b>foreign keys</b> customer_id, product_id, store_id, date_id point to the PK id of the 4 <b>dimension tables</b> Customers, Stores, Products, Dates. The <b>measures</b> are the numbers you aggregate: quantity, amount. The other columns of the dimension tables are their descriptive <b>attributes</b> (note: <b>price</b> is an attribute of Products, not a measure of the fact table).'};

function dragQ(q,host,qa,finish){
  const slots=[];q.groups.forEach((g,gi)=>g.ans.forEach((_,si)=>slots.push({gi,si})));
  const words=SHUF([...q.groups.flatMap(g=>g.ans),...(q.extra||[])]);
  qa.innerHTML=`<div class="dg-pool" id="dgp">${words.map((w,i)=>`<span class="dg-chip" draggable="true" data-w="${esc(w)}" data-i="${i}">${esc(w)}</span>`).join('')}</div>
  <div class="dg-groups">${q.groups.map((g,gi)=>`<div class="dg-g"><div class="dg-l">${g.label} =</div><div class="dg-ss">${g.ans.map((_,si)=>`<span class="dg-slot" data-g="${gi}" data-s="${si}"></span>`).join('')}</div></div>`).join('')}</div>
  <div class="row" style="margin-top:10px"><button class="btn sm" id="dgc">Check ✔</button><button class="btn ghost sm" id="dgr">↺ Reset</button><button class="btn ghost sm" id="dgk">I don't know — show me</button></div>`;
  const pool=qa.querySelector('#dgp');let sel=null;
  const chips=()=>[...qa.querySelectorAll('.dg-chip')];
  const pick=c=>{chips().forEach(x=>x.classList.remove('sel'));if(sel===c){sel=null;return;}sel=c;c.classList.add('sel');};
  const place=(chip,slot)=>{if(slot.classList.contains('done'))return;const old=slot.querySelector('.dg-chip');if(old)pool.appendChild(old);slot.appendChild(chip);chip.classList.remove('sel');sel=null;slot.classList.add('filled');};
  const wire=()=>{chips().forEach(c=>{c.onclick=e=>{e.stopPropagation();if(c.parentElement.classList.contains('dg-slot')){if(c.parentElement.classList.contains('done'))return;c.parentElement.classList.remove('filled');pool.appendChild(c);return;}pick(c);};
      c.ondragstart=e=>{e.dataTransfer.setData('text/plain',c.dataset.i);c.classList.add('drag');};c.ondragend=()=>c.classList.remove('drag');});};
  qa.querySelectorAll('.dg-slot').forEach(s=>{s.onclick=()=>{if(sel)place(sel,s);};s.ondragover=e=>{e.preventDefault();s.classList.add('over');};s.ondragleave=()=>s.classList.remove('over');
    s.ondrop=e=>{e.preventDefault();s.classList.remove('over');const c=qa.querySelector(`.dg-chip[data-i="${e.dataTransfer.getData('text/plain')}"]`);if(c){const from=c.parentElement;place(c,s);if(from.classList.contains('dg-slot'))from.classList.remove('filled');}};});
  pool.ondragover=e=>e.preventDefault();pool.ondrop=e=>{e.preventDefault();const c=qa.querySelector(`.dg-chip[data-i="${e.dataTransfer.getData('text/plain')}"]`);if(c){const from=c.parentElement;pool.appendChild(c);if(from.classList.contains('dg-slot'))from.classList.remove('filled');}};
  wire();
  qa.querySelector('#dgr').onclick=()=>{chips().forEach(c=>pool.appendChild(c));qa.querySelectorAll('.dg-slot').forEach(s=>s.classList.remove('filled'));};
  const check=skip=>{let right=0,total=0;
    q.groups.forEach((g,gi)=>{const ss=[...qa.querySelectorAll(`.dg-slot[data-g="${gi}"]`)];const want=g.ans.slice();const used=new Set();
      ss.forEach(s=>{total++;const c=s.querySelector('.dg-chip');const v=c?c.dataset.w:'';const good=!skip&&want.includes(v)&&!used.has(v);if(good){used.add(v);right++;}s.classList.add('done',good?'ok':'bad');});
      // show the missing answers in the wrong slots
      const missing=want.filter(w=>!used.has(w));ss.filter(s=>s.classList.contains('bad')).forEach((s,k)=>{s.innerHTML=`<span class="dg-ans">${esc(missing[k]||'')}</span>`;});});
    chips().forEach(c=>c.setAttribute('draggable','false'));qa.querySelectorAll('button').forEach(b=>b.disabled=true);
    const ok=right===total;if(ok)addXP(30);
    finish(ok,`${ok?'✅ Everything in the right place!':`❌ ${right}/${total} right — red blanks now show the correct word.`}<div class="model">${q.why||''}</div>`);};
  qa.querySelector('#dgc').onclick=()=>{if(qa.querySelectorAll('.dg-slot:not(.filled)').length){toast('Fill every blank first');return;}check(false);};
  qa.querySelector('#dgk').onclick=()=>check(true);
}
(function(){const m=TOPICS[0].mem.find(x=>/^Fact table: \{Orders\}/.test(x.x));if(m){m.ask=SLIDE5_DRAG;m.q='Identify the fact table, primary key, foreign keys, dimension tables, measures and attributes (slide 5).';}
  TOPICS[0].test.push(SLIDE5_DRAG);})();
