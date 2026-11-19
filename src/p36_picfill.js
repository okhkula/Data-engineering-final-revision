/* ================= 🖼️ Fill-in-the-picture questions =================
   The original slide picture with typing boxes placed exactly over the labels
   (like blacking them out). Uses the engine's 'fill' type (.fcell inputs, q.blanks). */
function picFill(src,W,H,boxes,covers,off){off=off||0;
  const pc=(v,t)=>(v/t*100).toFixed(2)+'%';
  return `<div class="pf" style="position:relative;max-width:${Math.max(W,560)}px;margin:auto"><img src="img/${src}.jpg" alt="slide picture" style="width:100%;display:block;border-radius:8px;background:#fff">
  ${(covers||[]).map(c=>`<div style="position:absolute;left:${pc(c[0],W)};top:${pc(c[1],H)};width:${pc(c[2],W)};height:${pc(c[3],H)};background:#fff"></div>`).join('')}
  ${boxes.map((b,k)=>`<input class="fcell pfi" data-k="${k+off}" placeholder="${k+off+1}" autocomplete="off" style="left:${pc(b[0],W)};top:${pc(b[1],H)};width:${pc(b[2],W)};height:${pc(b[3],H)}">`).join('')}</div>`;}
const PF_HINT='<p class="center slides">Type the hidden word(s) in each box (spelling mistakes and small wording differences are OK).</p>';

/* ---- slide 13 · Cube Model: redrawn cube (the slide picture is tiny) ---- */
function cubeModelSvg(){
  const w=62,h=44,dx=22,dy=-16,x0=200,y0=150;let g='';
  const poly=(p,f)=>`<polygon points="${p.map(q=>q.join(',')).join(' ')}" fill="${f}" stroke="#333" stroke-width="1.3"/>`;
  for(let z=0;z<4;z++)for(let c=0;c<4;c++)g+=poly([[x0+c*w+z*dx,y0+z*dy],[x0+(c+1)*w+z*dx,y0+z*dy],[x0+(c+1)*w+(z+1)*dx,y0+(z+1)*dy],[x0+c*w+(z+1)*dx,y0+(z+1)*dy]],'#e6e6e6');
  for(let r=0;r<4;r++)for(let c=0;c<4;c++)g+=poly([[x0+c*w,y0+r*h],[x0+(c+1)*w,y0+r*h],[x0+(c+1)*w,y0+(r+1)*h],[x0+c*w,y0+(r+1)*h]],'#fff');
  const X1=x0+4*w;for(let r=0;r<4;r++)for(let z=0;z<4;z++)g+=poly([[X1+z*dx,y0+r*h+z*dy],[X1+(z+1)*dx,y0+r*h+(z+1)*dy],[X1+(z+1)*dx,y0+(r+1)*h+(z+1)*dy],[X1+z*dx,y0+(r+1)*h+z*dy]],'#f4f4f4');
  const T=(x,y,s,a,extra)=>`<text x="${x}" y="${y}" font-size="15" fill="#222" text-anchor="${a||'end'}" ${extra||''}>${s}</text>`;
  ['Delhi','Kolkata','Istanbul','Karachi'].forEach((s,z)=>g+=T(x0-6+(z+0.5)*dx,y0+(z+0.5)*dy+4,s));
  ['Q1','Q2','Q3','Q4'].forEach((s,r)=>g+=T(x0-14,y0+r*h+h/2+5,s));
  ['Car','Bus','Train','Plane'].forEach((s,c)=>{const x=x0+c*w+w/2+5,y=y0+4*h+12;g+=T(x,y,s,'end',`transform="rotate(-90 ${x} ${y})"`);});
  g+=`<path d="M60 ${y0+3*h} V ${y0+40}" stroke="#222" stroke-width="2" marker-end="url(#ar)"/><path d="M70 ${y0-10} L 150 ${y0-80}" stroke="#222" stroke-width="2" marker-end="url(#ar)"/><path d="M${x0+20} ${y0+4*h+92} H ${x0+4*w+10}" stroke="#222" stroke-width="2" marker-end="url(#ar)"/>`;
  const G=(x,y,s)=>`<text x="${x}" y="${y}" font-size="15" font-weight="800" fill="#1a9c2e" text-anchor="middle">${s}</text>`;
  const box=(x,y,k)=>`<foreignObject x="${x}" y="${y}" width="120" height="30"><input xmlns="http://www.w3.org/1999/xhtml" class="ans fcell" data-k="${k}" placeholder="${k+1}: ?" autocomplete="off" style="width:100%;height:28px;box-sizing:border-box;padding:2px 8px;font-size:14px;font-weight:800;background:#111;color:#fff;border:2px solid #3ee6ff;border-radius:8px"/></foreignObject>`;
  g+=box(2,y0-140,0)+G(62,y0-90,'(Cities)')+box(2,y0+3*h+4,1)+G(62,y0+3*h+52,'(Quarters)')+box(x0-70,y0+4*h+62,2)+G(x0-10,y0+4*h+110,'(Vehicle)');
  return `<svg viewBox="0 0 ${X1+4*dx+30} ${y0+4*h+122}" style="width:100%;max-width:560px;display:block;margin:auto;background:#fff;border-radius:10px;font-family:Arial,sans-serif"><defs><marker id="ar" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#222"/></marker></defs>${g}</svg>`;}

