
/* ================= 🎲 NEW-DATA ARENA =================
   Every question is generated fresh each round: new numbers, new data,
   new scenarios — same methods as the chapter. */
const RI=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const PICK=a=>a[Math.floor(Math.random()*a.length)];
const SHUF=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const SUM=a=>a.reduce((x,y)=>x+y,0);
const pad2=n=>String(n).padStart(2,'0');
const DAYN=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const MONN=['January','February','March','April','May','June','July','August','September','October','November','December'];
const ymd=d=>`${d.getUTCFullYear()}-${pad2(d.getUTCMonth()+1)}-${pad2(d.getUTCDate())}`;
const rdate=(y0=2000,y1=2025)=>new Date(Date.UTC(RI(y0,y1),RI(0,11),RI(1,28)));
const addDays=(d,n)=>new Date(d.getTime()+n*86400000);
const codeBox=src=>`<pre class="code">${hl(src)}</pre>`;
const fmt=x=>+(+x).toFixed(4);
// options builder: correct + distractors, unique, shuffled
function opts(correct,distract){const all=[correct,...distract.filter(d=>String(d)!==String(correct))];const u=[...new Set(all.map(String))].slice(0,4);const o=SHUF(u);return {o,a:o.indexOf(String(correct))};}
function MCQ(topic,q,correct,distract,why){const x=opts(correct,distract);return {type:'mcq',tag:q.includes('<pre')?'💻 Predict the output':'🔘 New example',topic,q,o:x.o,a:x.a,why};}
function CALC(topic,q,a,why,tol){return {type:'calc',tag:q.includes('<pre')?'💻🧮 Predict the output (number)':'🧮 Calculation · new data',topic,q,a,why,tol:tol||0.01};}
function OUT(topic,q,answers,why){return {type:'word',tag:'💻 Predict the output',topic,q,a:answers,why};}

