
/* ================= 🧭 Topic flow diagrams (shown after each topic test) =================
   Each flow = rows top→bottom; a row has 1–5 boxes side by side; `a` = label on the arrow into the row. */
const FLOWS={
dm:[
 {r:[['Data modeling for analysis','Build <b>new relationships</b> from the <b>source tables</b>','to answer <b>business questions</b> for the <b>consumer</b>']]},
 {a:'two kinds of fields',r:[['Dimensions','<b>Descriptive attributes</b>','Identify a <b>person, place, time, or thing</b>','e.g. Month, Year, Customer'],['Measures','Values that can be <b>aggregated</b>','<b>sum, min, max, average</b>','e.g. sales amount, sales quantity, stock closing price']]},
 {a:'measures are stored in',r:[['Fact table','An <b>event, transaction, or entity</b> = a <b>single row</b>','Many fields needed to identify a row → <b>surrogate key</b>','Joined to <b>dimension tables</b> → business questions in a <b>repeatable manner</b>']]},
 {a:'example (slide 5)',r:[['Dimensional model (star)','Fact: <b>Orders</b> — FK customer_id, product_id, store_id, date_id + <b>quantity, amount</b>','Dimensions: <b>Customers, Stores, Products, Dates</b>']]},
 {a:'more dimensions',r:[['2-D data (slide 11)','X = <b>Colors</b>, Y = <b>Prices</b>','Z = <b>Products</b> (points)'],['3-D data (slide 12)','<b>Product × Region × Year</b> → a <b>cube</b>','Faces: Region by year · Product by year · Product by region']]}],
keys:[
 {r:[['Primary key','A <b>minimal set of attributes</b> (columns)','Uniquely identifies <b>tuples</b> (rows)','A primary key is a <b>candidate key</b>']]},
 {a:'two ways to get one',r:[['Natural key','Defined <b>naturally</b> — <b>no additional column</b>','Already available in the table (username, email)','e.g. <b>Student_ID, Product_ID</b>'],['Surrogate key','A <b>made-up</b> primary key = a <b>column added</b>','Used when there are <b>no columns</b> for a natural primary key','<b>Unique</b> because we create it · e.g. <b>auto-increment Product_Key, Order_Key</b>','Non-natural · a surrogate key <b>is a primary key</b>']]}],
cube:[
 {r:[['Cube model','<b>Location</b> (cities) × <b>Time</b> (quarters) × <b>Items</b>','Delhi, Kolkata, Istanbul, Karachi · Q1–Q4 · Car, Bus, Train, Plane']]},
 {a:'5 operations',r:[['Roll-up','“<b>consolidation</b>” / “<b>aggregation</b>”','e.g. on location: <b>cities → countries</b>'],['Drill-down','Data <b>fragmented into smaller parts</b>','The <b>opposite</b> of roll-up','e.g. on time: <b>quarters → months</b>']]},
 {r:[['Slice','<b>One dimension</b> selected → new <b>sub-cube</b>','e.g. time = “Q1”'],['Dice','Like slice, but <b>2 or more dimensions</b> → sub-cube'],['Pivot','<b>Rotate the data axes</b>','→ a <b>substitute presentation</b>']]},
 {a:'where cubes are used',r:[['SSAS (SQL Server Analysis Services)','<b>Data Warehouse → ETL → Process → SSAS cube</b>','→ SSRS reports · Excel pivoting · Report model','→ User group · Ad hoc reports','SSAS = SQL Server Analysis Services'],['Spend analysis','Who purchases → departments / cost center','What → goods / services · From whom → suppliers','How much paid → amount / prices · When → time','How much purchased → volume / quantity']]},
 {a:'summary',r:[['Data Warehouse summary','Example of <b>Dimensional Modeling</b>','Importance of the <b>DATE dimension</b>','→ <b>Seasonality analysis</b> (heating costs rise in winter, fall in summer, recur yearly) · <b>Time series applications</b>']]}],
ts:[
 {r:[['Time series','Data points <b>indexed, listed or graphed in time order</b>','Observations made <b>sequentially</b> · measured at <b>different points in time</b>','Usually <b>equally spaced</b> → <b>discrete-time</b> data']]},
 {a:'3 types',r:[['Univariate','<b>One variable</b>','e.g. temperature over a day'],['Bivariate','<b>Two variables</b>','e.g. Gas Rate & CO2 Concentration'],['Multivariate','<b>More than one time-dependent variable</b>']]},
 {a:'study the past → identify patterns → better forecasts',r:[['Trend','Averages <b>increase or decrease</b> over time'],['Outliers','Noted when <b>plotted on a graph</b>'],['Seasonality','<b>Repeating patterns</b> over a certain interval'],['Abrupt','An <b>uneven change</b> → reveals underlying phenomena'],['Variance','Is there <b>constant variance</b> over time?']]},
 {a:'variance decides',r:[['Stationary','<b>Constant variance</b>','Fluctuations around the mean stay constant'],['Non-stationary','Variance <b>not constant</b>']]}],
dt:[
 {r:[['OPSD dataset','Open Power Systems Data (Germany) · <b>daily, in GWh</b>','Date, Consumption, Wind, Solar, Wind+Solar','After read_csv: Date is <b>object</b> (text)']]},
 {a:'tools for dates & times',r:[['Python datetime','4 objects: <b>time, date, datetime, timedelta</b>','<b>Microsecond</b> precision'],['NumPy','One <b>datetime64</b> object (hours → <b>attoseconds</b>)','<b>timedelta64</b>: + future, − past','date2 − date1 → <b>5 days</b>'],['Pandas','<b>Timestamp</b> = efficient storage + vectorized interface of numpy.datetime64','<b>to_datetime()</b> → Timestamps from strings (a list → DatetimeIndex)']]},
 {a:'parse the Date column',r:[['Two ways','<code>pd.to_datetime(df_power[\'Date\'])</code>','or <code>read_csv(…, parse_dates=[\'Date\'])</code>','→ Date becomes <b>datetime64[ns]</b>']]}],
tv:[
 {r:[['Timestamp parts','<code>day_name()</code> Wednesday · <code>month_name()</code> December','<code>.year</code> 2017 · <code>.month</code> 12 · <code>.day</code> 27']]},
 {a:'then',r:[['Make Date the index','<code>df_power = df_power.set_index(\'Date\')</code>']]},
 {a:'then',r:[['Add date columns','<code>index.year</code> · <code>index.month</code> · <code>index.day</code> · <code>index.week</code>','→ Year, Month, Day, WeekNo']]},
 {a:'then',r:[['Select by date','<code>df_power[\'2015\']</code> → only 2015','<code>.loc[\'2016-12\', \'Consumption\']</code>','<code>.loc[\'2016-12-23\':\'2016-12-30\']</code> (both ends included)']]},
 {a:'then',r:[['Visualize','<code>.plot(linewidth=0.5)</code> — whole series','<code>subplots=True</code>, <code>marker=\'.\'</code>, <code>alpha=0.5</code>, <code>linestyle=\'None\'</code>','<code>ax.set_ylabel(\'Daily Totals (GWh)\')</code>']]}],
rs:[
 {r:[['Resampling','Change the <b>frequency</b> of the observations','To a <b>higher</b> or <b>lower</b> frequency']]},
 {a:'two directions',r:[['Downsampling (lower)','Usually an <b>aggregation</b> → <b>Roll Up</b>','e.g. monthly sales totals from daily data','<code>resample(\'W\').mean()</code> → (4383, 8) → <b>(627, 4)</b>'],['Upsampling (higher)','<b>Less common</b> · <b>interpolation</b> → <b>Drill down</b>','e.g. hourly weather → 10-minute intervals']]},
 {a:'another transformation',r:[['Rolling window','Split into <b>time windows</b>, aggregate each with a <b>function</b>','<code>rolling(7, center=True).mean()</code> → label at the <b>midpoint</b>','First value on <b>2006-01-04</b> (midpoint of the first window)']]},
 {a:'compare',r:[['Plot together','Daily · Weekly Mean Resample · 7-d Rolling Mean','→ the differences between <b>rolling mean</b> and <b>resampling</b>']]}],
pil:[
 {r:[['Load an image','PNG / JPEG → <code>Image.open()</code> on the <b>Image class</b>','→ <b>Image object</b>: pixel data + details','format JPEG · mode RGB · size (640, 360)']]},
 {a:'PIL (Python Imaging Library) operations',r:[['convert()','Change the <b>mode</b> · <code>convert(\'L\')</code>','1, L, P, RGB, RGBA, CMYK, YCbCr'],['thumbnail()','Tuple → fits <b>within</b> it','Width & height <b>equal or smaller</b>'],['crop()','4-tuple <b>(left, upper, right, lower)</b>','(0, 0) = <b>upper left</b>']]},
 {r:[['rotate()','<b>Counterclockwise</b> angles · <code>rotate(20)</code>'],['paste()','At coordinates (left, upper, right, lower)'],['resize()','Tuple with the <b>new size</b> · <code>resize((256,256))</code>']]},
 {a:'finally',r:[['save()','<code>image.save(\'opera_house.png\', format=\'PNG\')</code>','Open again → format = PNG']]}],
ml:[
 {r:[['Images for ML','ML algorithms use images as <b>NumPy arrays of pixel data</b>']]},
 {a:'Matplotlib',r:[['imread()','Loads the image as an <b>array of pixels</b>','shape = <b>(360, 640, 3)</b> = (height, width, channels)'],['imshow()','<b>Displays</b> an array of pixels as an image']]},
 {a:'work with channels',r:[['R, G, B channels','0 = R · 1 = G · 2 = B — set the others to 0','<code>np.concatenate((im_R, im_G, im_B), axis=1)</code>','<code>Image.fromarray()</code> → back to an image']]},
 {a:'what the computer sees',r:[['Image classification','The computer sees <b>numbers</b>','→ 82% cat, 15% dog, 2% hat, 1% mug']]},
 {a:'two approaches',r:[['Machine Learning','Input → <b>Feature Extraction</b> → <b>Classification</b> → Output'],['Deep Learning','Input → <b>Feature Extraction + Classification</b> → Output']]},
 {a:'ANN example',r:[['Visual character recognition','Letter A → <b>6X8 = 48</b> digital cells (black or white)','Black = <b>+1</b>, white = <b>0</b> → <b>binary image matrix</b>']]}],
txt:[
 {r:[['Text data in Pandas','A set of <b>string functions</b> → <code>.str.function()</code>']]},
 {a:'the functions',r:[['Case','<code>lower()</code> · <code>upper()</code> · <code>swapcase</code>'],['Check → Boolean','<code>contains()</code> · <code>islower()</code> · <code>isupper()</code> · <code>isnumeric()</code>'],['Search','<code>find()</code> → first position','<code>findall()</code> → list of all'],['Change & measure','<code>split(\' \')</code> · <code>replace(a,b)</code>','<code>cat(sep=\' \')</code> · <code>len()</code>']]},
 {a:'examples',r:[['Series','Tom, William Rick, John, Alber@t, NaN, 1234, SteveSmith','<code>cat(sep=\'_\')</code> skips NaN · only 1234 is numeric'],['Sentences','<code>findall(\'am\')</code> · <code>contains(\'appointment\')</code>','<code>split()</code> → <code>.str.len()</code> tokens']]},
 {a:'text classification task',r:[['Pipeline','Documents & Categories (<b>Labels</b>) → <b>ML algorithm</b> (model training)','→ <b>Publish model</b> → <b>Trained model</b> (model serving)','New documents → <b>Text categories</b>']]},
 {a:'two kinds',r:[['Binary','Emails → classifier → <b>inbox</b> or <b>spam folder</b>'],['Multi-class','Documents → classification system → <b>Art, Business, Culture, Entertainment</b>']]}]
};
function flowHTML(t){const F=FLOWS[t.id];if(!F)return '<p>No diagram.</p>';let d=0;
  return `<div class="flowd">${F.map((row,ri)=>`${ri?`<div class="fd-arrow" style="--d:${(d++)*0.12}s"><span>${row.a||''}</span></div>`:''}<div class="fd-row" style="--n:${row.r.length}">${row.r.map(b=>`<div class="fd-box" style="--c:${t.color};--d:${(d++)*0.12}s"><b class="fd-t">${b[0]}</b>${b.slice(1).map(x=>`<div class="fd-p">${x}</div>`).join('')}</div>`).join('')}</div>`).join('')}</div>`;}