const PICFILL={
 cube:{type:'fill',tag:'🖼️ Fill in the diagram',
  q:`<b>Fill in the 3 dimensions of the Cube Model</b> (slide 13).<div class="vis" style="margin-top:8px">${cubeModelSvg()}${PF_HINT}</div>`,
  blanks:[['location','locations','place','places'],['time','times'],['item','items']],
  answers:['Location','Time','Items'],
  why:'Cube Model: <b>Location</b> (Cities: Delhi, Kolkata, Istanbul, Karachi) × <b>Time</b> (Quarters: Q1–Q4) × <b>Items</b> (Vehicle: Car, Bus, Train, Plane).'},
 ssas:{type:'fill',tag:'🖼️ Fill in the diagram',
  q:`<b>Fill in the SSAS (SQL Server Analysis Services) diagram</b> (slide 21).<div class="vis" style="margin-top:8px">${picFill('s21_1',736,285,[[6,160,80,40],[96,123,44,20],[243,88,62,18],[488,52,82,20],[638,262,90,22]])}${PF_HINT}</div>`,
  blanks:[['data warehouse','datawarehouse','warehouse','dw'],['etl','extract transform load'],['ssas cube','ssas','cube','olap cube'],['ssrs reports','ssrs report','ssrs'],['ad hoc reports','adhoc reports','ad-hoc reports','ad hoc report','adhoc report','ad hoc']],
  answers:['Data Warehouse','ETL','SSAS Cube','SSRS Reports','Ad Hoc Reports'],
  why:'SSAS (SQL Server Analysis Services): <b>Data Warehouse</b> → <b>ETL</b> → Process → <b>SSAS Cube</b> (dimensions: Stores, Sales Person, Products, Customers, Buckets, Time, Calendar) → <b>SSRS Reports</b> / Excel Pivoting → User Group (Operators, Administrator); Report Model → <b>Ad Hoc Reports</b>.'},
 mldl:{type:'fill',tag:'🖼️ Fill in the diagram',
  q:`<b>Fill in the ML vs. DL diagram</b> (slide 64).<div class="vis" style="margin-top:8px">${picFill('s64_1',624,396,[[150,170,112,20],[362,170,90,20],[228,348,196,20]],[[0,0,624,24],[0,370,624,26]])}${PF_HINT}</div>`,
  blanks:[['feature extraction','extraction of features','features extraction'],['classification','classifier','classify'],['feature extraction + classification','feature extraction and classification','feature extraction & classification','feature extraction classification','feature extraction+classification']],
  answers:['Feature Extraction','Classification','Feature Extraction + Classification'],
  why:'Machine Learning: Input image → <b>Feature Extraction</b> → <b>Classification</b> → Output (Person or Not). Deep Learning: Input image → <b>Feature Extraction + Classification</b> (one network) → Output.'},
 txtcls:{type:'fill',tag:'🖼️ Fill in the diagram',
  q:`<b>Fill in the Text Classification Task diagram</b> (slide 69).<div class="vis" style="margin-top:8px">${picFill('s69_1',1000,554,[[90,428,82,26],[352,232,216,104],[612,264,122,24],[722,158,104,44],[768,340,128,26],[754,464,156,54]])}${PF_HINT}</div>`,
  blanks:[['labels','label'],['machine learning algorithm','ml algorithm','machine learning algorithms','learning algorithm'],['publish model','publishing model','publish the model'],['model serving','serving model','model serve'],['new documents','new document','new docs'],['text categories','text category','categories']],
  answers:['Labels','Machine Learning Algorithm','Publish Model','Model Serving','New Documents','Text Categories'],
  why:'Documents & Categories (<b>Labels</b>) → <b>Machine Learning Algorithm</b> (Model Training) → <b>Publish Model</b> → Trained Model (<b>Model Serving</b>) ← <b>New Documents</b> → <b>Text Categories</b>.'},
 binary:{type:'fill',tag:'🖼️ Fill in the diagrams',
  q:`<b>Fill in the Binary and Multi-Class Text Classification diagrams</b> (slides 70, 71).<div class="vis" style="margin-top:8px"><div class="kicker">Binary Text Classification</div>${picFill('s70_1',1000,500,[[340,226,200,40],[730,74,130,36],[730,292,220,36]])}
  <div class="kicker" style="margin-top:12px">Multi-Class Text Classification</div>${picFill('s71_1',886,436,[[312,158,162,56]],null,3)}${PF_HINT}</div>`,
  blanks:[['classifier','classifiers','classification'],['inbox','in box','inbox folder'],['spam folder','spam','junk folder','spam box'],['classification system','classification systems','classifier','classification']],
  answers:['CLASSIFIER','INBOX','SPAM FOLDER','Classification System'],
  why:'Binary: emails → <b>CLASSIFIER</b> → <b>INBOX</b> or <b>SPAM FOLDER</b> (2 classes). Multi-class: Documents data set → <b>Classification System</b> → Art, Business, Culture, Entertainment — “A simple example algorithm framework for text categorization.”'}
};
(function(){
  const at=(ti,re,key,qtext)=>{const m=TOPICS[ti].mem.find(x=>re.test(x.x));if(m){m.ask=PICFILL[key];m.q=qtext;}TOPICS[ti].test.push(PICFILL[key]);};
  at(2,/^Cube Model: \{Location\}/,'cube','Fill in the 3 dimensions of the Cube Model (slide 13).');
  at(2,/^\{Data Warehouse\} → \{ETL\}/,'ssas','Fill in the SSAS (SQL Server Analysis Services) diagram (slide 21).');
  at(8,/^Machine Learning: Input image/,'mldl','Fill in the ML vs. DL diagram (slide 64).');
  at(9,/^Documents & Categories/,'txtcls','Fill in the Text Classification Task diagram (slide 69).');
  at(9,/^Binary: emails/,'binary','Fill in the Binary and Multi-Class Text Classification diagrams (slides 70, 71).');
})();