const ARENA_GENS=[
/* ---------- Topic 1: dimensions, measures, facts ---------- */
()=>{const sc=PICK([
  ['a hospital',['patient_name','ward','doctor','visit_date'],['bill_amount','days_stayed']],
  ['a gym',['member_city','trainer','class_type','month'],['minutes_trained','fee_paid']],
  ['an online shop',['customer_country','product_category','order_date','courier'],['order_total','items_bought']],
  ['a school',['student_name','grade_level','teacher','semester'],['exam_score','absences']],
  ['an airline',['departure_city','aircraft_type','flight_date','crew_id'],['ticket_price','passengers']]]);
 const m=PICK(sc[2]);return MCQ(1,`In a data model for <b>${sc[0]}</b>, which field is a <b>measure</b>?`,m,SHUF(sc[1]).slice(0,3),
  `<b>${m}</b> is a number you can aggregate (sum, min, max, average) → measure. The others describe a person, place, time or thing → dimensions.`);},
()=>{const n=RI(4,6),lab=SHUF(['Store A','Store B','Store C','Store D','Store E','Store F']).slice(0,n),v=lab.map(()=>RI(5,60)*5);const kind=PICK(['SUM','AVERAGE','MAX','MIN']);
 const ans=kind==='SUM'?SUM(v):kind==='AVERAGE'?SUM(v)/n:kind==='MAX'?Math.max(...v):Math.min(...v);
 return CALC(1,`Measure = <b>sales amount</b> (in thousands), dimension = <b>store</b>. Calculate the <b>${kind}</b> of the measure.<div class="vis" style="margin-top:8px">${tbl(['Store','Sales amount'],lab.map((l,i)=>[l,v[i]]))}</div>`,ans,
  kind==='SUM'?`${v.join(' + ')} = <b>${ans}</b>`:kind==='AVERAGE'?`(${v.join(' + ')}) ÷ ${n} = ${SUM(v)} ÷ ${n} = <b>${fmt(ans)}</b>`:`${kind} of ${v.join(', ')} = <b>${ans}</b>`);},
()=>{const P=['Phone','Laptop','Tablet'],R=['North','South','East','West'],T=P.map(()=>R.map(()=>RI(1,12)));const y=RI(2015,2024);const mode=PICK(['grand','row','col']);
 const pi=RI(0,2),ri=RI(0,3);const ans=mode==='grand'?SUM(T.flat()):mode==='row'?SUM(T[pi]):SUM(T.map(r=>r[ri]));
 const ask=mode==='grand'?`the <b>${y} grand total</b> (all products, all regions)`:mode==='row'?`the <b>${y} total for ${P[pi]}</b> (all regions)`:`the <b>${y} total for the ${R[ri]} region</b> (all products)`;
 return CALC(1,`Using this 3-D data slice for <b>${y}</b>, calculate ${ask}.<div class="vis" style="margin-top:8px">${tbl([String(y),...R],P.map((p,i)=>[p,...T[i]]))}</div>`,ans,
  mode==='grand'?`Add every cell: ${T.map(r=>SUM(r)).join(' + ')} = <b>${ans}</b>`:mode==='row'?`${T[pi].join(' + ')} = <b>${ans}</b>`:`${T.map(r=>r[ri]).join(' + ')} = <b>${ans}</b>`);},
()=>{const ys=[RI(2016,2019)];ys.push(ys[0]+1);const v=ys.map(()=>RI(1,15));const p=PICK(['Product_A','Product_B','Product_C']),r=PICK(['North','South','East','West']);
 return CALC(1,`A cube has dimensions Product × Region × Year. ${p} sold <b>${v[0]}</b> in ${r} in ${ys[0]} and <b>${v[1]}</b> in ${r} in ${ys[1]}. On the <b>Product by region</b> face (years summed), what value is in the cell ${p} / ${r}?`,SUM(v),
  `Product by region = sum over the years: ${v[0]} + ${v[1]} = <b>${SUM(v)}</b>.`);},
/* ---------- Topic 2: keys ---------- */
()=>{const nat=[['ISBN in a books table','natural'],['passport_no in a travellers table','natural'],['email in a users table','natural'],['Employee_ID already printed on staff cards','natural'],['VIN (vehicle number) in a cars table','natural']];
 const sur=[['auto-increment Visit_Key added to a clinic table','surrogate'],['Sale_Key created because no column is unique','surrogate'],['a made-up Row_Key column added to a log table','surrogate'],['auto-increment Booking_Key','surrogate']];
 const it=PICK([...nat,...sur]);return MCQ(2,`New example: <b>${it[0]}</b>. What kind of key is this?`,it[1]==='natural'?'Natural key':'Surrogate key',['Natural key','Surrogate key','Foreign key','Measure'],
  it[1]==='natural'?'It already exists in the data and identifies each row uniquely → natural key.':'It is a made-up column added to the table because no natural column identifies rows → surrogate key.');},
/* ---------- Topic 3: cube operations ---------- */
()=>{const C=[['Paris','Lyon','France'],['Rome','Milan','Italy'],['Dubai','Sharjah','UAE'],['Osaka','Kyoto','Japan']];const two=SHUF(C).slice(0,2);const v=two.map(()=>[RI(10,90)*5,RI(10,90)*5]);const k=RI(0,1);
 return CALC(3,`Roll-up on location (from cities to countries). Q1 sales: ${two.map((c,i)=>`${c[0]} = ${v[i][0]}, ${c[1]} = ${v[i][1]}`).join('; ')}. What is the rolled-up value for <b>${two[k][2]}</b>?`,SUM(v[k]),
  `Roll-up adds the cities of the country: ${v[k][0]} + ${v[k][1]} = <b>${SUM(v[k])}</b>.`);},
()=>{const q=RI(30,90)*10,m1=RI(5,q/10-5)*10,m2=RI(1,Math.max(1,(q-m1)/10-1))*10;const m3=q-m1-m2;const Q=PICK([['Q1','Jan','Feb','Mar'],['Q2','Apr','May','Jun'],['Q3','Jul','Aug','Sep'],['Q4','Oct','Nov','Dec']]);
 return CALC(3,`Drill-down on time (from quarters to months). ${Q[0]} = <b>${q}</b>. After drilling down, ${Q[1]} = ${m1} and ${Q[2]} = ${m2}. What is <b>${Q[3]}</b>?`,m3,`The months must add back up to the quarter: ${q} − ${m1} − ${m2} = <b>${m3}</b>.`);},
()=>{const a=RI(3,8),b=RI(2,6),c=RI(2,6);const kind=PICK(['full','slice','dice']);const da=RI(2,a-1),db=RI(2,b),dc=RI(1,c);
 const ans=kind==='full'?a*b*c:kind==='slice'?a*c:da*db*dc;
 return CALC(3,`A cube has <b>${a}</b> cities × <b>${b}</b> quarters × <b>${c}</b> items. ${kind==='full'?'How many cells does the full cube have?':kind==='slice'?'After a <b>slice</b> on time = one quarter, how many cells remain?':`After a <b>dice</b> keeping ${da} cities, ${db} quarters and ${dc} items, how many cells remain?`}`,ans,
  kind==='full'?`${a} × ${b} × ${c} = <b>${ans}</b>`:kind==='slice'?`Time is fixed to 1 quarter: ${a} × 1 × ${c} = <b>${ans}</b>`:`${da} × ${db} × ${dc} = <b>${ans}</b>`);},
()=>{const it=PICK([['Show the same sales table with products as rows instead of columns.','Pivot'],['Go from yearly totals to monthly values.','Drill-down'],['Combine branch figures into one figure per country.','Roll-up'],['Keep only data where month = "March".','Slice'],['Keep only (region = "East" or "West") and (year = 2022 or 2023) and (item = "TV").','Dice'],['Go from days up to weeks by summing.','Roll-up'],['Fix product = "Bus" and look at cities × quarters.','Slice']]);
 return MCQ(3,`New scenario: <i>${it[0]}</i><br>Which cube operation is this?`,it[1],['Roll-up','Drill-down','Slice','Dice','Pivot'],
  {Pivot:'Pivot rotates the data axes → substitute presentation.','Drill-down':'Drill-down fragments data into smaller parts.','Roll-up':'Roll-up = consolidation / aggregation.',Slice:'Slice: ONE dimension is selected → sub-cube.',Dice:'Dice: 2 or more dimensions are selected → sub-cube.'}[it[1]]);},
/* ---------- Topic 4: time series ---------- */
()=>{const it=PICK([['A smartwatch records heart rate every minute.','Univariate'],['A weather station records temperature AND humidity every hour.','Bivariate'],['A factory sensor logs pressure, temperature, vibration and speed every second.','Multivariate'],['Daily closing price of one stock.','Univariate'],['Hourly electricity price and electricity demand.','Bivariate']]);
 return MCQ(4,`New example: <i>${it[0]}</i><br>What type of time series is this?`,it[1],['Univariate','Bivariate','Multivariate','Stationary'],'Univariate = one variable, bivariate = two variables, multivariate = more than one time-dependent variable.');},
()=>{const k=PICK(['trend','season','abrupt','outlier','nonstat']);const n=60;const sh=Math.random()*3;
 const data={trend:Array.from({length:n},(_,i)=>10+i*RI(2,4)/10+Math.sin(i+sh)*1.5),season:Array.from({length:n},(_,i)=>20+Math.sin(i*Math.PI/RI(5,8)+sh)*8),abrupt:Array.from({length:n},(_,i)=>(i<20+RI(0,8)?4:12)+Math.sin(i*2.1+sh)),outlier:Array.from({length:n},(_,i)=>20+Math.sin(i*1.3+sh)*2+(i===RI(15,45)?18:0)),nonstat:Array.from({length:n},(_,i)=>5+Math.sin(i*0.9+sh)*(i<25?0.3:1+(i-25)*0.15))}[k];
 const ans={trend:'Trend',season:'Seasonality',abrupt:'Abrupt',outlier:'Outliers',nonstat:'Variance (non-stationary)'}[k];
 return MCQ(4,`Which characteristic does this new series show most clearly?${line(data,{w:340,h:110})}`,ans,['Trend','Seasonality','Abrupt','Outliers','Variance (non-stationary)'],
  {Trend:'Average values increase or decrease over time.',Seasonality:'Repeating patterns over a certain interval.',Abrupt:'An uneven change that reveals underlying phenomena.',Outliers:'Points far from the rest can be noted when plotted.','Variance (non-stationary)':'Fluctuations around the mean are not constant → non-stationary.'}[ans]);},
/* ---------- Topic 5: dates ---------- */
()=>{const d1=rdate(2018,2026),n=RI(-40,60)||7,d2=addDays(d1,n);
 return CALC(5,`Predict the output (number of days):${codeBox(`import numpy as np\ndate1 = np.datetime64('${ymd(d1)}')\ndate2 = np.datetime64('${ymd(d2)}')\nprint(date2 - date1)`)}`,n,`date2 − date1 = <b>${n} days</b> (${n<0?'negative → the past':'positive → the future'}).`);},
()=>{const d=rdate(2010,2026),n=RI(3,45)*(Math.random()<0.3?-1:1),r=addDays(d,n);
 return OUT(5,`Predict the output:${codeBox(`np.datetime64('${ymd(d)}') + np.timedelta64(${n}, 'D')`)}<span class="slides">Type the date as yyyy-mm-dd.</span>`,[ymd(r),`numpy.datetime64('${ymd(r)}')`,`datetime64('${ymd(r)}')`],
  `${ymd(d)} ${n<0?'−':'+'} ${Math.abs(n)} days = <b>${ymd(r)}</b>`);},
()=>{const d=rdate(1960,2025),h=RI(1,11),mi=pad2(RI(0,59)),pm=Math.random()<0.6;const H=pad2(pm?h+12:h);const kind=PICK(['time','slash']);
 if(kind==='time'){const c=`Timestamp('${ymd(d)} ${H}:${mi}:00')`;return MCQ(5,`Predict the output:${codeBox(`pd.to_datetime('${ymd(d)} ${h}:${mi}${pm?'pm':'am'}')`)}`,c,[`Timestamp('${ymd(d)} ${pad2(h)}:${mi}:00')`,`Timestamp('${ymd(d)}')`,`DatetimeIndex(['${ymd(d)} ${H}:${mi}:00'])`,`'${ymd(d)} ${h}:${mi}${pm?'pm':'am'}'`],`${h}:${mi}${pm?'pm → '+H+':'+mi+' (24-hour)':'am stays '+pad2(h)+':'+mi}. One string → a <b>Timestamp</b>.`);}
 const m=d.getUTCMonth()+1,dd=Math.min(d.getUTCDate(),12)===m?(m%12)+1:Math.min(d.getUTCDate(),12);const y=d.getUTCFullYear();
 const c=`Timestamp('${y}-${pad2(m)}-${pad2(dd)} 00:00:00')`;
 return MCQ(5,`Predict the output:${codeBox(`pd.to_datetime('${m}/${dd}/${y}')`)}`,c,[`Timestamp('${y}-${pad2(dd)}-${pad2(m)} 00:00:00')`,`Timestamp('${y}-${pad2(m)}-${pad2(dd)}')`,`DatetimeIndex(['${y}-${pad2(m)}-${pad2(dd)}'])`],`Like '7/8/1952' → 1952-07-08 on the slide: pandas reads <b>month/day/year</b>, so ${m}/${dd} = month ${m}, day ${dd}.`);},
()=>{const ds=[rdate(1990,2025),rdate(1990,2025)];const s2=`${MONN[ds[1].getUTCMonth()].slice(0,3)} ${ds[1].getUTCDate()}, ${ds[1].getUTCFullYear()}`;
 const c=`DatetimeIndex(['${ymd(ds[0])}', '${ymd(ds[1])}'], dtype='datetime64[ns]', freq=None)`;
 return MCQ(5,`Predict the output:${codeBox(`pd.to_datetime(['${ymd(ds[0])}', '${s2}'])`)}`,c,[`Timestamp('${ymd(ds[0])}')`,`['${ymd(ds[0])}', '${s2}']`,`DatetimeIndex(['${ymd(ds[0])}', '${s2}'], dtype='object')`],'A <b>list</b> of strings → a <b>DatetimeIndex</b> with dtype datetime64[ns]; every format is converted to yyyy-mm-dd.');},
/* ---------- Topic 6: Timestamp parts / selection ---------- */
()=>{const d=rdate(2006,2026);const which=PICK(['day_name()','month_name()','year','month','day']);
 const ans={'day_name()':DAYN[d.getUTCDay()],'month_name()':MONN[d.getUTCMonth()],year:String(d.getUTCFullYear()),month:String(d.getUTCMonth()+1),day:String(d.getUTCDate())}[which];
 return OUT(6,`Predict the output:${codeBox(`Time = pd.Timestamp('${ymd(d)}')\nprint(Time.${which})`)}`,[ans],`${ymd(d)} → Time.${which} = <b>${ans}</b>${which==='month'||which==='day'||which==='year'?' (attribute, no brackets)':' (method)'}.`);},
()=>{const y=RI(2006,2025),leap=(y%4===0&&y%100!==0)||y%400===0;const kind=PICK(['year','month','range']);const mo=RI(1,12),dim=new Date(Date.UTC(y,mo,0)).getUTCDate();const a=RI(1,15),b=RI(a+2,28);
 const ans=kind==='year'?(leap?366:365):kind==='month'?dim:b-a+1;const sel=kind==='year'?`'${y}'`:kind==='month'?`'${y}-${pad2(mo)}'`:`'${y}-${pad2(mo)}-${pad2(a)}':'${y}-${pad2(mo)}-${pad2(b)}'`;
 return CALC(6,`df_power has one row per day with a Date index. How many rows does this return?${codeBox(`df_power.loc[${sel}, 'Consumption']`)}`,ans,
  kind==='year'?`${y} ${leap?'is':'is not'} a leap year → <b>${ans}</b> days.`:kind==='month'?`${MONN[mo-1]} ${y} has <b>${ans}</b> days.`:`Date slicing includes BOTH ends: ${b} − ${a} + 1 = <b>${ans}</b>.`);},
/* ---------- Topic 7: resampling & rolling ---------- */
()=>{const v=Array.from({length:7},()=>RI(80,200));const d=rdate(2016,2024);const st=addDays(d,(8-d.getUTCDay())%7);// Monday
 return CALC(7,`Daily solar values for one full week (Mon → Sun, ${ymd(st)} to ${ymd(addDays(st,6))}): <b>${v.join(', ')}</b>.<br>What value does <code>resample('W').mean()</code> give for this week?`,SUM(v)/7,`(${v.join(' + ')}) ÷ 7 = ${SUM(v)} ÷ 7 = <b>${fmt(SUM(v)/7)}</b>`,0.01);},
()=>{const w=PICK([3,5,7,9]);const v=Array.from({length:w+3},()=>RI(10,60));const d=rdate(2006,2020);const i=Math.floor(w/2)+RI(0,2);const win=v.slice(i-Math.floor(w/2),i+Math.floor(w/2)+1);
 return CALC(7,`Daily values starting ${ymd(d)}: <b>${v.join(', ')}</b>.<br>With <code>rolling(${w}, center=True).mean()</code>, what is the value labelled <b>${ymd(addDays(d,i))}</b>?`,SUM(win)/w,
  `Centered window of ${w} around day ${i+1}: (${win.join(' + ')}) ÷ ${w} = <b>${fmt(SUM(win)/w)}</b>`,0.01);},
()=>{const w=PICK([3,5,7,9,11]);const d=rdate(2006,2020);const k=PICK(['nan','date']);const h=(w-1)/2;
 if(k==='nan')return CALC(7,`<code>df.rolling(${w}, center=True).mean()</code> on daily data. How many NaN rows appear at the very <b>start</b>?`,h,`The first window covers days 1–${w}; its midpoint is day ${h+1}, so the first <b>${h}</b> rows are NaN.`);
 return OUT(7,`Daily data starts on <b>${ymd(d)}</b>. With <code>rolling(${w}, center=True).mean()</code>, on which date is the <b>first non-missing</b> value? (yyyy-mm-dd)`,[ymd(addDays(d,h))],
  `Midpoint of the first window (${ymd(d)} → ${ymd(addDays(d,w-1))}) = <b>${ymd(addDays(d,h))}</b>.`);},
()=>{const s=rdate(2010,2020),n=RI(30,400);let lab=new Set();for(let i=0;i<n;i++){const x=addDays(s,i);lab.add(ymd(addDays(x,(7-x.getUTCDay())%7)));}
 const cols=RI(2,5);return CALC(7,`A daily DataFrame runs from <b>${ymd(s)}</b> (${DAYN[s.getUTCDay()]}) for <b>${n}</b> days and has 8 columns. After <code>df[cols].resample('W').mean()</code> with <b>${cols}</b> columns selected, how many <b>rows</b> are there? ('W' weeks end on Sunday)`,lab.size,
  `Count the week-ending Sundays covered, including the partial first and last weeks → <b>${lab.size}</b> rows (and ${cols} columns).`);},
()=>{const it=PICK([['Turning per-second sensor readings into per-minute averages.','Downsampling (Roll Up)'],['Filling hourly temperatures into 15-minute values for a model.','Upsampling (Drill down)'],['Computing yearly totals from monthly sales.','Downsampling (Roll Up)'],['Estimating daily values from weekly measurements by interpolation.','Upsampling (Drill down)']]);
 return MCQ(7,`New scenario: <i>${it[0]}</i>`,it[1],['Downsampling (Roll Up)','Upsampling (Drill down)','Rolling window','Pivot'],'Lower frequency + aggregation = downsampling (Roll Up). Higher frequency + interpolation = upsampling (Drill down).');},
/* ---------- Topic 8: PIL ---------- */
()=>{const base=PICK([[800,600],[1024,768],[1200,800],[640,480],[900,600],[1600,900],[500,800],[600,900]]);const box=PICK([[128,128],[256,256],[300,300],[400,200],[200,400],[512,512]]);
 const thumb=(W,H,x,y)=>{if(x>=W&&y>=H)return [W,H];const asp=W/H;const ra=(num,key)=>Math.max([Math.floor(num),Math.ceil(num)].sort((p,q)=>key(p)-key(q))[0],1);
   if(x/y>=asp)x=ra(y*asp,n=>Math.abs(asp-n/y));else y=ra(x/asp,n=>n===0?0:Math.abs(asp-x/n));return [x,y];};
 const r=thumb(base[0],base[1],box[0],box[1]);const ask=PICK(['width','height']);
 return CALC(8,`An image of size <b>(${base[0]}, ${base[1]})</b> runs:${codeBox(`image.thumbnail((${box[0]},${box[1]}))\nprint(image.size)`)}What is the new <b>${ask}</b>?`,ask==='width'?r[0]:r[1],
  `thumbnail keeps the ratio and fits INSIDE the box: scale = min(${box[0]}/${base[0]}, ${box[1]}/${base[1]}) → new size <b>(${r[0]}, ${r[1]})</b>.`);},
()=>{const l=RI(0,30)*10,u=RI(0,30)*10,w=RI(5,40)*10,h=RI(5,40)*10;const ask=PICK(['width','height','area']);const ans=ask==='width'?w:ask==='height'?h:w*h;
 return CALC(8,`Crop:${codeBox(`box = (${l},${u},${l+w},${u+h})\nregion = image.crop(box)`)}What is the <b>${ask}</b> of region${ask==='area'?' (in pixels)':''}?`,ans,
  `(left, upper, right, lower): width = ${l+w} − ${l} = ${w}, height = ${u+h} − ${u} = ${h}${ask==='area'?` → area = ${w} × ${h} = <b>${ans}</b>`:` → <b>${ans}</b>`}.`);},
()=>{const a=PICK([15,30,45,60,90]),neg=Math.random()<0.5;return MCQ(8,`What does this do?${codeBox(`img_rot = image.rotate(${neg?'-':''}${a})`)}`,`Rotates ${a}° ${neg?'clockwise':'counterclockwise'}`,[`Rotates ${a}° ${neg?'counterclockwise':'clockwise'}`,`Rotates ${a} pixels to the right`,`Rotates ${a} times`],`PIL uses <b>counterclockwise</b> angles, so a ${neg?'negative angle turns clockwise':'positive angle turns counterclockwise'}.`);},
()=>{const it=PICK([['8-bit pixels, black and white','L'],['3x8-bit pixels, true color','RGB'],['4x8-bit pixels, true color with transparency mask','RGBA'],['4x8-bit pixels, color separation','CMYK'],['1-bit pixels, black and white, stored with one pixel per byte','1'],['8-bit pixels, mapped to any other mode using a color palette','P'],['3x8-bit pixels, color video format','YCbCr']]);
 return MCQ(8,`You need an image mode with <i>${it[0]}</i>. Which argument do you pass to <code>image.convert()</code>?`,`'${it[1]}'`,["'1'","'L'","'P'","'RGB'","'RGBA'","'CMYK'","'YCbCr'"].filter(x=>x!==`'${it[1]}'`).sort(()=>Math.random()-0.5).slice(0,3),`${it[1]} = ${it[0]}.`);},
/* ---------- Topic 9: NumPy images ---------- */
()=>{const W=PICK([320,400,500,800,1024,1280]),H=PICK([200,240,300,480,600,720]);
 return MCQ(9,`A JPEG is <b>${W} pixels wide</b> and <b>${H} pixels tall</b> (RGB). What does this print?${codeBox(`data = image.imread('photo.jpg')\nprint(data.shape)`)}`,`(${H}, ${W}, 3)`,[`(${W}, ${H}, 3)`,`(${W}, ${H})`,`(3, ${H}, ${W})`],'NumPy shape = (<b>height</b>, <b>width</b>, channels). PIL’s .size would be (width, height).');},
()=>{const W=PICK([100,200,320,400]),H=PICK([50,100,150,200]);const ax=PICK([0,1]);const ask=PICK(['shape','count']);
 if(ask==='count')return CALC(9,`An RGB array has shape <b>(${H}, ${W}, 3)</b>. How many numbers (values) does it store?`,H*W*3,`${H} × ${W} × 3 = <b>${H*W*3}</b>`);
 const r=ax===1?`(${H}, ${3*W}, 3)`:`(${3*H}, ${W}, 3)`;
 return MCQ(9,`im_R, im_G, im_B each have shape (${H}, ${W}, 3). What is the shape of the result?${codeBox(`im_RGB = np.concatenate((im_R, im_G, im_B), axis=${ax})`)}`,r,[ax===1?`(${3*H}, ${W}, 3)`:`(${H}, ${3*W}, 3)`,`(${H}, ${W}, 9)`,`(${H}, ${W}, 3)`],`axis=${ax} joins along ${ax===1?'the width (side by side)':'the height (stacked)'} → <b>${r}</b>.`);},
()=>{const keep=RI(0,2);const z=[0,1,2].filter(i=>i!==keep);return MCQ(9,`Which colour channel is left?${codeBox(`im = data.copy()\nim[:, :, (${z[0]}, ${z[1]})] = 0`)}`,['Red','Green','Blue'][keep],['Red','Green','Blue','None (all zero)'],`Channels: 0 = R, 1 = G, 2 = B. Zeroing (${z[0]}, ${z[1]}) keeps <b>${['Red','Green','Blue'][keep]}</b>.`);},
()=>{const r=RI(4,7),c=RI(4,6);const g=Array.from({length:r},()=>Array.from({length:c},()=>Math.random()<0.4?1:0));const ask=PICK(['black','cells']);const ones=SUM(g.flat());
 return CALC(9,`A character is digitized into this binary image matrix (black = 1, white = 0):<div class="matrix" style="margin:8px 0">${g.map(x=>x.join(' ')).join('\n')}</div>${ask==='black'?'How many <b>black</b> pixels are there?':`How many <b>digital cells</b> does the grid have (${c} wide × ${r} tall)?`}`,ask==='black'?ones:r*c,
  ask==='black'?`Count the 1s → <b>${ones}</b>.`:`${c} × ${r} = <b>${r*c}</b> cells.`);},
/* ---------- Topic 10: text ---------- */
()=>{const pool=['Sara','Omar Ali','Lina','Zaid@x','Mona Lisa','Adam','Huda','Rami99'];const items=SHUF(pool).slice(0,4);const num=String(RI(10,999));const all=SHUF([...items,num]);const withNan=Math.random()<0.6;if(withNan)all.splice(RI(1,all.length-1),0,null);
 const sep=PICK(['_','-','|',', ']);const kind=PICK(['cat','isnum','len','upper']);
 const src=`s = pd.Series([${all.map(x=>x===null?'np.nan':`'${x}'`).join(', ')}])`;
 if(kind==='cat'){const ans=all.filter(x=>x!==null).join(sep);return OUT(10,`Predict the output:${codeBox(`${src}\ns.str.cat(sep='${sep}')`)}`,[ans,`'${ans}'`],`cat() joins the elements with '${sep}' and <b>skips NaN</b> → '${esc(ans)}'.`);}
 if(kind==='isnum'){const idx=all.map((x,i)=>x!==null&&/^\d+$/.test(x)?i:null).filter(i=>i!==null);const c=`index ${idx.join(', ')} only`;
  return MCQ(10,`${codeBox(`${src}\ns.str.isnumeric()`)}Which index is <b>True</b>?`,c,[`index ${all.findIndex(x=>x&&!/^\d+$/.test(x))} only`,'none of them','all of them'],`Only '${num}' has all-numeric characters. ${withNan?'NaN stays NaN.':''}`);}
 const i=all.findIndex(x=>x!==null);const x=all[i];
 if(kind==='len')return CALC(10,`${codeBox(`${src}\ns.str.len()`)}What is the value at index <b>${i}</b>?`,x.length,`len('${x}') = <b>${x.length}</b> (spaces and symbols count).`);
 return OUT(10,`${codeBox(`${src}\ns.str.upper()`)}What is the value at index <b>${i}</b>?`,[x.toUpperCase()],`upper('${x}') → <b>${x.toUpperCase()}</b>`);},
()=>{const S=SHUF(['Sunday: The team meeting is at 9:30 am.','Monday: Return the library book by 5 pm.','Tuesday: The gaming event starts at 7:15 pm.','Wednesday: Morning training at 6:00 am sharp.','Thursday: Submit the assignment before 11:59 pm.','Saturday: Family dinner at 8:00 pm, bring a cake.']).slice(0,3);
 const pat=PICK(['am','pm','ing','at']);const kind=PICK(['findall','split','contains']);const src=`df = pd.DataFrame([${S.map(x=>`"${x}"`).join(',\n                   ')}], columns=['text'])`;
 const cnt=x=>(x.match(new RegExp(pat,'g'))||[]).length;
 if(kind==='findall'){const tot=SUM(S.map(cnt));return CALC(10,`${codeBox(`${src}\ndf['text'].str.findall('${pat}')`)}How many '${pat}' matches are there in total (all 3 rows)?`,tot,`Per row: ${S.map(cnt).join(', ')} (findall also matches inside words) → total <b>${tot}</b>.`);}
 if(kind==='split'){const k=RI(0,2),n=S[k].split(/\s+/).length;return CALC(10,`${codeBox(`${src}\nsplits = df['text'].str.split()\nsplits.str.len()`)}What is the value for row <b>${k}</b>?`,n,`split() breaks row ${k} on spaces → <b>${n}</b> tokens.`);}
 const w=PICK(['meeting','book','pm','am','event']);const res=S.map(x=>x.includes(w));const c=res.map(b=>b?'True':'False').join(', ');
 return MCQ(10,`${codeBox(`${src}\ndf['text'].str.contains('${w}')`)}What are the three results (rows 0, 1, 2)?`,c,[res.map(b=>!b?'True':'False').join(', '),'True, True, True','False, False, False'],`contains() returns True where the substring '${w}' appears → <b>${c}</b>.`);},
()=>{const w=PICK(['DataEngineering','pandas','Timestamp','ROLLING','resample','NumPy']);const ch=PICK(w.toLowerCase().split('').filter((x,i,a)=>a.indexOf(x)===i));const kind=PICK(['find','swap']);
 if(kind==='find'){const i=w.indexOf(ch);return CALC(10,`${codeBox(`s = pd.Series(['${w}'])\ns.str.find('${ch}')`)}What is the value? (positions start at 0; −1 if not found)`,i,`find() returns the first position of '${ch}' in '${w}' → <b>${i}</b>.`);}
 const sw=[...w].map(c=>c===c.toUpperCase()?c.toLowerCase():c.toUpperCase()).join('');return OUT(10,`${codeBox(`pd.Series(['${w}']).str.swapcase()`)}What is the value?`,[sw],`swapcase swaps lower/upper → <b>${sw}</b>`);}
];