function flowStep(){const t=CUR.t,p=P(t.id);mark('flow',0);if(!p.flow){p.flow=1;addXP(15,'🧭 Topic reviewed');save();}
  const nx=CUR.i<ALL.length-1?CUR.i+1:null;
  shell('flow',`<div class="card"><div class="kicker">🧭 Review · how Topic ${CUR.i+1} fits together</div><h3>${t.title}: flow diagram</h3>
  <p class="slides">Read it top to bottom. Each box holds the exam key phrases in bold. Try to explain each box out loud.</p>${flowHTML(t)}
  <div class="row" style="justify-content:center;margin-top:16px"><button class="btn ghost" onclick="go2('test',0)">⚔️ Retake test</button>${missCount()?`<button class="btn gold" onclick="missStart()">📕 Review mistakes (${missCount()})</button>`:''}${nx!==null?`<button class="btn lime" onclick="openTopic(${nx})">Next: ${ALL[nx].boss?'Final Boss 👑':'Topic '+(nx+1)} ▶</button>`:''}<button class="btn" onclick="go('map')">🗺️ Map</button></div></div>`);}

/* ================= 📕 Mistake bank ================= */
function missBank(){return S.miss||(S.miss={});}
function missCount(){return Object.keys(missBank()).length;}
function qSnap(q){const o={};['type','tag','q','o','a','why','keys','model','tol','alts','topic','grid','blanks','answers','groups','extra'].forEach(k=>{if(q[k]!==undefined)o[k]=q[k];});return o;}
function missRecord(q,ok,topicIdx){if(q.qid)topicIdx=+q.qid.slice(1).split('_')[0];const b=missBank();const id=q.qid||q._mid||(q._mid='A'+Date.now().toString(36)+Math.random().toString(36).slice(2,6));
  if(ok){if(b[id]){delete b[id];save();}return;}
  b[id]=q.qid?{qid:q.qid,ti:topicIdx,t:Date.now()}:{snap:qSnap(q),ti:(q.topic||1)-1,t:Date.now()};save();}
