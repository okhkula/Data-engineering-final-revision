
/* ================= "Spot the cube operation" questions (data before → after) ================= */
function opPair(beforeTitle,beforeHtml,afterTitle,afterHtml){
  return `<div class="grid2" style="margin-top:10px;align-items:center">
  <div class="vis" style="margin:0"><div class="center hl" style="margin-bottom:6px">BEFORE · ${beforeTitle}</div>${beforeHtml}</div>
  <div class="vis" style="margin:0;border-color:var(--cyan)"><div class="center hc" style="margin-bottom:6px">AFTER · ${afterTitle}</div>${afterHtml}</div></div>`;}
const OP_OPTS=d=>[
  `Roll-up on ${d}`,`Drill-down on ${d}`,`Slice on ${d}`,`Dice on location, time and item`,`Pivot (rotate the axes)`];
const OPWHY={
 rollup:'Values were <b>added up</b> into bigger groups → <b>Roll-up</b> (“consolidation” / “aggregation”).',
 drill:'One value was <b>split into smaller parts</b> → <b>Drill-down</b>, the opposite of roll-up.',
 slice:'<b>One</b> dimension was fixed to a single value → <b>Slice</b> → a new sub-cube.',
 dice:'Values were selected on <b>2 or more dimensions</b> → <b>Dice</b> → a smaller sub-cube.',
 pivot:'Same numbers, the axes were <b>rotated</b> → <b>Pivot</b> (a substitute presentation of data).'};

/* --- fixed questions using the slide's own data (Topic 3 test) --- */
const IT=['Mobile','Modem','Phone','Security'];
const SPOT_SLIDE=[
{type:'mcq',tag:'🔍 Spot the operation',q:`The cube has dimensions Location × Time × Item. Which operation turned BEFORE into AFTER, and on which dimension?${opPair('Q1 · Mobile, by city',tbl(['City','Mobile'],[['Chicago',440],['New York',1560],['Toronto',395],['Vancouver',605]]),'Q1 · Mobile, by country',tbl(['Country','Mobile'],[['USA',2000],['Canada',1000]]))}`,
 o:['Roll-up on location (cities → countries)','Drill-down on location (countries → cities)','Slice on time','Pivot'],a:0,why:OPWHY.rollup+' USA = 440 + 1560 = 2000, Canada = 395 + 605 = 1000. Slide 16: “roll-up on location (from cities to countries)”.'},
{type:'mcq',tag:'🔍 Spot the operation',q:`Which operation turned BEFORE into AFTER, and on which dimension?${opPair('Vancouver · Security',tbl(['Time','Value'],[['Q1',400],['Q2','…'],['Q3','…'],['Q4','…']]),'Vancouver · Security',tbl(['Time','Value'],[['Jan',150],['Feb',100],['Mar',150],['Apr … Dec','…']]))}`,
 o:['Roll-up on time (months → quarters)','Drill-down on time (quarters → months)','Slice on time = “Q1”','Dice on time and location'],a:1,why:OPWHY.drill+' Q1 = 400 became Jan 150 + Feb 100 + Mar 150. Slide 17: “Drilldown on time (from quarters to month)”.'},
{type:'mcq',tag:'🔍 Spot the operation',q:`BEFORE is the whole cube: 4 cities × 4 quarters (Q1–Q4) × 4 items. AFTER is the table below. Which operation was done, and on which dimension?${opPair('whole cube','<div class="center">Locations: Chicago, New York, Toronto, Vancouver<br>Time: Q1, Q2, Q3, Q4<br>Items: Mobile, Modem, Phone, Security<br><b>64 cells</b></div>','only Q1',tbl(['Q1',...IT],[['Chicago','','','',''],['New York','','','',''],['Toronto','','','',''],['Vancouver',605,825,14,400]]))}`,
 o:['Slice on time (time = “Q1”)','Dice on time and location','Roll-up on time','Drill-down on item'],a:0,why:OPWHY.slice+' Only time was fixed (to Q1); all cities and items stay. Slide 18: “slice for time = “Q1””.'},
{type:'mcq',tag:'🔍 Spot the operation',q:`BEFORE is the whole cube: 4 cities × 4 quarters × 4 items (64 cells). AFTER keeps only the cells below. Which operation was done?${opPair('whole cube','<div class="center">Chicago, New York, Toronto, Vancouver<br>Q1, Q2, Q3, Q4<br>Mobile, Modem, Phone, Security</div>','8 cells',tbl(['','Mobile','Modem'],[['Toronto · Q1','',''],['Vancouver · Q1','',''],['Toronto · Q2','',''],['Vancouver · Q2','','']]))}`,
 o:['Slice on location','Dice on location, time and item','Roll-up on location','Pivot'],a:1,why:OPWHY.dice+' Location = Toronto or Vancouver, time = Q1 or Q2, item = Mobile or Modem → a 2 × 2 × 2 sub-cube. Slide 19.'},
{type:'mcq',tag:'🔍 Spot the operation',q:`Which operation turned BEFORE into AFTER?${opPair('rows = cities, columns = items',tbl(['',...IT],[['Vancouver',605,825,14,400]]),'rows = items, columns = cities',tbl(['Item','Vancouver'],[['Mobile',605],['Modem',825],['Phone',14],['Security',400]]))}`,
 o:['Pivot (rotate the axes)','Drill-down on item','Slice on location = “Vancouver”','Roll-up on item'],a:0,why:OPWHY.pivot+' Slide 20: locations and items swapped places.'}
];
// put them in the Topic 3 test, after its memory MCQs
SPOT_SLIDE.forEach(q=>{const c=q.o[q.a];const x=opts(c,q.o.filter(o=>o!==c));q.o=x.o;q.a=x.a;});
(function(){const t=TOPICS[2].test;const at=t.findIndex(q=>q.type!=='mcq');t.splice(at<0?t.length:at,0,...SPOT_SLIDE);})();
// remove the "what do the green bubbles say" memorize card
TOPICS[2].mem=TOPICS[2].mem.filter(m=>!/^Roll-up on \{location\}/.test(m.x));