/* ---------- arena round ---------- */
let AQ=[],AK=0,AS=0,AWRONG=[],ARES=[];
function arenaRound(retry){clearTimers();VIEW='arena';CUR=null;
  if(retry&&AWRONG.length){AQ=AWRONG.map(f=>f.gen()).map((q,i)=>Object.assign(q,{gen:AWRONG[i].gen}));}
  else{const gens=SHUF(ARENA_GENS.map((g,i)=>i));const picked=gens.slice(0,12);AQ=picked.map(i=>{let q;for(let t=0;t<5;t++){try{q=ARENA_GENS[i]();break;}catch(e){q=null;}}return q?Object.assign(q,{gen:ARENA_GENS[i]}):null;}).filter(Boolean);
    AQ.sort((a,b)=>a.topic-b.topic);}
  AK=0;AS=0;AWRONG=[];ARES=[];arenaQ();}
function arenaBack(){if(AK>0){AK--;ARES.length=AK;AS=ARES.filter(Boolean).length;arenaQ();}}
function arenaShell(inner){app.innerHTML=`<div class="thead"><div class="temoji" style="border-color:#ff9f43">🎲</div><div><small>All topics · new numbers every round</small><h2>New-Data Arena</h2></div></div>${mascot()}<div id="stage">${inner}</div>`;window.scrollTo({top:0,behavior:'smooth'});return document.getElementById('stage');}
function arenaIntro(){clearTimers();VIEW='arena';CUR=null;const a=S.arena||{};
  arenaShell(`<div class="card center"><div class="kicker">🎲 New-Data Arena</div><h3>Same methods. Different data.</h3>
  <p class="simple">Your professor may change the numbers, the dates, the image size or the strings. Here every question is <b>generated fresh</b> — new tables, new dates, new code outputs, new scenarios — so you can’t memorize the answer, only the method.</p>
  <div class="grid2" style="text-align:left;margin:10px 0"><div class="mini">🧮 <b>Calculations</b> with new tables (totals, roll-up, drill-down, means, rolling, thumbnail, crop…)</div><div class="mini">💻 <b>Predict the output</b> of code with new data (to_datetime, timedelta64, Timestamp, str functions, shapes…)</div><div class="mini">🔘 <b>New scenarios</b> (which key? which cube operation? which time-series type?)</div><div class="mini">🔁 <b>Play again</b> = brand-new numbers. Retry missed = same kind of question, new numbers.</div></div>
  ${a.rounds?`<p class="slides">Rounds played: ${a.rounds} · best score: ${a.best}%</p>`:''}
  <button class="btn pink startbtn" onclick="arenaRound()">🎲 Start a round (12 questions)</button></div>`);}