function missResolve(id,e){if(e.qid){const [ti,j]=e.qid.slice(1).split('_').map(Number);const q=TOPICS[ti]&&TOPICS[ti].test[j];return q&&q.qid===e.qid?q:null;}return Object.assign({},e.snap,{_mid:id});}
let MZ=[],MZK=0,MZS=0,MZRES=[];
function missStart(){clearTimers();VIEW='miss';CUR=null;const b=missBank();
  MZ=Object.entries(b).sort((x,y)=>(x[1].ti-y[1].ti)||(x[1].t-y[1].t)).map(([id,e])=>{const q=missResolve(id,e);return q?{id,q,ti:e.ti}:null;}).filter(Boolean);
  Object.keys(b).forEach(id=>{if(!MZ.find(m=>m.id===id))delete b[id];});save();
  MZK=0;MZS=0;MZRES=[];
  if(!MZ.length){missShell(`<div class="card center"><div class="kicker">📕 Mistake Review</div><h3>No mistakes saved 🎉</h3><p class="simple">Every question you get wrong — or press “I don't know” on — is collected here so you can try it again.</p><button class="btn" onclick="go('map')">🗺️ Map</button></div>`);return;}
  missQ();}
function missShell(inner){app.innerHTML=`<div class="thead"><div class="temoji" style="border-color:#ff5a6e">📕</div><div><small>Questions you got wrong or didn't know · all topics</small><h2>Mistake Review</h2></div></div>${mascot()}<div id="stage">${inner}</div>`;window.scrollTo({top:0,behavior:'smooth'});return document.getElementById('stage');}
function missBack(){if(MZK>0){MZK--;MZRES.length=MZK;MZS=MZRES.filter(Boolean).length;missQ();}}
function missQ(){if(MZK>=MZ.length)return missEnd();const m=MZ[MZK],T=TOPICS[m.ti]||TOPICS[0];
  const stg=missShell(`<div class="meter"><i style="width:${MZK/MZ.length*100}%"></i></div><div id="tq"></div><div class="row" style="margin-top:12px"><button class="btn ghost sm" onclick="missBack()" ${MZK===0?'disabled':''}>◀ Previous question</button></div>`);
  askQ(m.q,stg.querySelector('#tq'),ok=>{MZRES[MZK]=ok;MZS=MZRES.filter(Boolean).length;missRecord(m.q,ok,m.ti);MZK++;missQ();},`📕 Mistake ${MZK+1} of ${MZ.length} · fixed ${MZS} · <span style="color:${T.color}">${T.emoji} Topic ${m.ti+1}</span>`);}
function missEnd(){const left=missCount();if(MZS)fx.burst(120);addXP(MZS*10,'📕 Mistakes fixed');
  missShell(`<div class="card result"><div class="kicker">Mistake Review result</div><div class="score">${MZS} / ${MZ.length} fixed</div>
  <p class="simple">${left?`${left} question${left>1?'s are':' is'} still in your mistake list — they'll come back next time.`:'Your mistake list is empty. Every one fixed! 🏆'}</p>
  <div class="row" style="justify-content:center">${left?`<button class="btn gold" onclick="missStart()">🔁 Try the ${left} again</button>`:''}<button class="btn pink" onclick="arenaIntro()">🎲 New-Data Arena</button><button class="btn" onclick="go('map')">🗺️ Map</button></div></div>`);}