/* --- Arena: same idea with NEW data every round --- */
ARENA_GENS.push(()=>{
  const kind=PICK(['rollup','drill','slice','dice','pivot']);
  const COUNTRY=SHUF([['France',['Paris','Lyon']],['Italy',['Rome','Milan']],['UAE',['Dubai','Sharjah']],['Japan',['Osaka','Kyoto']],['Spain',['Madrid','Seville']]]).slice(0,2);
  const cities=COUNTRY.flatMap(c=>c[1]);const items=SHUF(['TV','Laptop','Camera','Fridge','Tablet','Phone']).slice(0,3);
  const yr=RI(2018,2025);let q,ans,why;
  if(kind==='rollup'){const v=cities.map(()=>RI(5,60)*10);const item=PICK(items);
    q=opPair(`${yr} · ${item}, by city`,tbl(['City',item],cities.map((c,i)=>[c,v[i]])),`${yr} · ${item}, by country`,tbl(['Country',item],COUNTRY.map((c,i)=>[c[0],v[2*i]+v[2*i+1]])));
    ans='Roll-up on location';why=OPWHY.rollup+` e.g. ${COUNTRY[0][0]} = ${v[0]} + ${v[1]} = ${v[0]+v[1]}.`;}
  else if(kind==='drill'){const Q=PICK([['Q1',['Jan','Feb','Mar']],['Q2',['Apr','May','Jun']],['Q3',['Jul','Aug','Sep']],['Q4',['Oct','Nov','Dec']]]);const m=[RI(2,30)*10,RI(2,30)*10,RI(2,30)*10];const c=PICK(cities),it=PICK(items);
    q=opPair(`${c} · ${it}`,tbl(['Time','Value'],[[Q[0],SUM(m)]]),`${c} · ${it}`,tbl(['Time','Value'],Q[1].map((x,i)=>[x,m[i]])));
    ans='Drill-down on time';why=OPWHY.drill+` ${Q[0]} = ${SUM(m)} was split into ${m.join(' + ')}.`;}
  else if(kind==='slice'){const it=PICK(items);
    q=opPair('whole cube',`<div class="center">Cities: ${cities.join(', ')}<br>Years: ${yr-1}, ${yr}, ${yr+1}<br>Items: ${items.join(', ')}</div>`,`only item = “${it}”`,tbl([it,String(yr-1),String(yr),String(yr+1)],cities.map(c=>[c,RI(1,90),RI(1,90),RI(1,90)])));
    ans='Slice on item';why=OPWHY.slice+` Only item was fixed (to ${it}); every city and year stays.`;}
  else if(kind==='dice'){const c2=cities.slice(0,2),i2=items.slice(0,2);
    q=opPair('whole cube',`<div class="center">Cities: ${cities.join(', ')}<br>Years: ${yr-1}, ${yr}, ${yr+1}<br>Items: ${items.join(', ')}</div>`,`${c2.length*2*i2.length} cells`,tbl(['',...i2],c2.flatMap(c=>[yr,yr+1].map(y=>[`${c} · ${y}`,RI(1,90),RI(1,90)]))));
    ans='Dice on location, time and item';why=OPWHY.dice+` City = ${c2.join(' or ')}, year = ${yr} or ${yr+1}, item = ${i2.join(' or ')}.`;}
  else{const c=PICK(cities),v=items.map(()=>RI(1,900));
    q=opPair('rows = cities, columns = items',tbl(['',...items],[[c,...v]]),'rows = items, columns = cities',tbl(['Item',c],items.map((x,i)=>[x,v[i]])));
    ans='Pivot (rotate the axes)';why=OPWHY.pivot;}
  const dim=kind==='drill'?'time':kind==='slice'?'item':'location';
  const all=[`Roll-up on ${dim}`,`Drill-down on ${dim}`,`Slice on ${dim}`,'Dice on location, time and item','Pivot (rotate the axes)'];
  const x=opts(ans,SHUF(all.filter(o=>o!==ans)).slice(0,3));
  return {type:'mcq',tag:'🔍 Spot the operation',topic:3,q:`New data. Which cube operation turned BEFORE into AFTER?${q}`,o:x.o,a:x.a,why};
});
