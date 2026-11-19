/* ================= CONTENT (from Chapter 6 slides) ================= */
const TOPICS=[];

/* ---------------- TOPIC 1 ---------------- */
TOPICS.push({
id:'dm', emoji:'🧱', color:'#3ee6ff', group:'Tabular', title:'Dimensions, Measures & Fact Tables', slides:'Slides 3–5, 8–12',
learn:[
{t:'What is data modeling for analysis?', s:'3', html:`
<div class="simple">We take the raw <span class="hc">source tables</span> and build <span class="hl">new relationships</span> between them, so the data can <span class="hp">answer business questions</span> for the person using it (the <b>consumer</b>).</div>
<div class="vis">${flow([['🗃️ Source tables','raw data'],'>',['🔗 New relationships','data model'],'>',['❓ Business questions','answered'],'>',['🙋 Consumer','uses it']])}</div>
<div class="tip"><span class="e">🎯</span><div>Exam key phrase: “building new relationships from the source tables with the intention of answering business questions for the consumer”.</div></div>`},
{t:'Dimensions = descriptive “who / where / when / what”', s:'3', html:`
<div class="simple">A <span class="hc">dimension</span> holds <b>descriptive attributes</b> used to identify a <span class="hl">person, place, time, or thing</span>.</div>
<div class="vis center"><div class="datebig"><span class="dp m">12</span>/03/<span class="dp y">1975</span></div>
<div style="margin-top:12px"><span class="chip p">Date = the whole thing</span><span class="chip c">Month No. = 12</span><span class="chip c">Month Name = [December]</span><span class="chip g">Year = 1975</span></div>
<p class="slides">One date can be described by many attributes → that is why the DATE dimension is so useful.</p></div>
<div class="tip"><span class="e">🧠</span><div>Think <b>P-P-T-T</b>: <b>P</b>erson, <b>P</b>lace, <b>T</b>ime, <b>T</b>hing.</div></div>`},
{t:'Measures = the numbers you can do maths on', s:'4, 8', html:`
<div class="simple">A <span class="hp">measure</span> is any field whose values can be <b>aggregated</b> with statistics: <span class="hl">sum, min, max, or average</span>.<br>Common measures: <span class="chip y">sales amount</span><span class="chip y">sales quantity</span><span class="chip y">stock closing price</span></div>
<div class="vis">${bars([['2013',100,'$100'],['2014',150,'$150'],['2015',75,'$75'],['2016',50,'$50']],150)}
<div class="center"><span class="chip c">Dimension = Year</span><span class="chip p">Measure = Sales (in Millions)</span></div></div>`},
{t:'Fact table – the “events” table', s:'4, 8', html:`
<div class="simple"><ul>
<li>Measure fields are usually stored in tables we can abstract to a <span class="hl">fact table</span>.</li>
<li>A fact table = an <b>event, transaction, or entity</b> defined by a <b>single row</b> in a database table.</li>
<li>If <b>multiple fields</b> are needed to uniquely identify a record → create a <span class="hp">surrogate key</span> field.</li>
<li>Joined to the fact table are <b>one or more dimensional tables</b>, organized to answer business questions in a <b>repeatable manner</b>.</li></ul></div>`},
{t:'The Dimensional Model (star picture)', s:'5', html:`
<div class="simple">The fact table <span class="hl">Orders</span> sits in the middle. Each <b>FK (foreign key)</b> in Orders <b>points to</b> the <b>PK id</b> of one of the <b>4 dimension tables</b>.</div>
<div class="vis">${(()=>{const R=22,HD=26;
 const box=(x,y,w,title,rows,col,fact)=>{let g=`<rect x="${x}" y="${y}" width="${w}" height="${HD+rows.length*R+6}" rx="8" fill="${fact?'#2a2410':'#1a1e46'}" stroke="${col}" stroke-width="2.5"/><rect x="${x}" y="${y}" width="${w}" height="${HD}" rx="8" fill="${col}"/><text x="${x+w/2}" y="${y+18}" text-anchor="middle" font-weight="800" font-size="14" fill="#0f1126">${title}</text>`;
  rows.forEach((r,i)=>{const yy=y+HD+i*R+16;const key=r[0];g+=`<text x="${x+10}" y="${yy}" font-size="12" font-weight="800" fill="${key==='PK'?'#ffd23f':key==='FK'?'#3ee6ff':'#ff5fa2'}">${key}</text><text x="${x+40}" y="${yy}" font-size="13" fill="#f3f4ff" ${key==='PK'?'text-decoration="underline"':''}>${r[1]}</text>`;if(i===0)g+=`<line x1="${x}" x2="${x+w}" y1="${y+HD+R+2}" y2="${y+HD+R+2}" stroke="${col}" stroke-opacity=".6"/>`;});return g;};
 const rowY=(y,i)=>y+HD+i*R+11;
 const C={x:20,y:20},D={x:20,y:250},O={x:290,y:80},S={x:570,y:30},P={x:570,y:240},W=170;
 const link=(d,col,lab,lx,ly)=>`<path d="${d}" stroke="${col}" stroke-width="3" fill="none" marker-end="url(#ar_${col.slice(1)})" class="flowdash"/>`;
 const cols=['#3ee6ff','#a6ff4d','#ff9f43','#9b7bff'];
 let defs='<defs>'+cols.map(c=>`<marker id="ar_${c.slice(1)}" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" refX="12" refY="7" orient="auto"><path d="M0 0L14 7L0 14z" fill="${c}"/></marker>`).join('')+'</defs>';
 let g=defs;
 g+=link(`M${O.x} ${rowY(O.y,1)} H245 V${rowY(C.y,0)} H${C.x+W+4}`,cols[0],'customer_id → id',245,rowY(C.y,0)-8);
 g+=link(`M${O.x} ${rowY(O.y,4)} H245 V${rowY(D.y,0)} H${D.x+W+4}`,cols[1],'date_id → id',245,rowY(D.y,0)+20);
 g+=link(`M${O.x+W} ${rowY(O.y,3)} H505 V${rowY(S.y,0)} H${S.x-4}`,cols[2],'store_id → id',520,rowY(S.y,0)-8);
 g+=link(`M${O.x+W} ${rowY(O.y,2)} H525 V${rowY(P.y,0)} H${P.x-4}`,cols[3],'product_id → id',530,rowY(P.y,0)+20);
 g+=box(C.x,C.y,W,'Customers',[['PK','id'],['','first_name'],['','last_name'],['','dob'],['','email']],cols[0]);
 g+=box(D.x,D.y,W,'Dates',[['PK','id'],['','month'],['','year'],['','quarter']],cols[1]);
 g+=box(S.x,S.y,W,'Stores',[['PK','id'],['','city'],['','country']],cols[2]);
 g+=box(P.x,P.y,W,'Products',[['PK','id'],['','name'],['','description'],['','price']],cols[3]);
 g+=box(O.x,O.y,W,'Orders (FACT)',[['PK','id'],['FK','customer_id'],['FK','product_id'],['FK','store_id'],['FK','date_id'],['M','quantity'],['M','amount']],'#ffd23f',true);
 return `<svg viewBox="0 0 760 400" style="width:100%;max-width:760px;display:block;margin:auto;font-family:Nunito,sans-serif">${g}</svg>`;})()}
<div class="center" style="margin-top:6px"><span class="chip y">PK = primary key</span><span class="chip c">FK = foreign key (points to a PK)</span><span class="chip p">M = measure</span></div></div>
<div class="grid2">
<div class="mini"><b>➡️ Direction</b><br>Arrows go <b>from the fact table → to the dimension tables</b>: <i>Orders.customer_id → Customers.id</i>, <i>Orders.product_id → Products.id</i>, <i>Orders.store_id → Stores.id</i>, <i>Orders.date_id → Dates.id</i>.</div>
<div class="mini" style="--d:.15s"><b>🔢 One-to-many</b><br>On the slide, the <b>Orders</b> end of each line has a crow’s foot (<b>many</b>) and the dimension end has <b>||</b> (<b>one</b>). One customer can have <b>many</b> orders, but each order belongs to <b>one</b> customer.</div></div>
<div class="tip"><span class="e">👀</span><div><b>quantity</b> and <b>amount</b> are the measures (numbers in the fact table). <b>Customers, Stores, Products, Dates</b> are the dimensions. Because Orders sits in the middle with dimensions around it, this layout is called a <b>star</b>.</div></div>`},
{t:'Spot the dimension vs the measures', s:'9, 10', html:`
<div class="simple">Slides 9 and 10 show the <b>same chart</b>. Slide 9 is the plain chart; slide 10 adds the labels <b>Dimension = Month</b> and <b>Measures</b>. It shows the weather for each month of the year.</div>
<div class="vis">${(()=>{const m=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
 const bar=[2.7,3.0,3.5,4.4,5.0,5.6,5.95,5.8,5.3,4.5,3.7,3.05], ln=[3.6,3.0,4.3,4.1,4.2,4.9,4.8,5.1,4.7,4.0,3.1,4.3];
 const X0=78,X1=568,Y0=250,H=220,bw=(X1-X0)/12,Y=v=>Y0-v/6*H,cx=i=>X0+bw*i+bw/2;
 let g='';[1.5,3,4.5,6].forEach((v,i)=>{g+=`<line x1="${X0}" x2="${X1}" y1="${Y(v)}" y2="${Y(v)}" stroke="#ffffff22" stroke-dasharray="2 4"/><text x="${X0-8}" y="${Y(v)+4}" fill="#cfd3ff" font-size="12" text-anchor="end">${v.toFixed(2)}</text><text x="${X1+8}" y="${Y(v)+4}" fill="#cfd3ff" font-size="12">${[23,45,68,90][i]}</text>`;});
 bar.forEach((v,i)=>{g+=`<rect x="${X0+bw*i+7}" y="${Y(v)}" width="${bw-14}" height="${Y0-Y(v)}" fill="#b8b8b8" style="transform-origin:${cx(i)}px ${Y0}px;animation:grow .8s ${i*0.05}s backwards"/><text x="${cx(i)}" y="${Y0+18}" fill="#f3f4ff" font-size="12" text-anchor="middle">${m[i]}</text>`;});
 let d=`M${cx(0)} ${Y(ln[0])}`;for(let i=0;i<ln.length-1;i++){const x0=cx(i),x1=cx(i+1);d+=` C ${x0+bw/2} ${Y(ln[i])}, ${x1-bw/2} ${Y(ln[i+1])}, ${x1} ${Y(ln[i+1])}`;}
 g+=`<g class="draw"><path d="${d}" fill="none" stroke="#ff9f43" stroke-width="3"/></g>`;
 return `<svg viewBox="0 0 640 340" style="width:100%;max-width:640px;display:block;margin:auto;font-family:Nunito,sans-serif">
 <line x1="${X0}" y1="${Y0}" x2="${X1}" y2="${Y0}" stroke="#cfd3ff"/>${g}
 <text transform="rotate(-90 22 140)" x="22" y="140" fill="#cfd3ff" font-size="12" text-anchor="middle">Avg. Rain Fall (in)</text>
 <text transform="rotate(90 618 140)" x="618" y="140" fill="#cfd3ff" font-size="12" text-anchor="middle">Avg. Temperature (°F)</text>
 <line x1="210" x2="232" y1="296" y2="296" stroke="#ff9f43" stroke-width="3"/><text x="238" y="300" fill="#f3f4ff" font-size="13">Avg. Rain (inChes)</text>
 <rect x="380" y="288" width="14" height="14" fill="#b8b8b8"/><text x="400" y="300" fill="#f3f4ff" font-size="13">Avg. Temp (°F)</text>
 <rect x="10" y="282" width="150" height="26" rx="4" fill="#5b9bd5"/><text x="85" y="300" fill="#0f1126" font-size="14" font-weight="800" text-anchor="middle">Dimension = Month</text>
 <rect x="250" y="312" width="140" height="26" rx="4" fill="#5b9bd5"/><text x="320" y="330" fill="#0f1126" font-size="14" font-weight="800" text-anchor="middle">Measures</text></svg>`;})()}</div>
<div class="simple"><b>What each part of the chart is:</b></div>
<div class="grid2">
<div class="mini"><b>📅 Bottom axis: Jan → Dec</b><br>The <b>months</b> just <i>describe when</i> each value belongs. You can’t add or average “Jan”, so Month is the <span class="hc">DIMENSION</span>.</div>
<div class="mini" style="--d:.1s"><b style="color:#cfd3cf">▮ Grey bars = Avg. Temp (°F)</b><br>A number for each month. Right axis (23 → 90 °F). Numbers you can average → <span class="hp">MEASURE</span>.</div>
<div class="mini" style="--d:.2s"><b style="color:var(--orange)">〰 Orange line = Avg. Rain (inches)</b><br>Another number for each month. Left axis (1.50 → 6.00 in). Also a <span class="hp">MEASURE</span>.</div>
<div class="mini" style="--d:.3s"><b>🔗 Putting it together</b><br><b>1 dimension</b> (Month) is used to look at <b>2 measures</b> (rain &amp; temperature) at the same time.</div></div>
<div class="tip"><span class="e">⚠️</span><div>Go by the <b>legend</b> under the chart: <b>line = Avg. Rain</b>, <b>bars = Avg. Temp</b>. The axis titles on the slide don’t match the legend neatly, so don’t let them confuse you. The exam point is: <b>Dimension = Month</b>; <b>Measures = Avg. Rain (inches) and Avg. Temp (°F)</b>.</div></div>
<div class="vis center"><b>Quick check: tap each one</b><div class="fnbtns" style="justify-content:center" id="dmq"></div><div id="dmf" style="min-height:24px;font-weight:800"></div></div>`,
 init(el){const it=[['Month (Jan…Dec)','Dimension: it describes WHEN'],['Avg. Rain (inches)','Measure: a number you can average'],['Avg. Temp (°F)','Measure: a number you can average']];
  const b=el.querySelector('#dmq'),f=el.querySelector('#dmf');b.innerHTML=it.map(x=>`<button>${x[0]}</button>`).join('');
  b.querySelectorAll('button').forEach((x,i)=>x.onclick=()=>{f.innerHTML=`${it[i][0]} → <span class="${i?'hp':'hc'}">${it[i][1]}</span>`;snd(true);});}},
{t:'2-dimensional database example', s:'11', html:`
<div class="simple"><b>Part 1 – the Result Table.</b> A normal table is 2-D: <b>rows × columns</b>.</div>
<div class="vis"><div class="slides" style="margin-bottom:6px">Result Table</div>${tbl(['customer_numb','first_name','last_name','order_numb','order_date','order_total'],[['002','John','Doe','1001','10/10/09','250.65'],['002','John','Doe','1002','2/21/10','125.89'],['003','Jane','Smith','1003','11/15/09','1597.99'],['004','John','Smith','1004','11/22/09','180.92'],['004','John','Smith','1005','12/15/09','565.00'],['006','John','Jones','1006','11/22/09','25.00'],['006','John','Jones','1007','10/8/09','85.00'],['006','John','Jones','1008','12/29/09','109.12']])}</div>
<div class="simple"><b>Part 2 – the graph.</b> Here the two dimensions are the <b>axes</b>:
<ul><li><span class="hc">X axis = Colors</span> → its values are <b>red, green, blue</b> (x1, x2, x3)</li>
<li><span class="hl">Y axis = Prices</span> → its values are <b>low, mid, high</b> (y1, y2, y3)</li>
<li><span class="hp">Z = Products</span> → each product is <b>one point</b> = one colour + one price level</li></ul></div>
<div class="vis"><svg viewBox="0 0 520 330" style="width:100%;max-width:520px;display:block;margin:auto;font-family:Nunito,sans-serif">
<defs><marker id="ah" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f3f4ff"/></marker></defs>
<line x1="90" y1="280" x2="90" y2="30" stroke="#f3f4ff" stroke-width="3" marker-end="url(#ah)"/>
<line x1="90" y1="280" x2="470" y2="280" stroke="#f3f4ff" stroke-width="3" marker-end="url(#ah)"/>
<text x="100" y="28" fill="#ffd23f" font-size="16" font-weight="800">Prices (Y)</text>
<text x="420" y="305" fill="#3ee6ff" font-size="16" font-weight="800">Colors (X)</text>
<rect x="76" y="80" width="28" height="170" rx="10" fill="none" stroke="#ffd23f" stroke-dasharray="4 4"/>
<g fill="#ffd23f"><circle cx="90" cy="230" r="7"/><circle cx="90" cy="165" r="7"/><circle cx="90" cy="100" r="7"/></g>
<g fill="#ffd23f" font-size="15" font-weight="800" text-anchor="end"><text x="68" y="235">low (y1)</text><text x="68" y="170">mid (y2)</text><text x="68" y="105">high (y3)</text></g>
<rect x="150" y="266" width="250" height="28" rx="10" fill="none" stroke="#3ee6ff" stroke-dasharray="4 4"/>
<circle cx="180" cy="280" r="7" fill="#ff4d4d"/><circle cx="275" cy="280" r="7" fill="#3ddc84"/><circle cx="370" cy="280" r="7" fill="#4d7dff"/>
<g font-size="15" font-weight="800" text-anchor="middle"><text x="180" y="318" fill="#ff7b7b">red (x1)</text><text x="275" y="318" fill="#3ddc84">green (x2)</text><text x="370" y="318" fill="#7da2ff">blue (x3)</text></g>
<g stroke="#ffffff33" stroke-dasharray="3 5"><line x1="180" y1="280" x2="180" y2="100"/><line x1="275" y1="280" x2="275" y2="100"/><line x1="370" y1="280" x2="370" y2="100"/><line x1="90" y1="230" x2="400" y2="230"/><line x1="90" y1="165" x2="400" y2="165"/><line x1="90" y1="100" x2="400" y2="100"/></g>
<ellipse cx="275" cy="165" rx="150" ry="100" fill="#ff5fa214" stroke="#ff5fa2" stroke-dasharray="5 5" stroke-width="2"/>
<text x="420" y="52" fill="#ff5fa2" font-size="18" font-weight="800" text-anchor="middle">Z (Products)</text>
<g font-size="14" font-weight="800">
<circle cx="180" cy="230" r="10" fill="#ff4d4d" stroke="#fff" stroke-width="2"/><text x="196" y="235" fill="#fff">z1 = red, low</text>
<circle cx="180" cy="165" r="10" fill="#ff4d4d" stroke="#fff" stroke-width="2"/><text x="196" y="170" fill="#fff">z2 = red, mid</text>
<circle cx="275" cy="100" r="10" fill="#3ddc84" stroke="#fff" stroke-width="2"/><text x="236" y="84" fill="#fff">z3 = green, high</text>
<circle cx="370" cy="100" r="10" fill="#4d7dff" stroke="#fff" stroke-width="2"/><text x="352" y="128" fill="#fff">z4 = blue, high</text></g>
</svg></div>
<div class="simple"><b>Part 3 – the same graph as tables.</b> The first table lists each axis’s values. The second lists every product with its X and Y.</div>
<div class="grid2"><div class="vis">${tbl(['X (Colors)','Y (Prices)'],[['x1 (red)','y1 (low)'],['x2 (green)','y2 (mid)'],['x3 (blue)','y3 (high)']])}</div>
<div class="vis">${tbl(['Z (Products)','X','Y'],[['z1','red','low'],['z2','red','mid'],['z3','green','high'],['z4','blue','high']])}</div></div>
<div class="tip"><span class="e">🧭</span><div>How to read it: find <b>z3</b> → go along X to <b>green</b>, up Y to <b>high</b> → that point is z3. Each product needs <b>2 values (colour + price)</b>, which is why this is <b>2-dimensional</b>. <span class="slides">(The slide has a typo, “x1 (read)”. It means red.)</span></div></div>`},
{t:'3-dimensional data → needs a cube', s:'12', html:`
<div class="simple">The slide shows sales of <b>Product_1 … Product_6</b> in 4 regions (<b>North, West, South, East</b>) for <b>3 years</b> (<b>2011, 2012, 2013</b>). That is <b>3 dimensions</b>: <span class="hc">Product</span> × <span class="hl">Region</span> × <span class="hp">Year</span>. One flat table can only show 2 of them, so the slide needs 3 tables — and then asks “<b>?</b>”: how do we show all 3 together? → <span class="hl">a cube</span>.</div>
${(()=>{const Y={2011:[[2,5,8,6],[10,6,10,4],[5,4,6,3],[7,3,3,4],[2,1,3,3],[10,4,3,10]],2012:[[3,6,9,8],[5,3,5,1],[9,4,4,4],[4,5,7,8],[2,3,6,4],[2,9,2,10]],2013:[[4,2,5,6],[6,6,4,9],[7,3,7,2],[8,9,7,1],[2,8,7,5],[2,2,1,4]]};
 const R=['North','West','South','East'],Pn=['Product_1','Product_2','Product_3','Product_4','Product_5','Product_6'],YS=[2011,2012,2013];
 const yt=y=>{const t=Y[y];const rows=t.map((r,i)=>[Pn[i],...r,'<b>'+r.reduce((a,b)=>a+b,0)+'</b>']);const ct=[0,1,2,3].map(c=>t.reduce((a,r)=>a+r[c],0));rows.push(['<b>Total</b>',...ct.map(x=>'<b>'+x+'</b>'),'<b>'+ct.reduce((a,b)=>a+b,0)+'</b>']);return tbl([String(y),...R,'Total'],rows,(r,c)=>r===6||c===5);};
 const tables=`<div style="display:grid;gap:10px;grid-template-columns:1fr">${YS.map((y,i)=>`<div class="vis" style="margin:0;--d:${i*0.15}s">${yt(y)}</div>`).join('')}</div><p class="center slides">Grand totals: 2011 = 122 · 2012 = 123 · 2013 = 117</p>`;
 // faces (each is a total over the 3rd dimension)
 const PR=Pn.map((_,r)=>R.map((_,c)=>YS.reduce((a,y)=>a+Y[y][r][c],0)));            // Product by region (front)
 const PY=Pn.map((_,r)=>YS.map(y=>Y[y][r].reduce((a,b)=>a+b,0)));                   // Product by year (right)
 const RY=YS.map(y=>R.map((_,c)=>Y[y].reduce((a,row)=>a+row[c],0)));               // Region by year (top)
 const w=50,h=32,dx=28,dy=-20,x0=110,y0=150,X1=x0+4*w;
 const G='#a6ff4d55',O='#ff9f4366',RD='#ff5a6e66';
 let g='';const poly=(pts,fill)=>`<polygon points="${pts.map(p=>p.join(',')).join(' ')}" fill="${fill}" stroke="#cfd3ff" stroke-width="1.2"/>`;
 const txt=(x,y,v,sz)=>`<text x="${x}" y="${y}" font-size="${sz||13}" font-weight="800" fill="#f3f4ff" text-anchor="middle" dominant-baseline="middle">${v}</text>`;
 // top face: z=0 is 2013 (front), z=2 is 2011 (back)
 for(let z=0;z<3;z++)for(let c=0;c<4;c++){const yi=2-z;const P=[[x0+c*w+z*dx,y0+z*dy],[x0+(c+1)*w+z*dx,y0+z*dy],[x0+(c+1)*w+(z+1)*dx,y0+(z+1)*dy],[x0+c*w+(z+1)*dx,y0+(z+1)*dy]];
   const f=c===0?G:z===0?O:'#262b66';g+=poly(P,f);g+=txt(x0+c*w+w/2+(z+0.5)*dx,y0+(z+0.5)*dy,RY[yi][c],12);}
 // front face
 for(let r=0;r<6;r++)for(let c=0;c<4;c++){const f=c===0?G:r===1?RD:'#1f2350';g+=poly([[x0+c*w,y0+r*h],[x0+(c+1)*w,y0+r*h],[x0+(c+1)*w,y0+(r+1)*h],[x0+c*w,y0+(r+1)*h]],f);g+=txt(x0+c*w+w/2,y0+r*h+h/2,PR[r][c]);}
 // right face
 for(let r=0;r<6;r++)for(let z=0;z<3;z++){const yi=2-z;const f=z===0?O:r===1?RD:'#2a2f6a';g+=poly([[X1+z*dx,y0+r*h+z*dy],[X1+(z+1)*dx,y0+r*h+(z+1)*dy],[X1+(z+1)*dx,y0+(r+1)*h+(z+1)*dy],[X1+z*dx,y0+(r+1)*h+z*dy]],f);g+=txt(X1+(z+0.5)*dx,y0+r*h+h/2+(z+0.5)*dy,PY[r][yi],12);}
 // labels
 Pn.forEach((p,r)=>g+=`<text x="${x0-8}" y="${y0+r*h+h/2}" font-size="12.5" font-weight="700" fill="#cfd3ff" text-anchor="end" dominant-baseline="middle">${p}</text>`);
 R.forEach((n,c)=>g+=`<text x="${x0+c*w+w/2+3*dx}" y="${y0+3*dy-8}" font-size="12.5" font-weight="800" fill="#ffd23f" text-anchor="middle">${n}</text>`);
 YS.forEach((y,yi)=>{const z=2-yi;g+=`<text x="${x0+(z+0.5)*dx-6}" y="${y0+(z+0.5)*dy+4}" font-size="12" font-weight="800" fill="#ff5fa2" text-anchor="end">${y}</text>`;});
 const call=(x,y,t,c)=>`<rect x="${x}" y="${y}" width="${t.length*7.6+20}" height="26" rx="6" fill="${c}"/><text x="${x+10}" y="${y+17}" font-size="13" font-weight="800" fill="#0f1126">${t}</text>`;
 g+=call(355,30,'Region by year (top)','#3ee6ff')+call(405,250,'Product by year (right)','#3ee6ff')+call(20,370,'Product by region (front)','#3ee6ff');
 g+=`<text x="560" y="210" font-size="60" font-weight="900" fill="#3ee6ff" opacity=".8">?</text>`;
 const cube=`<div class="vis"><svg viewBox="0 0 610 410" style="width:100%;max-width:620px;display:block;margin:auto;font-family:Nunito,sans-serif">${g}</svg>
 <div class="center" style="margin-top:6px"><span class="chip g">green = North (all years)</span><span class="chip" style="background:#4a2a0a;border-color:var(--orange);color:var(--orange)">orange = year 2013</span><span class="chip p">red = Product_2</span></div></div>`;
 const faces=`<div style="display:grid;gap:10px;grid-template-columns:1fr">
  <div class="vis" style="margin:0"><div class="center hl" style="margin-bottom:6px">Region by year (top face)</div>${tbl(['Year',...R],YS.map((y,i)=>[y,...RY[i]]))}<p class="center slides">= each year’s region totals (sum of all products)</p></div>
  <div class="vis" style="margin:0"><div class="center hl" style="margin-bottom:6px">Product by year (right face)</div>${tbl(['','2011','2012','2013'],Pn.map((p,r)=>[p,...PY[r]]))}<p class="center slides">= each product’s yearly total (sum of all regions)</p></div>
  <div class="vis" style="margin:0"><div class="center hl" style="margin-bottom:6px">Product by region (front face)</div>${tbl(['',...R],Pn.map((p,r)=>[p,...PR[r]]))}<p class="center slides">= sum of the 3 years (e.g. Product_1 North = 2 + 3 + 4 = 9)</p></div></div>`;
 return `<div class="kicker" style="margin-top:12px">① The three yearly tables (exactly as on the slide)</div>${tables}
 <div class="kicker" style="margin-top:14px">② The cube: all 3 dimensions in one picture</div>${cube}
 <div class="simple"><ul><li><b>Product_1 … Product_6</b> run down the side, <b>North, West, South, East</b> along the top, and <b>2011, 2012, 2013</b> go into the depth (2013 at the front).</li>
 <li>Each visible face is a <b>2-D view</b> made by <b>adding up</b> the third dimension.</li></ul></div>
 <div class="kicker" style="margin-top:14px">③ What each face of the cube shows</div>${faces}`;})()}
<div class="tip"><span class="e">🧠</span><div>Remember the 3 faces: <b>Region by year</b>, <b>Product by year</b>, <b>Product by region</b>. Each one = 2 dimensions, with the 3rd one <b>summed up</b> (that is a <b>roll-up</b>, which you will meet again in the Cube topic).</div></div>`}
],
mem:[
{s:'Data modeling for analysis = build new links between source tables to answer business questions for the consumer.', x:'Data modeling for analysis → building {new relationships} from the {source tables} with the intention of answering {business questions} for the {consumer}'},
{s:'Dimensions = descriptive values that identify a person, place, time, or thing.', x:'Dimensions in data models → values with {descriptive attributes} that are commonly used to identify a {person}, {place}, {time}, or {thing}'},
{s:'Measure = any field you can aggregate (sum, min, max, average).', x:'Measure in a data model → any field that has values that can be {aggregated} using {statistical calculations} such as {sum}, {min}, {max}, or {average}'},
{s:'Typical measures: sales amount, sales quantity, stock closing price.', x:'Common fields that can be identified as a measure include a {sales amount}, {sales quantity}, or {stock closing price}'},
{s:'Measures live in a fact table.', x:'Measure fields are typically stored in tables that you can abstract to a {fact table}'},
{s:'Fact table = one row = one event / transaction / entity.', x:'Fact table represents an {event}, {transaction}, or {entity} defined by a {single row} in a database table'},
{s:'Need many fields to identify a record? → make a surrogate key.', x:'If {multiple fields} are required to uniquely identify a record, a {surrogate key} field would be created.'},
{s:'Dimension tables join to the fact table to answer business questions again and again.', x:'Joined to the fact table will be {one or more dimensional tables} organized in a way that they answer {business questions} in a {repeatable manner}'},
{s:'In the rain/temperature chart, Month is the dimension; rain & temperature are measures.', x:'{Dimension} = Month ; {Measures} = Avg. Rain (inches) and Avg. Temp (°F)'},
{s:'2-D example: two axes, products are points.', x:'X = {Colors} (red, green, blue); Y = {Prices} (low, mid, high); Z = {Products}: z1 = red, low; z2 = red, mid; z3 = {green, high}; z4 = {blue, high}'},
{s:'3-D example: 3 dimensions, 3 faces of the cube.', x:'An example of 3-dimensional data: {Product} (Product_1…Product_6) × {Region} (North, West, South, East) × {Year} (2011, 2012, 2013). Cube faces: {Region by year}, {Product by year}, {Product by region}'},
{s:'In the dimensional model the fact table is Orders (FKs: customer_id, product_id, store_id, date_id + quantity, amount).', x:'Fact table: {Orders} → FK {customer_id}, FK {product_id}, FK {store_id}, FK {date_id}, {quantity}, {amount}. Dimensions: Customers, Stores, Products, {Dates}'}
],
mnemo:'🧠 <b>Dimensions DESCRIBE</b> (who / where / when / what → P-P-T-T). <b>Measures do MATH</b> (S-M-M-A: Sum, Min, Max, Average). Measures sit in the <b>FACT</b> table; dimensions surround it like a star ⭐.',
code:[],
calc:[
{t:'Aggregating a measure', steps:['Sales (in Millions): 2013 = 100, 2014 = 150, 2015 = 75, 2016 = 50','SUM = 100 + 150 + 75 + 50 = <b>375</b>','AVERAGE = 375 ÷ 4 = <b>93.75</b>','MAX = <b>150</b> (2014) · MIN = <b>50</b> (2016)'], q:'Using the same table, what is the AVERAGE sales value (in millions)?', a:93.75},
{t:'Rolling up the 3-D data', steps:['Grand totals per year: 2011 = 122, 2012 = 123, 2013 = 117','All three years together = 122 + 123 + 117 = <b>362</b>','Product_1 row totals: 2011 = 21, 2012 = 3+6+9+8 = 26, 2013 = 4+2+5+6 = 17'], q:'What is Product_1’s total sales over 2011–2013?', a:64},
{t:'How many cells in the cube?', steps:['Dimensions: Product (6) × Region (4) × Year (3)','Cells = 6 × 4 × 3 = <b>72</b>'], q:'If the cube had 6 products × 4 regions × 5 years, how many cells?', a:120}
],
test:[
{type:'mcq', q:'Which of these is a MEASURE?', o:['Month name','Sales amount','Customer email','Store city'], a:1, why:'Measures can be aggregated (sum, min, max, average). Sales amount is listed on the slide as a common measure.'},
{type:'mcq', q:'A fact table represents…', o:['descriptive attributes of a person, place, time or thing','an event, transaction, or entity defined by a single row in a database table','a made-up primary key','a 3-D cube of data'], a:1, why:'“Fact table represents an event, transaction, or entity defined by a single row in a database table.”'},
{type:'mcq', q:'In the Avg. Rain / Avg. Temp chart, “Month” is a…', o:['Measure','Fact table','Dimension','Surrogate key'], a:2, why:'Slide 10: Dimension = Month, Measures = rain & temperature.'},
{type:'mcq', q:'In the dimensional model (Customers, Stores, Products, Dates, Orders), which table is the fact table?', o:['Customers','Dates','Products','Orders'], a:3, why:'Orders holds the FKs (customer_id, product_id, store_id, date_id) and the measures quantity & amount.'},
{type:'mcq', q:'In the 2-dimensional example (X = Colors, Y = Prices), where is product z3?', o:['red, low','red, mid','green, high','blue, high'], a:2, why:'Z (Products) table: z3 → X = green, Y = high.'},
{type:'mcq', q:'In the 3-dimensional data example, which face of the cube shows each product’s total for 2011, 2012 and 2013?', o:['Region by year','Product by year','Product by region','Year by region'], a:1, why:'Product by year: products × years (regions summed). E.g. Product_1 → 21, 26, 17.'},
{type:'calc', q:`Calculate the <b>2012 grand total</b> of all products in all regions, using the data below (slide 12).<div class="vis" style="margin-top:10px">${tbl(['2012','North','West','South','East'],[['Product_1',3,6,9,8],['Product_2',5,3,5,1],['Product_3',9,4,4,4],['Product_4',4,5,7,8],['Product_5',2,3,6,4],['Product_6',2,9,2,10]])}</div>`, a:123, why:'Add every cell. Row totals: 26 + 14 + 21 + 24 + 15 + 23 = <b>123</b> (or column totals: 25 + 30 + 33 + 35 = 123).'},
{type:'word', q:'Dimensions identify a person, place, ______, or thing.', a:['time'], why:'person, place, time, or thing'},
{type:'word', q:'Measure fields are typically stored in tables that you can abstract to a ______ table.', a:['fact'], why:'fact table'},
{type:'word', q:'If multiple fields are needed to uniquely identify a record, which key field is created?', a:['surrogate','surrogate key'], why:'A surrogate key field would be created.'},
{type:'exam', q:'Define “dimensions” in data models.', model:'Dimensions in data models → values with descriptive attributes that are commonly used to identify a person, place, time, or thing.', keys:['descriptive attributes','identify','person','place','time','thing']},
{type:'exam', q:'Define a “measure” in a data model and give common examples.', model:'Measure in a data model → any field that has values that can be aggregated using statistical calculations such as sum, min, max, or average. Common fields that can be identified as a measure include a sales amount, sales quantity, or stock closing price.', keys:['aggregated','statistical calculations','sum','min','max','average','sales amount','sales quantity','stock closing price']},
{type:'exam', q:'What is a fact table? How are dimension tables related to it?', model:'Measure fields are typically stored in tables that you can abstract to a fact table. Fact table represents an event, transaction, or entity defined by a single row in a database table. If multiple fields are required to uniquely identify a record, a surrogate key field would be created. Joined to the fact table will be one or more dimensional tables organized in a way that they answer business questions in a repeatable manner.', keys:['measure','event','transaction','entity','single row','surrogate key','dimensional tables','business questions','repeatable']},
{type:'exam', q:'What is data modeling for analysis?', model:'Data modeling for analysis → building new relationships from the source tables with the intention of answering business questions for the consumer.', keys:['new relationships','source tables','business questions','consumer']}
]});

/* ---------------- TOPIC 2 ---------------- */
TOPICS.push({
id:'keys', emoji:'🔑', color:'#ffd23f', group:'Tabular', title:'Keys: Natural, Surrogate & Primary', slides:'Slides 6–7',
learn:[
{t:'Natural key – it was already there', s:'7', html:`
<div class="simple">A <span class="hg">natural key</span> is defined <b>naturally</b> – you do <b>not</b> add any extra column. Example: a user table with usernames and emails – these columns already identify each row uniquely, so they are primary keys, and since they were already in the table, they are <b>natural keys</b>.</div>
<div class="vis">${tbl(['username 🔑','email 🔑','city'],[['sara_1','sara@mail.com','Ajman'],['omar99','omar@mail.com','Dubai'],['lina.k','lina@mail.com','Sharjah']],(r,c)=>c<2)}
<div class="center" style="margin-top:8px"><span class="chip g">E.g. Student_ID</span><span class="chip g">E.g. Product_ID</span></div></div>`},
{t:'Surrogate key – a made-up key', s:'7', html:`
<div class="simple">A <span class="hp">surrogate key</span> is a <b>made-up primary key</b> – a <b>column added</b> to the table. Use it when there are <b>no columns</b> that can act as a natural primary key. It is unique because <b>we create it</b>.</div>
<div class="vis">${tbl(['Order_Key ✨ (added)','product','qty'],[['1','Pen','3'],['2','Pen','3'],['3','Book','1']],(r,c)=>c===0)}
<div class="center" style="margin-top:8px"><span class="chip p">E.g. Auto-increment Product_Key</span><span class="chip p">Order_Key</span></div>
<p class="center slides">Rows 1 &amp; 2 look the same → no natural key → we add an auto-increment counter.</p></div>
<div class="tip"><span class="e">🪄</span><div>Trick: the slide examples end in <b>_ID</b> for natural keys and <b>_Key</b> for surrogate keys.</div></div>`},
{t:'Surrogate key VERSUS primary key', s:'6', html:`
<div class="grid2">
<div class="mini" style="border-color:#5468d4"><b>SURROGATE KEY</b><br>A non-natural key which aims to uniquely identify each row in the table<hr style="border-color:#3a4090">Surrogate key is a <span class="hl">primary key</span></div>
<div class="mini" style="border-color:var(--pink);--d:.2s"><b style="color:var(--pink)">PRIMARY KEY</b><br>A minimal set of attributes (columns) in a table that uniquely identifies tuples (rows) in that table<hr style="border-color:#3a4090">Primary key is a <span class="hl">candidate key</span></div></div>
<div class="tip"><span class="e">🔗</span><div>Chain to remember: <b>surrogate ⊂ primary ⊂ candidate</b>.</div></div>`},
{t:'Mini-game: natural or surrogate?', s:'7', html:`<div class="simple">Tap the right bin for each key.</div><div class="vis sorter" id="sorter"></div>`,
 init(el){const items=[['Student_ID','n'],['Order_Key','s'],['email (in a user table)','n'],['Auto-increment Product_Key','s'],['Product_ID','n'],['username','n']];
  const box=el.querySelector('#sorter');let i=0,score=0;
  const show=()=>{if(i>=items.length){box.innerHTML=`<div class="center"><div class="score">${score}/${items.length}</div>${score===items.length?'Perfect sorting! 🎉':'Review the _ID vs _Key trick 😉'}</div>`;if(score===items.length)fx.burst();return;}
   box.innerHTML=`<div class="center"><div class="box" style="display:inline-block;font-size:18px">${items[i][0]}</div><div class="row" style="justify-content:center;margin-top:12px"><button class="btn lime sm" data-v="n">🌿 Natural</button><button class="btn pink sm" data-v="s">✨ Surrogate</button></div><div id="sf" style="margin-top:8px;min-height:24px"></div></div>`;
   box.querySelectorAll('button').forEach(b=>b.onclick=()=>{const ok=b.dataset.v===items[i][1];if(ok){score++;snd(true);}else snd(false);box.querySelector('#sf').innerHTML=ok?'✅ Correct!':'❌ It is '+(items[i][1]==='n'?'natural':'surrogate');i++;setTimeout(show,800);});};
  show();}}
],
mem:[
{s:'Natural key: defined naturally – no extra column needed.', x:'A natural key is a key that can be {defined naturally}. In other words, it does not require {adding an additional column} or columns.'},
{s:'Example: usernames & emails identify rows → primary keys.', x:'For example, assume a user table that stores {usernames} and {emails}. As these columns help to identify the rows uniquely, these are {primary keys}.'},
{s:'…and they already existed → natural keys.', x:'Furthermore, they were {already available} in the table. Therefore, they are {natural keys}. E.g: {Student_ID}, {Product_ID}'},
{s:'Surrogate key: a made-up primary key = a column we add.', x:'Unlike a primary key, a surrogate key is a {made-up} primary key. In other words, it is a {column added} to the table.'},
{s:'Use it when nothing natural can be the primary key.', x:'We can use a surrogate key when there are {no columns} to define as a {natural primary key}.'},
{s:'Unique because we create them. Examples end in _Key.', x:'These keys are {unique} as we {create} them when there is no other natural primary key. E.g: {Auto-increment} Product_Key, {Order_Key}.'},
{s:'Surrogate key (comparison slide).', x:'Surrogate key: A {non-natural} key which aims to {uniquely identify each row} in the table. Surrogate key is a {primary key}.'},
{s:'Primary key (comparison slide).', x:'Primary key: A {minimal set of attributes} (columns) in a table that uniquely identifies {tuples} (rows) in that table. Primary key is a {candidate key}.'}
],
mnemo:'🔑 <b>NATURAL = already there</b> (Student_<b>ID</b>, Product_<b>ID</b>). <b>SURROGATE = we ADD it</b> (auto-increment Product_<b>Key</b>, Order_<b>Key</b>). Ladder: surrogate <b>is a</b> primary key → primary key <b>is a</b> candidate key.',
code:[], calc:[],
test:[
{type:'mcq', q:'Which is an example of a SURROGATE key from the slides?', o:['Student_ID','Product_ID','Order_Key','email'], a:2, why:'E.g: Auto-increment Product_Key, Order_Key.'},
{type:'mcq', q:'“Primary key is a ______ key.”', o:['surrogate','candidate','foreign','natural'], a:1, why:'From the comparison slide: Primary key is a candidate key.'},
{type:'mcq', q:'A natural key does NOT require…', o:['unique values','adding an additional column or columns','a database table','rows'], a:1, why:'“it does not require adding an additional column or columns.”'},
{type:'mcq', q:'When do we use a surrogate key?', o:['When there are no columns to define as a natural primary key','When the table has an email column','Always, for every table','Only for date columns'], a:0, why:'“We can use a surrogate key when there are no columns to define as a natural primary key.”'},
{type:'word', q:'A “made-up” primary key that is a column added to the table is called a ______ key.', a:['surrogate'], why:'surrogate key'},
{type:'word', q:'Student_ID is an example of a ______ key.', a:['natural','primary','natural primary','natural key','primary key'], why:'E.g: Student_ID, Product_ID → natural keys. A natural key is a kind of <b>primary key</b> (one that already exists in the table), so “primary” is also right. The most exact answer from the slides is <b>natural</b>.'},
{type:'word', q:'Surrogate keys like Product_Key are usually created with auto-______.', a:['increment'], why:'Auto-increment Product_Key.'},
{type:'exam', q:'Differentiate between a natural key and a surrogate key, with examples.', model:'A natural key is a key that can be defined naturally; it does not require adding an additional column or columns (e.g. usernames and emails already identify the rows uniquely and were already available in the table). E.g: Student_ID, Product_ID. A surrogate key is a made-up primary key; it is a column added to the table. We use it when there are no columns to define as a natural primary key. These keys are unique as we create them. E.g: Auto-increment Product_Key, Order_Key.', keys:['defined naturally','additional column','already available','Student_ID|Product_ID','made-up','column added','no columns','natural primary key','unique','auto-increment|Product_Key|Order_Key']},
{type:'exam', q:'Compare surrogate key and primary key.', model:'Surrogate key: a non-natural key which aims to uniquely identify each row in the table; a surrogate key is a primary key. Primary key: a minimal set of attributes (columns) in a table that uniquely identifies tuples (rows) in that table; a primary key is a candidate key.', keys:['non-natural','uniquely identify','surrogate key is a primary key','minimal set of attributes','tuples','candidate key']}
]});

/* ---------------- TOPIC 3 ---------------- */
TOPICS.push({
id:'cube', emoji:'🧊', color:'#9b7bff', group:'Tabular', title:'Cube Model & OLAP Operations', slides:'Slides 13–23',
learn:[
{t:'The Cube Model', s:'13', html:`
<div class="simple">A cube stores data with <b>3 dimensions</b>. The slide’s cube:</div>
<div class="cube3d"><div class="cube"><div class="f1">Time (Quarters)<br>× Items (Vehicle)</div><div class="f2">Q1 Q2 Q3 Q4</div><div class="f3">Location (Cities)</div><div class="f4">Car · Bus · Train · Plane</div><div class="f5">Delhi · Kolkata · Istanbul · Karachi</div><div class="f6">Cube</div></div></div>
<div class="center"><span class="chip c">Location (Cities): Delhi, Kolkata, Istanbul, Karachi</span><span class="chip y">Time (Quarters): Q1–Q4</span><span class="chip p">Items (Vehicle): Car, Bus, Train, Plane</span></div>`},
{t:'5 cube operations (the big five)', s:'14, 15', html:`
<div class="grid2">
<div class="mini" style="--d:0s"><b>⬆️ Roll-up</b><br>also known as “consolidation” or “aggregation.”</div>
<div class="mini" style="--d:.1s"><b>⬇️ Drill-down</b><br>data is fragmented into smaller parts; the opposite of roll-up.</div>
<div class="mini" style="--d:.2s"><b>🔪 Slice</b><br>one dimension is selected → new sub-cube.</div>
<div class="mini" style="--d:.3s"><b>🎲 Dice</b><br>like slice, but select 2 or more dimensions → sub-cube.</div>
<div class="mini" style="--d:.4s"><b>🔄 Pivot</b><br>rotate the data axes → a substitute presentation of data.</div></div>
<div class="tip"><span class="e">🎵</span><div>Order to chant: <b>“Roll, Drill, Slice, Dice, Pivot”</b> – up, down, cut one, cut many, turn.</div></div>`},
{t:'Roll-up example', s:'16', html:`
<div class="simple">Climb UP a level: cities → countries, by <b>adding</b> values.</div>
<div class="vis center">${tbl(['City (Q1, Mobile)','Value'],[['Chicago','440'],['New York','1560'],['Toronto','395'],['Vancouver','605']])}
<div style="margin:10px"><span class="bubble">roll-up on location (from cities to countries)</span></div>
${tbl(['Country (Q1, Mobile)','Value'],[['USA','2000'],['Canada','1000']],()=>true)}
<p class="slides">USA = 440 + 1560 = 2000 · Canada = 395 + 605 = 1000</p></div>`},
{t:'Drill-down example', s:'17', html:`
<div class="simple">Go DOWN to finer detail: quarters → months.</div>
<div class="vis center">${tbl(['Time','Vancouver · Security'],[['Q1','400'],['Q2','…'],['Q3','…'],['Q4','…']])}
<div style="margin:10px"><span class="bubble">Drilldown on time (from quarters to month)</span></div>
${tbl(['Month','Vancouver · Security'],[['Jan','150'],['Feb','100'],['Mar','150'],['Apr … Dec','…']],(r)=>r<3)}
<p class="slides">4 quarters become 12 months. Jan + Feb + Mar = 400 = Q1.</p></div>`},
{t:'Slice example', s:'18', html:`
<div class="simple">Pick ONE value of ONE dimension → a flat sub-cube.</div>
<div class="vis center"><span class="bubble">slice for time = “Q1”</span><br><br>
${tbl(['Q1','Mobile','Modem','Phone','Security'],[['Chicago','','','',''],['New York','','','',''],['Toronto','','','',''],['Vancouver','605','825','14','400']])}
<p class="slides">Time dimension fixed to Q1 → left with Locations (cities) × item (types).</p></div>`},
{t:'Dice example', s:'19', html:`
<div class="simple">Select on <b>2 or more</b> dimensions → a smaller cube.</div>
<div class="vis center"><span class="bubble">Dice for (location = “Toronto” or “Vancouver”) and (time = “Q1” or “Q2”) and (item = “Mobile” or “Modem”)</span><br><br>
${tbl(['','Mobile','Modem'],[['Toronto · Q1','395',''],['Vancouver · Q1','605',''],['Toronto · Q2','',''],['Vancouver · Q2','','']])}
<p class="slides">Result: a 2 × 2 × 2 sub-cube.</p></div>`},
{t:'Pivot example', s:'20', html:`
<div class="simple">Rotate the axes – same numbers, new layout.</div>
<div class="vis center">${tbl(['','Mobile','Modem','Phone','Security'],[['Vancouver','605','825','14','400']])}
<div style="margin:10px"><span class="bubble">Pivot</span></div>
${tbl(['Item (types)','Vancouver'],[['Mobile','605'],['Modem','825'],['Phone','14'],['Security','400']])}
<p class="slides">Rows were Locations (cities) and columns were items → now rows are Item (types), columns are Location (cities).</p></div>`},
{t:'SSAS (SQL Server Analysis Services) diagram', s:'21', html:`
<div class="vis">${flow(['🗄️ Data Warehouse','>','ETL','>','Process','>',['🧊 SSAS Cube','dimensions'],'>',['SSRS Reports · Excel Pivoting','→ User Group'],'>',['Report Model','→ Ad Hoc Reports'] ])}
<div class="center" style="margin-top:10px"><span class="chip">Stores</span><span class="chip">Sales Person</span><span class="chip">Products</span><span class="chip">Customers</span><span class="chip">Buckets</span><span class="chip">Time</span><span class="chip">Calendar</span></div>
<div class="center"><span class="chip c">User Group: Operators, Administrator</span></div></div>
<div class="tip"><span class="e">🏷️</span><div><b>SSAS = SQL Server Analysis Services</b>.</div></div>`},
{t:'Example: Spend Analysis', s:'22', html:`
<div class="simple">Each business question maps to a dimension or measure:</div>
<div class="hexes">
<div class="hex" style="--d:0s">Who’s purchasing? → <b>Departments / cost center</b></div>
<div class="hex" style="--d:.1s">What are we purchasing? → <b>Goods / services</b></div>
<div class="hex" style="--d:.2s">Who are we purchasing from? → <b>Suppliers</b></div>
<div class="hex" style="--d:.3s">How much have we paid? → <b>Amount / prices</b></div>
<div class="hex" style="--d:.4s">When was it purchased? → <b>Time</b></div>
<div class="hex" style="--d:.5s">How much have we purchased? → <b>Volume / quantity</b></div></div>`},
{t:'Data Warehouse – Summary', s:'23', html:`
<div class="simple"><ul>
<li>We looked at an example of <b>Dimensional Modeling</b>,</li>
<li>and saw the importance of the <span class="hp">DATE dimension</span>, which helps in many types of analysis:
<ul><li><b>Seasonality Analysis</b> – e.g. cold winters &amp; warm summers: heating costs rise in winter and fall in summer; you expect this seasonality to recur reasonably yearly around the same time.</li>
<li><b>Time series Applications</b></li><li><b>others</b></li></ul></li></ul></div>
<div class="tip"><span class="e">🌉</span><div>This is the bridge to the next topic: the DATE dimension → <b>time series</b>.</div></div>`}
],
mem:[
{s:'Roll-up = consolidation = aggregation.', x:'Roll-up: is also known as “{consolidation}” or “{aggregation}.”'},
{s:'Drill-down = split into smaller parts; opposite of roll-up.', x:'Drill-down data: is {fragmented into smaller parts}. It is the {opposite} of the {rollup} process.'},
{s:'Slice = pick one dimension → sub-cube.', x:'Slice: {one dimension} is selected, and a new {sub-cube} is created.'},
{s:'Dice = like slice but 2+ dimensions.', x:'Dice: This operation is similar to a {slice}. The difference in dice is you select {2 or more dimensions} that result in creating a {sub-cube}.'},
{s:'Pivot = rotate the axes.', x:'Pivot: you {rotate the data axes} to provide a {substitute presentation} of data.'},
{s:'The cube on the slide.', x:'Cube Model: {Location} (Cities), {Time} (Quarters), {Items} (Vehicle)'},
{s:'Examples of each operation (green bubbles).', x:'Roll-up on {location} (from {cities to countries}); Drilldown on {time} (from {quarters to month}); slice for time = “{Q1}”'},
{s:'SSAS meaning.', x:'SSAS = {SQL Server Analysis Services}'},
{s:'The SSAS (SQL Server Analysis Services) diagram.', x:'{Data Warehouse} → {ETL} → Process → {SSAS Cube} → {SSRS Reports} / Excel Pivoting / Report Model → User Group / {Ad Hoc Reports}'},
{s:'DW summary: DATE dimension is important.', x:'We looked at an example of {Dimensional Modeling}, and we saw the importance of the {DATE dimension}, which can help in many types of analysis, such as: {Seasonality Analysis}, {Time series Applications}, others'},
{s:'Seasonality example.', x:'If you live in a climate with cold winters and warm summers, your {heating costs} likely rise in the {winter} and fall in the {summer}. You expect the seasonality of your heating costs to {recur} reasonably {yearly} around the same time.'}
],
mnemo:'🧊 <b>R-D-S-D-P</b> = “<b>R</b>eally <b>D</b>elicious <b>S</b>ushi <b>D</b>oes <b>P</b>lease”. Roll-up ⬆ adds (cities→countries), Drill-down ⬇ splits (quarters→months), Slice 🔪 = ONE dimension, Dice 🎲 = TWO or more, Pivot 🔄 = rotate.',
code:[],
calc:[
{t:'Roll-up arithmetic', steps:['Q1 Mobile by city: Chicago 440, New York 1560, Toronto 395, Vancouver 605','Roll up cities → countries (add them)','USA = 440 + 1560 = <b>2000</b>','Canada = 395 + 605 = <b>1000</b>'], q:'If we rolled up USA + Canada into “North America”, what value would Q1 Mobile be?', a:3000},
{t:'Drill-down arithmetic', steps:['Q1 for Vancouver · Security = 400','Drill down quarters → months: Jan, Feb, Mar','Jan = 150, Mar = 150','Feb = 400 − 150 − 150 = <b>100</b>'], q:'Drilling down a year from quarters to months: how many time cells do we get instead of 4?', a:12},
{t:'Counting cells after slice / dice', steps:['Full cube: 4 cities × 4 quarters × 4 items = <b>64</b> cells','Slice time = “Q1” → 4 cities × 4 items = <b>16</b> cells','Dice (2 locations) × (2 quarters) × (2 items) = <b>8</b> cells'], q:'Dice with location = Toronto or Vancouver, time = Q1 only, item = Mobile, Modem or Phone. How many cells?', a:6}
],
test:[
{type:'mcq', q:'Which operation is also known as “consolidation” or “aggregation”?', o:['Drill-down','Roll-up','Slice','Pivot'], a:1, why:'Roll-up: is also known as “consolidation” or “aggregation.”'},
{type:'mcq', q:'The difference between slice and dice is…', o:['dice selects 2 or more dimensions','dice rotates the axes','slice adds values','there is no difference'], a:0, why:'Dice is similar to slice, but you select 2 or more dimensions.'},
{type:'mcq', q:'“Drilldown on time (from quarters to month)” is an example of…', o:['Roll-up','Pivot','Drill-down','Dice'], a:2, why:'Drill-down fragments data into smaller parts.'},
{type:'mcq', q:'SSAS stands for…', o:['SQL Server Analysis Services','Structured Storage Analytics System','SQL Server Aggregation Service','Server Side Analysis Software'], a:0, why:'Slide 21 diagram: SSAS (SQL Server Analysis Services).'},
{type:'mcq', q:'In Spend Analysis, “Who are we purchasing from?” maps to…', o:['Departments / cost center','Suppliers','Goods / services','Time'], a:1, why:'Who are we purchasing from? → Suppliers.'},
{type:'word', q:'Which operation rotates the data axes to provide a substitute presentation of data?', a:['pivot'], why:'Pivot.'},
{type:'word', q:'Roll-up on location goes from cities to ______.', a:['countries','country'], why:'roll-up on location (from cities to countries).'},
{type:'word', q:'Which dimension did the Data Warehouse summary say is important for many types of analysis?', a:['date','date dimension'], why:'the importance of the DATE dimension.'},
{type:'exam', q:'Explain the five cube model operations.', model:'Roll-up: is also known as “consolidation” or “aggregation.” Drill-down: data is fragmented into smaller parts. It is the opposite of the rollup process. Slice: one dimension is selected, and a new sub-cube is created. Dice: This operation is similar to a slice. The difference in dice is you select 2 or more dimensions that result in creating a sub-cube. Pivot: you rotate the data axes to provide a substitute presentation of data.', keys:['consolidation','aggregation','fragmented into smaller parts','opposite','one dimension','sub-cube','2 or more dimensions|two or more dimensions','rotate','substitute presentation']},
{type:'exam', q:'Summarize the Data Warehouse lesson and the importance of the DATE dimension (with the seasonality example).', model:'We looked at an example of Dimensional Modeling, and we saw the importance of the DATE dimension, which can help in many types of analysis, such as Seasonality Analysis (e.g. if you live in a climate with cold winters and warm summers, your heating costs likely rise in the winter and fall in the summer; you expect the seasonality of your heating costs to recur reasonably yearly around the same time), Time series Applications, and others.', keys:['dimensional modeling','date dimension','seasonality','heating costs','winter','summer','recur','yearly','time series']}
]});

/* ---------------- TOPIC 4 ---------------- */
TOPICS.push({
id:'ts', emoji:'📈', color:'#a6ff4d', group:'Time series', title:'Time Series: Types & Characteristics', slides:'Slides 2, 24–29',
learn:[
{t:'What is a time series?', s:'2', html:`
<div class="simple"><ul><li>Data points <b>indexed, listed or graphed in time order</b>.</li><li>Observations made <b>sequentially</b> in time.</li><li>Any data set measured at <b>different points in time</b>.</li><li>Most commonly: taken at <span class="hl">successive equally spaced points in time</span> → a <span class="hp">sequence of discrete-time data</span>.</li></ul></div>
<div class="vis">${line([3,5,4,7,6,9,8,11,10,13],{dots:true,w:340,h:120})}<p class="center slides">Equally spaced dots in time = discrete-time data. (Slide examples: daily solar production with weekly mean &amp; 7-day rolling mean, and “Data Engineer” search interest over time.)</p></div>`},
{t:'3 types of time series', s:'24', html:`
<div class="grid2">
<div class="mini"><b>1️⃣ Univariate</b><br>observations about <b>one variable</b> over regular periods – e.g. change in <b>temperature</b> over time throughout a day.${line(gen.uni,{w:220,h:70})}</div>
<div class="mini" style="--d:.15s"><b>2️⃣ Bivariate</b><br>observations about <b>two variables</b> – e.g. <b>Gas Rate</b> and <b>CO2 Concentration</b> over time throughout a day.${line(gen.co2,{w:220,h:70,color:'#ff5fa2'})}</div>
<div class="mini" style="--d:.3s"><b>3️⃣ Multivariate</b><br>has <b>more than one time-dependent variable</b>.</div></div>`},
{t:'5 characteristics of a time series', s:'25', html:`
<div class="simple">Studying past behaviour helps you <span class="hp">identify patterns and make better forecasts</span>. Plotted series often show:</div>
<div class="grid2">
<div class="mini"><b>📈 Trend</b> – averages seem to decrease or increase over time.${line(gen.trend,{w:200,h:60,dots:true})}</div>
<div class="mini" style="--d:.1s"><b>❗ Outliers</b> – can be noted when plotted.${line(gen.outlier,{w:200,h:60,marks:[22,45]})}</div>
<div class="mini" style="--d:.2s"><b>🔁 Seasonality</b> – repeating patterns over a certain interval.${line(gen.season,{w:200,h:60})}</div>
<div class="mini" style="--d:.3s"><b>⚡ Abrupt</b> – an uneven change; reveals underlying phenomena.${line(gen.abrupt,{w:200,h:60})}</div>
<div class="mini" style="--d:.4s"><b>〰️ Variance</b> – check if the data has constant variance over time.${line(gen.stat,{w:200,h:60,mean:5})}</div></div>
<div class="tip"><span class="e">🧠</span><div>Mnemonic <b>T-O-S-A-V</b>: “<b>T</b>he <b>O</b>wl <b>S</b>ees <b>A</b>ll <b>V</b>ariance”.</div></div>`},
{t:'Pictures from the slides', s:'26–28', html:`
<div class="grid2">
<div class="mini"><b>Trend</b>: Stock Price Trend Over 5 Years (2018 ≈ 50 → 2023 ≈ 120 USD)${line(gen.trend,{w:200,h:60,dots:true})}</div>
<div class="mini"><b>Outlier (Anomaly)</b>: Anomaly Detection – red points far from the rest.</div>
<div class="mini"><b>Seasonality</b>: repeating peaks with a rising red trend line; temperature with warm seasons / cold seasons repeating (winter, spring, summer, fall).${line(gen.season,{w:200,h:60,trend:[50,78]})}</div>
<div class="mini"><b>Abrupt</b>: “Change in mean” with change points (+); abnormal ECG signal; AVG daily gas with sudden drops.${line(gen.abrupt,{w:200,h:60})}</div></div>`},
{t:'Stationary vs non-stationary', s:'29', html:`
<div class="simple"><span class="hg">Constant Variance</span> = fluctuations around the mean tend to be constant → <b>Stationary</b>.<br>Variance <b>not</b> constant → <span class="hp">non-stationary</span>.</div>
<div class="grid2"><div class="mini"><b>Stationary Series</b>${line(gen.stat,{w:220,h:70,mean:5})}</div><div class="mini"><b style="color:var(--pink)">Non-Stationary Series</b>${line(gen.nonstat,{w:220,h:70,color:'#ff5fa2'})}</div></div>
<div class="tip"><span class="e">📏</span><div><b>Variance</b> (Investopedia box): a measurement of how far each number in a data set is from the mean (average), and thus from every other number in the set.</div></div>`},
{t:'Mini-game: name that pattern!', s:'25–29', html:`<div class="vis" id="spot"></div>`,
 init(el){const qs=[['trend','Trend'],['season','Seasonality'],['abrupt','Abrupt'],['outlier','Outliers'],['nonstat','Variance (non-stationary)']];const opts=['Trend','Seasonality','Abrupt','Outliers','Variance (non-stationary)'];
  const box=el.querySelector('#spot');let i=0,sc=0;const order=[2,0,3,1,4];
  const show=()=>{if(i>=order.length){box.innerHTML=`<div class="center"><div class="score">${sc}/5</div>${sc===5?'Pattern master! 🏆':'Look again at the 5 characteristics card.'}</div>`;if(sc===5)fx.burst();return;}
   const q=qs[order[i]];box.innerHTML=line(gen[q[0]],{w:320,h:110,marks:q[0]==='outlier'?[22,45]:[]})+`<div class="fnbtns" style="justify-content:center">${opts.map(o=>`<button>${o}</button>`).join('')}</div><div id="sf" class="center"></div>`;
   box.querySelectorAll('.fnbtns button').forEach(b=>b.onclick=()=>{const ok=b.textContent===q[1];ok?(sc++,snd(true)):snd(false);box.querySelector('#sf').textContent=ok?'✅ Yes!':'❌ It was '+q[1];i++;setTimeout(show,900);});};
  show();}}
],
mem:[
{s:'Time series = data indexed/listed/graphed in time order.', x:'Time series → a collection of {data points} indexed, listed or graphed in {time order}'},
{s:'Observations taken one after another in time.', x:'A collection of {observations} made {sequentially} in time'},
{s:'Values measured at different points in time.', x:'Any data set where the values are measured at {different points in time}'},
{s:'Usually equally spaced → discrete-time data.', x:'Most commonly, a time series is a sequence taken at successive {equally spaced} points in time. Thus it is a sequence of {discrete-time} data'},
{s:'Univariate = one variable (temperature example).', x:'{Univariate} time series: observations (about {one variable}) are taken over regular periods, such as the change in {temperature} over time throughout a day.'},
{s:'Bivariate = two variables (Gas Rate & CO2 example).', x:'{Bivariate} time series: observations (about {two variables}) are taken over regular periods, such as the {Gas Rate} and {CO2 Concentration}, over time throughout a day.'},
{s:'Multivariate = more than one time-dependent variable.', x:'{Multi-variate} time series: has {more than one time-dependent variable}.'},
{s:'Why study a series’ past?', x:'Studying the past behavior of a series will help you {identify patterns} and make better {forecasts}. When plotted, many time series exhibit one or more of the following features:'},
{s:'Trend.', x:'{Trend} → Observing the average measurement values seem either to {decrease} or {increase} over time'},
{s:'Outliers.', x:'{Outliers} → Outliers can be noted when {plotted on a graph}.'},
{s:'Seasonality.', x:'{Seasonality} → {Repeating patterns} over a certain {interval}.'},
{s:'Abrupt.', x:'{Abrupt}: An {uneven change} in time series data. It reveals essential {underlying phenomena}.'},
{s:'Variance.', x:'{Variance}: It is essential to look at the time series data and see whether or not the data exhibits {constant variance} over time.'},
{s:'Constant variance = stationary.', x:'Constant Variance: which means {fluctuations around the mean} tend to be {constant}. (= {Stationary})'},
{s:'Non-constant variance = non-stationary.', x:'A series where the variance is {not constant} is said to be {non-stationary}.'}
],
mnemo:'📈 Types: <b>U-B-M</b> (1, 2, many variables). Characteristics: <b>T-O-S-A-V</b> “The Owl Sees All Variance”. <b>Stationary = steady wiggle</b> (constant variance); <b>non-stationary = wiggle changes</b>.',
code:[], calc:[],
test:[
{type:'mcq', q:'A time series with observations about TWO variables (e.g. Gas Rate and CO2 Concentration) is…', o:['Univariate','Bivariate','Multivariate','Stationary'], a:1, why:'Bivariate time series: observations about two variables.'},
{type:'mcq', q:'“Repeating patterns over a certain interval” describes…', o:['Trend','Abrupt','Seasonality','Outliers'], a:2, why:'Seasonality → repeating patterns over a certain interval.'},
{type:'mcq', q:'A series where the variance is not constant is said to be…', o:['stationary','non-stationary','univariate','seasonal'], a:1, why:'Slide 29.'},
{type:'mcq', q:'“An uneven change in time series data. It reveals essential underlying phenomena.”', o:['Abrupt','Trend','Variance','Outlier'], a:0, why:'Abrupt.'},
{type:'mcq', q:'Most commonly, a time series is a sequence taken at successive ______ points in time.', o:['random','equally spaced','increasing','missing'], a:1, why:'equally spaced → a sequence of discrete-time data.'},
{type:'word', q:'Constant variance (fluctuations around the mean tend to be constant) means the series is ______.', a:['stationary'], why:'Constant Variance time series (Stationary).'},
{type:'word', q:'A time series is a sequence of ______-time data.', a:['discrete'], why:'a sequence of discrete-time data.'},
{type:'word', q:'Which characteristic: “average measurement values seem either to decrease or increase over time”?', a:['trend'], why:'Trend.'},
{type:'exam', q:'Define a time series.', model:'Time series → a collection of data points indexed, listed or graphed in time order; a collection of observations made sequentially in time; any data set where the values are measured at different points in time. Most commonly, a time series is a sequence taken at successive equally spaced points in time. Thus it is a sequence of discrete-time data.', keys:['data points','time order','sequentially','different points in time','equally spaced','discrete-time|discrete time']},
{type:'exam', q:'List and explain the types of time series with examples.', model:'1. Univariate time series: observations (about one variable) are taken over regular periods, such as the change in temperature over time throughout a day. 2. Bivariate time series: observations (about two variables) are taken over regular periods, such as the Gas Rate and CO2 Concentration over time throughout a day. 3. Multi-variate time series: has more than one time-dependent variable.', keys:['univariate','one variable','temperature','bivariate','two variables','gas rate','co2','multi-variate|multivariate','more than one time-dependent']},
{type:'exam', q:'Explain the characteristics of time series.', model:'Studying the past behavior of a series will help you identify patterns and make better forecasts. When plotted, many time series exhibit: Trend → the average measurement values seem either to decrease or increase over time. Outliers → can be noted when plotted on a graph. Seasonality → repeating patterns over a certain interval. Abrupt: an uneven change in time series data; it reveals essential underlying phenomena. Variance: look at the data and see whether or not it exhibits constant variance over time (constant variance = stationary; not constant = non-stationary).', keys:['identify patterns','forecasts','trend','decrease or increase|increase or decrease','outliers','seasonality','repeating patterns','abrupt','uneven change','variance','constant variance']}
]});
