
/* ================= 🧩 Slide 12: "fill in the cube faces" ================= */
const CUBE_Y={2011:[[2,5,8,6],[10,6,10,4],[5,4,6,3],[7,3,3,4],[2,1,3,3],[10,4,3,10]],2012:[[3,6,9,8],[5,3,5,1],[9,4,4,4],[4,5,7,8],[2,3,6,4],[2,9,2,10]],2013:[[4,2,5,6],[6,6,4,9],[7,3,7,2],[8,9,7,1],[2,8,7,5],[2,2,1,4]]};
function cubeTables(){const R=['North','West','South','East'],Pn=['Product_1','Product_2','Product_3','Product_4','Product_5','Product_6'];
  return [2011,2012,2013].map(y=>{const t=CUBE_Y[y];const rows=t.map((r,i)=>[Pn[i],...r,'<b>'+SUM(r)+'</b>']);const ct=[0,1,2,3].map(c=>SUM(t.map(r=>r[c])));rows.push(['<b>Total</b>',...ct.map(x=>'<b>'+x+'</b>'),'<b>'+SUM(ct)+'</b>']);
    return `<div class="vis" style="margin:0 0 8px">${tbl([String(y),...R,'Total'],rows,(r,c)=>r===6||c===5)}</div>`;}).join('');}
function cubeSvg(blanks){ // blanks: true → input boxes instead of the face names
  const R=['North','West','South','East'],Pn=['Product_1','Product_2','Product_3','Product_4','Product_5','Product_6'],YS=[2011,2012,2013],Y=CUBE_Y;
  const PR=Pn.map((_,r)=>R.map((_,c)=>SUM(YS.map(y=>Y[y][r][c])))),PY=Pn.map((_,r)=>YS.map(y=>SUM(Y[y][r]))),RY=YS.map(y=>R.map((_,c)=>SUM(Y[y].map(row=>row[c]))));
  const w=50,h=32,dx=28,dy=-20,x0=110,y0=150,X1=x0+4*w,G='#a6ff4d55',O='#ff9f4366',RD='#ff5a6e66';let g='';
  const poly=(pts,f)=>`<polygon points="${pts.map(p=>p.join(',')).join(' ')}" fill="${f}" stroke="#cfd3ff" stroke-width="1.2"/>`;
  const txt=(x,y,v,sz)=>`<text x="${x}" y="${y}" font-size="${sz||13}" font-weight="800" fill="#f3f4ff" text-anchor="middle" dominant-baseline="middle">${v}</text>`;
  for(let z=0;z<3;z++)for(let c=0;c<4;c++){const yi=2-z;g+=poly([[x0+c*w+z*dx,y0+z*dy],[x0+(c+1)*w+z*dx,y0+z*dy],[x0+(c+1)*w+(z+1)*dx,y0+(z+1)*dy],[x0+c*w+(z+1)*dx,y0+(z+1)*dy]],c===0?G:z===0?O:'#262b66');g+=txt(x0+c*w+w/2+(z+0.5)*dx,y0+(z+0.5)*dy,RY[yi][c],12);}
  for(let r=0;r<6;r++)for(let c=0;c<4;c++){g+=poly([[x0+c*w,y0+r*h],[x0+(c+1)*w,y0+r*h],[x0+(c+1)*w,y0+(r+1)*h],[x0+c*w,y0+(r+1)*h]],c===0?G:r===1?RD:'#1f2350');g+=txt(x0+c*w+w/2,y0+r*h+h/2,PR[r][c]);}
  for(let r=0;r<6;r++)for(let z=0;z<3;z++){const yi=2-z;g+=poly([[X1+z*dx,y0+r*h+z*dy],[X1+(z+1)*dx,y0+r*h+(z+1)*dy],[X1+(z+1)*dx,y0+(r+1)*h+(z+1)*dy],[X1+z*dx,y0+(r+1)*h+z*dy]],z===0?O:r===1?RD:'#2a2f6a');g+=txt(X1+(z+0.5)*dx,y0+r*h+h/2+(z+0.5)*dy,PY[r][yi],12);}
  Pn.forEach((p,r)=>g+=`<text x="${x0-8}" y="${y0+r*h+h/2}" font-size="12.5" font-weight="700" fill="#cfd3ff" text-anchor="end" dominant-baseline="middle">${p}</text>`);
  R.forEach((n,c)=>g+=`<text x="${x0+c*w+w/2+3*dx}" y="${y0+3*dy-8}" font-size="12.5" font-weight="800" fill="#ffd23f" text-anchor="middle">${n}</text>`);
  YS.forEach((y,yi)=>{const z=2-yi;g+=`<text x="${x0+(z+0.5)*dx-6}" y="${y0+(z+0.5)*dy+4}" font-size="12" font-weight="800" fill="#ff5fa2" text-anchor="end">${y}</text>`;});
  // brackets from each face to its label box (like the slide)
  g+=`<path d="M${x0+3*dx} ${y0+3*dy-22} Q ${x0+3*dx+120} ${y0+3*dy-50} ${355} ${44}" fill="none" stroke="#3ee6ff" stroke-width="1.6" stroke-dasharray="4 4"/>`;
  g+=`<path d="M${X1+3*dx+8} ${y0+3*dy} L ${X1+3*dx+18} ${y0+3*dy} L ${X1+3*dx+18} ${y0+6*h+3*dy} L ${X1+3*dx+8} ${y0+6*h+3*dy} M ${X1+3*dx+18} ${263} L 405 263" fill="none" stroke="#3ee6ff" stroke-width="1.6"/>`;
  g+=`<path d="M${x0} ${y0+6*h+10} Q ${x0+2*w} ${y0+6*h+30} ${x0+4*w} ${y0+6*h+10} M ${x0+40} ${y0+6*h+22} L 120 370" fill="none" stroke="#3ee6ff" stroke-width="1.6"/>`;
  const box=(x,y,wd,k,label)=>blanks?`<foreignObject x="${x}" y="${y-2}" width="${wd}" height="32"><input xmlns="http://www.w3.org/1999/xhtml" class="ans fcell" data-k="${k}" placeholder="face ${k+1}: ?" autocomplete="off" style="width:100%;height:30px;box-sizing:border-box;padding:3px 8px;font-size:14px;font-weight:800;background:#bdf3ff;color:#0f1126;border:2px solid #3ee6ff;border-radius:6px"/></foreignObject>`
    :`<rect x="${x}" y="${y}" width="${wd}" height="26" rx="6" fill="#3ee6ff"/><text x="${x+10}" y="${y+17}" font-size="13" font-weight="800" fill="#0f1126">${label}</text>`;
  g+=box(355,30,190,0,'Region by year')+box(405,250,190,1,'Product by year')+box(20,370,200,2,'Product by region');
  g+=`<text x="568" y="210" font-size="60" font-weight="900" fill="#3ee6ff" opacity=".8">?</text>`;
  return `<svg viewBox="0 0 610 410" style="width:100%;max-width:640px;display:block;margin:auto;font-family:Nunito,sans-serif">${g}</svg>`;}
