
/* ================= Meaning-based checking for written exam answers =================
   A key phrase counts as present if the answer says the same thing:
   spelling mistakes, other word forms, synonyms, numbers as words, hyphens/spaces. */
const SEM_STOP=new Set('a an the of to in on is are be by and it its that this as for with from which you your we they at into than also then there their so can will would just very'.split(' '));
const SEM_NUM={zero:'0',one:'1',two:'2',three:'3',four:'4',five:'5',six:'6',seven:'7',eight:'8',nine:'9',ten:'10',single:'1',twice:'2'};
// multi-word expressions → one canonical form (applied to answer AND key)
const SEM_PHRASES=[
 [/\bsub[\s-]*cubes?\b|\bsmaller cubes?\b|\bmini[\s-]*cubes?\b|\bnew cubes?\b|\bpart of the cube\b|\bportion of the cube\b/g,' subcube '],
 [/\b(?:2|two) or more\b|\bmore than (?:1|one)\b|\bmultiple\b|\bseveral\b|\bmany\b|\bat least (?:2|two)\b/g,' twoplus '],
 [/\badd(?:s|ed|ing)? (?:it |them |the data |data |values |numbers )?(?:up|together)\b|\bsumm?(?:s|ed|ing)? up\b|\bgroup(?:s|ed|ing)? together\b|\bput(?:s)? together\b/g,' aggregate '],
 [/\bbreak(?:s|ing)? (?:it |them |data |the data )?(?:down|apart)\b|\bbroken down\b|\bsplit(?:s|ting)? (?:it |them |up )?\b/g,' fragment '],
 [/\bone after (?:another|the other)\b|\bin order\b|\bin sequence\b|\bconsecutive(?:ly)?\b|\bsuccessive(?:ly)?\b/g,' sequentially '],
 [/\bregular (?:intervals?|gaps?|steps?|periods?)\b|\bsame (?:gaps?|intervals?|distance)\b|\bevenly spaced\b|\bequal (?:intervals?|gaps?|spacing)\b|\bequally[\s-]spaced\b/g,' equallyspaced '],
 [/\bdifferent (?:times|moments)\b|\bvarious (?:times|points in time)\b/g,' different points time '],
 [/\bgo(?:es|ing)? up or down\b|\bup or down\b|\bincreas\w* or decreas\w*\b|\bdecreas\w* or increas\w*\b|\brise[s]? or fall[s]?\b/g,' increasedecrease '],
 [/\bday[\s-]?of[\s-]?week\b/g,' weekday '],
 [/\bmachine learning\b/g,' ml '],[/\bdeep learning\b/g,' dl '],
 [/\bauto[\s-]?increment\w*\b/g,' autoincrement '],[/\bmade[\s-]?up\b|\bartificial\b|\bfake\b|\bcreated\b|\bgenerated\b/g,' madeup '],
 [/\bnon[\s-]?natural\b|\bnot natural\b/g,' nonnatural '],
 [/\bdiscrete[\s-]?time\b/g,' discretetime '],[/\btime[\s-]?series\b/g,' timeseries '],
 [/\bmulti[\s-]?variate\b/g,' multivariate '],[/\bbi[\s-]?variate\b/g,' bivariate '],[/\buni[\s-]?variate\b/g,' univariate '],
 [/\btime[\s-]?dependent\b/g,' timedependent '],[/\bco\s?2\b|\bcarbon dioxide\b/g,' co2 '],
 [/\bdown[\s-]?sampl\w*\b/g,' downsampling '],[/\bup[\s-]?sampl\w*\b/g,' upsampling '],
 [/\broll[\s-]?up\w*\b/g,' rollup '],[/\bdrill[\s-]?down\w*\b/g,' drilldown '],
 [/\b10[\s-]?min(?:ute)?s?\b|\bten[\s-]?min(?:ute)?s?\b/g,' 10minute '],[/\b7[\s-]?days?\b|\bseven[\s-]?days?\b|\bweekly\b/g,' 7day '],
 [/\bcolou?r\b/g,' color '],[/\bgr[ae]y[\s-]?scale\b|\bblack (?:and|&) white\b/g,' blackwhite '],
 [/\b1[\s-]?bit\b/g,' 1bit '],[/\b8[\s-]?bit\b/g,' 8bit '],[/\bpixels? data\b|\bpixel values\b/g,' pixeldata '],
 [/\bsub[\s-]?string\b/g,' substring '],[/\btrue\s*\/\s*false\b|\btrue or false\b|\bbool\b/g,' boolean '],
 [/\bnumpy arrays?\b|\bnp arrays?\b/g,' numpyarray '],
 [/\b6\s*[x×*]\s*8\b|\bsix by eight\b|\b6 by 8\b/g,' 6x8 ']
];
// single-word synonym groups (first word = canonical); every word is also stemmed/fuzzy matched
const SEM_GROUPS=[
 ['aggregate','aggregation','consolidation','consolidate','combine','merge','sum','summarize','summarise','total','accumulate','group'],
 ['fragment','split','divide','decompose','separate','break','partition'],
 ['part','piece','section','portion','chunk','segment','component','unit','bit'],
 ['small','smaller','finer','little','detailed','lower'],
 ['opposite','reverse','inverse','contrary','undo','backwards','converse'],
 ['dimension','axis','axes'],
 ['rotate','turn','spin','swap','flip','transpose','pivot'],
 ['substitute','different','alternative','alternate','another','new','other','changed'],
 ['presentation','view','representation','represent','display','angle','perspective','layout','format','arrangement','way'],
 ['select','choose','pick','take','fix','keep','filter'],
 ['identify','recognize','recognise','find','distinguish','spot','detect'],
 ['unique','distinct','different'],
 ['describe','descriptive','description','explain'],
 ['repeat','recur','reoccur','repeating','recurring','cycle','periodic','seasonal'],
 ['forecast','predict','prediction','projection','estimate'],
 ['pattern','behavior','behaviour','trend'],
 ['uneven','sudden','abrupt','sharp','unexpected','jump','irregular'],
 ['constant','same','stable','steady','fixed','unchanged'],
 ['observation','measurement','reading','record','value','datapoint','sample'],
 ['moment','instant','point'],
 ['difference','gap','duration','delta','interval'],
 ['flexible','versatile','adaptable'],
 ['interpolation','interpolate','fill','estimate','filling'],
 ['frequency','rate','granularity','resolution'],
 ['midpoint','middle','center','centre','mid'],
 ['window','period','span','frame'],
 ['less','rarely','uncommon','fewer'],
 ['image','picture','photo','img'],['jpeg','jpg'],['png','portable'],
 ['resize','scale','rescale','resizing','resized'],
 ['crop','cut','trim','cropping'],
 ['save','store','write','export'],
 ['load','open','read','import'],
 ['show','display','plot','visualize','visualise','render'],
 ['transparency','alpha','opacity'],
 ['palette','colormap','lookup'],
 ['separation','printing','print'],
 ['matrix','grid','array','table'],
 ['black','dark'],['white','blank','light'],
 ['extract','extraction','obtain','derive'],
 ['classify','classification','categorize','categorise','label','sort'],
 ['train','training','learn','fit'],
 ['publish','deploy','release'],
 ['serve','serving','use','inference','predict'],
 ['document','text','article','doc'],
 ['category','class','label','group','topic'],
 ['spam','junk'],['inbox','mailbox'],
 ['lowercase','lower','small'],['uppercase','upper','capital','caps'],
 ['length','len','count','size'],
 ['contain','contains','include','includes','has','have'],
 ['concatenate','cat','join','combine','merge','glue'],
 ['position','index','location','place'],
 ['occurrence','match','instance','appearance'],
 ['row','record','tuple','entry','line'],
 ['column','field','attribute','feature'],
 ['minimal','minimum','smallest','fewest','least'],
 ['natural','original','existing','already','available','real','existed'],
 ['add','added','append','insert','extra','additional','new'],
 ['consumer','user','customer','client','enduser','stakeholder'],
 ['question','query','problem'],
 ['relationship','relation','link','connection','join'],
 ['source','original','raw','input'],
 ['repeatable','repeated','consistent','reusable','again'],
 ['statistic','statistical','math','mathematical','calculation','compute','computation','operation'],
 ['event','occurrence','happening','activity'],
 ['transaction','sale','purchase','order','deal'],
 ['entity','object','thing','item'],
 ['average','mean','avg'],['minimum','min','lowest','smallest'],['maximum','max','highest','largest','biggest'],
 ['amount','value','revenue','money'],['quantity','number','count','volume','units'],
 ['price','cost','value'],
 ['temperature','temp','heat','weather'],
 ['year','annual','annually','yearly','every year'],
 ['winter','cold'],['summer','hot','warm'],
 ['positive','future','forward','ahead','later'],['negative','past','backward','earlier','before'],
 ['microsecond','millionth'],['attosecond','quintillionth'],
 ['component','part','element'],
 ['variety','many','range','different','various','lots'],
 ['input','format','string','type'],
 ['person','people','human','customer','individual'],['place','location','region','city','country','where'],['time','date','when','period','day','month'],['thing','object','product','item','what'],
];
function semStem1(w){if(w.length<=4)return w;
  return w.replace(/ations?$/,'at').replace(/(ization|isation|ingly|edly|ments?|ness|ities|ity|ically|ical|ally|ings?|ies|ied|ive|ions?|ers?|ed|es|ly|al|s|e)$/,'')||w;}
