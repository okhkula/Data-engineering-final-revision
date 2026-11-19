
/* ================= 🧩 "Given the information, fill in the table" questions ================= */
function graph2D(xs,ys,pts,xLab,yLab){ // pts: [[xi,yi,label]]
  const W=420,H=300,ox=70,oy=250,dx=(W-120)/xs.length,dy=(oy-50)/ys.length;
  const X=i=>ox+dx*(i+0.6),Y=j=>oy-dy*(j+0.6);
  let g=`<defs><marker id="ga" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f3f4ff"/></marker></defs>
  <line x1="${ox}" y1="${oy}" x2="${ox}" y2="20" stroke="#f3f4ff" stroke-width="2.5" marker-end="url(#ga)"/><line x1="${ox}" y1="${oy}" x2="${W-10}" y2="${oy}" stroke="#f3f4ff" stroke-width="2.5" marker-end="url(#ga)"/>
  <text x="${ox+8}" y="22" fill="#ffd23f" font-size="14" font-weight="800">${yLab} (Y)</text><text x="${W-12}" y="${oy-10}" fill="#3ee6ff" font-size="14" font-weight="800" text-anchor="end">${xLab} (X)</text>`;
  xs.forEach((x,i)=>g+=`<circle cx="${X(i)}" cy="${oy}" r="6" fill="#3ee6ff"/><text x="${X(i)}" y="${oy+22}" fill="#cfd3ff" font-size="13" text-anchor="middle">${x}</text>`);
  ys.forEach((y,j)=>g+=`<circle cx="${ox}" cy="${Y(j)}" r="6" fill="#ffd23f"/><text x="${ox-10}" y="${Y(j)+4}" fill="#cfd3ff" font-size="13" text-anchor="end">${y}</text>`);
  g+=`<rect x="${ox-14}" y="${Y(ys.length-1)-14}" width="28" height="${Y(0)-Y(ys.length-1)+28}" rx="12" fill="none" stroke="#ffd23f" stroke-dasharray="4 4"/>`;
  g+=`<rect x="${X(0)-16}" y="${oy-14}" width="${X(xs.length-1)-X(0)+32}" height="28" rx="12" fill="none" stroke="#3ee6ff" stroke-dasharray="4 4"/>`;
  const px=pts.map(p=>X(p[0])),py=pts.map(p=>Y(p[1]));const cx=(Math.min(...px)+Math.max(...px))/2,cy=(Math.min(...py)+Math.max(...py))/2;
  g+=`<ellipse cx="${cx}" cy="${cy}" rx="${(Math.max(...px)-Math.min(...px))/2+38}" ry="${(Math.max(...py)-Math.min(...py))/2+32}" fill="none" stroke="#ff5fa2" stroke-dasharray="5 5" stroke-width="2"/>
  <text x="${cx+(Math.max(...px)-Math.min(...px))/2+30}" y="${cy-(Math.max(...py)-Math.min(...py))/2-24}" fill="#ff5fa2" font-size="15" font-weight="800">Z</text>`;
  pts.forEach((p,k)=>g+=`<circle cx="${px[k]}" cy="${py[k]}" r="8" fill="#ffffff"/><text x="${px[k]+12}" y="${py[k]+5}" fill="#ff9fcb" font-size="13" font-weight="800">${p[2]}</text>`);
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:440px;display:block;margin:auto;font-family:Nunito,sans-serif">${g}</svg>`;}

/* --- the slide-11 question --- */
const SLIDE11_TABLE=(()=>{
  const result=tbl(['customer_numb','first_name','last_name','order_numb','order_date','order_total'],[['002','John','Doe','1001','10/10/09','250.65'],['002','John','Doe','1002','2/21/10','125.89'],['003','Jane','Smith','1003','11/15/09','1597.99'],['004','John','Smith','1004','11/22/09','180.92'],['004','John','Smith','1005','12/15/09','565.00'],['006','John','Jones','1006','11/22/09','25.00'],['006','John','Jones','1007','10/8/09','85.00'],['006','John','Jones','1008','12/29/09','109.12']]);
  const t2=`<div class="row" style="justify-content:center;gap:16px">${tbl(['X (Colors)'],[['x1 (red)'],['x2 (green)'],['x3 (blue)']])}${tbl(['Y (Prices)'],[['y1 (low)'],['y2 (mid)'],['y3 (high)']])}</div>`;
  const graph=graph2D(['red','green','blue'],['low','mid','high'],[[0,0,'z1'],[0,1,'z2'],[1,2,'z3'],[2,2,'z4']],'Colors','Prices');
  const X=a=>[a.c,'x'+a.i,`x${a.i} (${a.c})`,`x${a.i} ${a.c}`,`${a.c} (x${a.i})`].concat(a.c==='red'?['read','x1 (read)']:[]);
  const Yv=a=>[a.c,'y'+a.i,`y${a.i} (${a.c})`,`y${a.i} ${a.c}`,`${a.c} (y${a.i})`];
  return {type:'table',tag:'🧩 Fill in the table',
    q:`<b>Given the following information, fill in Table 3.</b> (2-dimensional database example, slide 11)
    <div class="kicker" style="margin-top:10px">Table 1 · Result Table</div><div class="vis" style="margin:4px 0 10px">${result}</div>
    <div class="kicker">Table 2 · the two dimensions</div><div class="vis" style="margin:4px 0 10px">${t2}</div>
    <div class="kicker">Graph</div><div class="vis" style="margin:4px 0 10px">${graph}<p class="center slides">Each product z1–z4 is one point (one colour + one price).</p></div>
    <div class="kicker">Table 3 · fill in X and Y for each product</div>`,
    grid:{head:['Z (Products)','X','Y'],rows:[
      ['z1',X({c:'red',i:1}),Yv({c:'low',i:1})],['z2',X({c:'red',i:1}),Yv({c:'mid',i:2})],
      ['z3',X({c:'green',i:2}),Yv({c:'high',i:3})],['z4',X({c:'blue',i:3}),Yv({c:'high',i:3})]]},
    why:'Read each point off the graph: go down to the Colors axis for X and across to the Prices axis for Y. z1 = red, low · z2 = red, mid · z3 = green, high · z4 = blue, high. (The slide’s Table 2 has a typo, “x1 (read)” = red.)'};})();

// memorize card for slide 11 becomes this fill-in question; also add it to the Topic 1 test
(function(){const m=TOPICS[0].mem.find(x=>/^X = \{Colors\}/.test(x.x));if(m){m.ask=SLIDE11_TABLE;m.q='Given the following information, fill in the table (slide 11).';}
  TOPICS[0].test.push(SLIDE11_TABLE);})();

/* --- Arena: same exercise with new dimensions and points every round --- */
ARENA_GENS.push(()=>{
  const sets=[[['Colors',['red','green','blue','black']],['Prices',['low','mid','high']]],[['Sizes',['small','medium','large']],['Ratings',['poor','good','excellent']]],[['Cities',['Dubai','Paris','Tokyo']],['Seasons',['winter','spring','summer','autumn']]],[['Brands',['Alpha','Beta','Gamma']],['Years',['2022','2023','2024']]]];
  const [[xl,xv0],[yl,yv0]]=PICK(sets);const xv=xv0.slice(0,RI(3,xv0.length)),yv=yv0.slice(0,3);
  const n=RI(3,5),used=new Set(),pts=[];while(pts.length<n){const a=RI(0,xv.length-1),b=RI(0,yv.length-1);if(used.has(a+','+b))continue;used.add(a+','+b);pts.push([a,b]);}
  pts.sort((p,q)=>p[0]-q[0]||p[1]-q[1]);const lab=pts.map((p,k)=>[...p,'z'+(k+1)]);
  const t2=`<div class="row" style="justify-content:center;gap:16px">${tbl([`X (${xl})`],xv.map((v,i)=>[`x${i+1} (${v})`]))}${tbl([`Y (${yl})`],yv.map((v,i)=>[`y${i+1} (${v})`]))}</div>`;
  const A=(p,v,i)=>[v,p+(i+1),`${p}${i+1} (${v})`,`${p}${i+1} ${v}`];
  return {type:'table',tag:'🧩 Fill in the table · new data',topic:1,
    q:`<b>Given the following information, fill in the table.</b> Products z1–z${n} are points in a 2-dimensional space.<div class="vis" style="margin:8px 0">${t2}</div><div class="vis" style="margin:8px 0">${graph2D(xv,yv,lab,xl,yl)}</div>`,
    grid:{head:['Z (Products)','X','Y'],rows:lab.map(p=>[p[2],A('x',xv[p[0]],p[0]),A('y',yv[p[1]],p[1])])},
    why:`Read each point down to the ${xl} axis (X) and across to the ${yl} axis (Y): `+lab.map(p=>`${p[2]} = ${xv[p[0]]}, ${yv[p[1]]}`).join(' · ')+'.'};
});