const FACE_ALTS=(a,b)=>[`${a} by ${b}`,`${a}s by ${b}`,`${a} by ${b}s`,`${a}s by ${b}s`,`${a} x ${b}`,`${a} × ${b}`,`${a}-by-${b}`,`${a} and ${b}`,`${a} per ${b}`,
  `${b} by ${a}`,`${b}s by ${a}s`,`${b} x ${a}`,`${b} × ${a}`,`${b} and ${a}`];
const SLIDE12_FACES={type:'fill',tag:'🧩 Fill in the cube faces',
  q:`<b>Given the following information, fill in the cube faces.</b> (An example of 3-dimensional data, slide 12)
  <div class="kicker" style="margin-top:10px">Table 1 · sales by year</div>${cubeTables()}
  <div class="kicker">The cube</div><div class="vis" style="margin:4px 0 6px">${cubeSvg(true)}
  <div class="center" style="margin-top:6px"><span class="chip g">green = North (all years)</span><span class="chip" style="background:#4a2a0a;border-color:var(--orange);color:var(--orange)">orange = year 2013</span><span class="chip p">red = Product_2</span></div>
  <p class="center slides">Type the name of each face in its box (top → face 1, right → face 2, front → face 3). Hint: each face shows 2 dimensions with the 3rd added up.</p></div>`,
  blanks:[FACE_ALTS('region','year'),FACE_ALTS('product','year'),FACE_ALTS('product','region')],
  answers:['Region by year','Product by year','Product by region'],
  why:'Top face = <b>Region by year</b> (e.g. 2011 → 36, 23, 33, 30 = column totals). Right face = <b>Product by year</b> (e.g. Product_1 → 21, 26, 17 = row totals). Front face = <b>Product by region</b> (the 3 years added: Product_1 North = 2 + 3 + 4 = 9).'};
(function(){const m=TOPICS[0].mem.find(x=>/^An example of 3-dimensional data/.test(x.x));if(m){m.ask=SLIDE12_FACES;m.q='Given the following information, fill in the cube faces (slide 12).';}
  TOPICS[0].test.push(SLIDE12_FACES);})();