function semStem(w){w=w.replace(/'s$/,'');const a=semStem1(w);return a.length>4?semStem1(a):a;}
function semLev(a,b,max){if(Math.abs(a.length-b.length)>max)return max+1;const d=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;
  for(let i=1;i<=a.length;i++){let best=99;for(let j=1;j<=b.length;j++){d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1);best=Math.min(best,d[i][j]);}if(best>max)return max+1;}return d[a.length][b.length];}
const SEM_CANON=(()=>{const m=new Map();SEM_GROUPS.forEach(g=>{const c=semStem(g[0]);g.forEach(w=>{const s=semStem(w);if(!m.has(s))m.set(s,new Set());m.get(s).add(c);});});return m;})();
function semPrep(text){let t=' '+String(text).toLowerCase().replace(/[’‘`]/g,"'").replace(/[“”]/g,'"')+' ';
  t=t.replace(/[_]/g,' ');SEM_PHRASES.forEach(([re,rep])=>{t=t.replace(re,rep);});
  return t.replace(/[^a-z0-9+\s]/g,' ').split(/\s+/).filter(Boolean).map(w=>Object.prototype.hasOwnProperty.call(SEM_NUM,w)?SEM_NUM[w]:w);}
function semTokens(text){return semPrep(text).filter(w=>!SEM_STOP.has(w)).map(w=>({raw:w,stem:semStem(w)}));}
function semClasses(stem){const c=new Set([stem]);const g=SEM_CANON.get(stem);if(g)g.forEach(x=>c.add(x));return c;}
function semWordIn(kt,ans){ // does one key word appear in the answer (exact/stem/fuzzy/synonym)?
  const kc=semClasses(kt.stem);
  for(const a of ans){
    if(a.raw===kt.raw||a.stem===kt.stem)return true;
    const tol=kt.raw.length>=8?2:kt.raw.length>=5?1:0,ts=kt.stem.length>=8?2:kt.stem.length>=5?1:0;
    if(tol&&/^[a-z]+$/.test(kt.raw)&&/^[a-z]+$/.test(a.raw)&&(semLev(a.raw,kt.raw,tol)<=tol||(ts&&semLev(a.stem,kt.stem,ts)<=ts)))return true;
    for(const x of semClasses(a.stem))if(kc.has(x))return true;
    if(ts&&/^[a-z]+$/.test(a.stem)){for(const [s,g] of SEM_CANON){if(g&&[...g].some(x=>kc.has(x))&&semLev(a.stem,s,ts)<=ts)return true;}}
  }return false;}
function semKeyHit(key,ans,rawAnswer){
  const lower=String(rawAnswer).toLowerCase();
  // code-like keys (read_csv, index.year, center=True, 'L', rotate(20)) → literal match, spaces ignored
  if(/[_=().']|^[a-z]\d|^\d/.test(key)||key.length<=2){const k=key.toLowerCase().replace(/\s+/g,'');const A=lower.replace(/\s+/g,'');
    if(key.replace(/[^a-z0-9]/gi,'').length<=2)return new RegExp('(^|[^a-z0-9])'+key.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'([^a-z0-9]|$)','i').test(lower);
    if(A.includes(k))return true;}
  const kt=semTokens(key);if(!kt.length)return lower.includes(key.toLowerCase());
  const found=kt.filter(t=>semWordIn(t,ans)).length;
  return kt.length<=2?found===kt.length:found/kt.length>=0.67;}
function semanticKeys(keys,answer){const ans=semTokens(answer);
  return keys.map(k=>{const alts=k.split('|');return {k:alts[0],alts,hit:!!answer.trim()&&alts.some(a=>semKeyHit(a,ans,answer))};});}

async function semClaude(q,answer,fbEl){let sample=null;try{sample=window.claude?await window.claude.use('sample'):null;}catch(e){}if(!sample)return null;
  if(fbEl)fbEl.innerHTML='<div class="fb" style="border:2px dashed var(--violet)">🤖 Checking the meaning of your answer with Claude…</div>';
  const prompt=`You are marking a university Data Engineering exam answer.
QUESTION: ${q.q}
MODEL ANSWER (from the lecture slides): ${q.model}
STUDENT ANSWER: ${answer}
Decide if the student's answer is SEMANTICALLY correct: it must state the same ideas as the model answer. Accept synonyms, paraphrases, different word order and spelling mistakes. Do not require the exact wording. Mark it incorrect if an important idea from the model answer is missing or something is factually wrong.
Reply with JSON only: {"correct": true or false, "note": "one short sentence"}`;
  try{const r=await sample(prompt,{cache:false,modelTier:'quick'});const m=String(r.text).match(/\{[\s\S]*\}/);return m?JSON.parse(m[0]):null;}catch(e){return null;}}