function arenaQ(){if(AK>=AQ.length){AWRONG=AQ.filter((q,i)=>!ARES[i]);return arenaEnd();}const q=AQ[AK];const T=TOPICS[q.topic-1];
  const stg=arenaShell(`<div class="meter"><i style="width:${AK/AQ.length*100}%"></i></div><div id="tq"></div><div class="row" style="margin-top:12px"><button class="btn ghost sm" onclick="arenaBack()" ${AK===0?'disabled':''}>◀ Previous question</button></div>`);
  askQ(q,stg.querySelector('#tq'),ok=>{missRecord(q,ok);ARES[AK]=ok;AS=ARES.filter(Boolean).length;AK++;arenaQ();},`🎲 Question ${AK+1} of ${AQ.length} · score ${AS} · <span style="color:${T.color}">${T.emoji} Topic ${q.topic}</span>`);}
function arenaEnd(){const pct=Math.round(AS/AQ.length*100);S.arena=S.arena||{rounds:0,best:0};S.arena.rounds++;S.arena.best=Math.max(S.arena.best||0,pct);save();if(pct>=80)fx.burst(150);addXP(Math.round(AS*8),'🎲 Arena round');
  arenaShell(`<div class="card result"><div class="kicker">Arena result</div><div class="score">${AS} / ${AQ.length}</div><div class="meter"><i style="width:${pct}%"></i></div>
  <p class="simple">${pct>=90?'You know the methods, not just the slide numbers. 😎':pct>=70?'Strong! Retry the missed ones — they come back with new numbers.':'Check the worked solutions, then retry with fresh numbers.'}</p>
  <div class="row" style="justify-content:center">${AWRONG.length?`<button class="btn gold" onclick="arenaRound(true)">🔁 Retry ${AWRONG.length} missed (new numbers)</button>`:''}<button class="btn pink" onclick="arenaRound()">🎲 New round</button><button class="btn" onclick="go('map')">🗺️ Map</button></div></div>`);}
