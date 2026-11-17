
/* ---------------- TOPIC 8 ---------------- */
TOPICS.push({
id:'pil', emoji:'🖼️', color:'#3ee6ff', group:'Images', title:'ETL with Images: PIL (Pillow)', slides:'Slides 50–58',
learn:[
{t:'Images & the PIL toolbox', s:'50', html:`
<div class="simple"><ul><li>Images are typically <b>PNG or JPEG</b> and can be loaded directly using the <span class="hc">open()</span> function on the <b>Image class</b>.</li>
<li>It returns an <b>Image object</b> with the <b>pixel data</b> + <b>details</b> about the image.</li>
<li><b>PIL = Python Imaging Library</b>: general image handling + basic operations like <span class="hl">resizing, cropping, rotating, color conversion</span> and much more.</li></ul></div>
<div class="vis">${flow(['📂 open()','>','🖼️ Image object','>',['✂️🔄🎨','transform'],'>','💾 save()'])}</div>`},
{t:'Load an image', s:'51', html:`
<pre class="code">${hl(`# load and show an image with Pillow
from PIL import Image
# load the image
image = Image.open('Sydney-Opera-House.jpg')
# summarize some details about the image
print(image.format)
print(image.mode)
print(image.size)
# show the image
image`)}</pre><pre class="code out">JPEG
RGB
(640, 360)</pre>
<div class="vis">${scene()}</div>
<div class="tip"><span class="e">📐</span><div><b>size</b> is <b>(width, height)</b> = (640, 360).</div></div>`},
{t:'convert() – change the mode', s:'52', html:`
<div class="simple"><span class="hc">Image.convert()</span> → convert the <b>mode</b> of the image. <code>image.convert('L')</code> → black &amp; white.</div>
<div class="vis">${tbl(['Mode','Meaning'],[['1','1-bit pixels, black and white, stored with one pixel per byte'],['L','8-bit pixels, black and white'],['P','8-bit pixels, mapped to any other mode using a color palette'],['RGB','3x8-bit pixels, true color'],['RGBA','4x8-bit pixels, true color with transparency mask'],['CMYK','4x8-bit pixels, color separation'],['YCbCr','3x8-bit pixels, color video format']],(r,c)=>c===0)}</div>
<div class="imgop"><figure><div class="frame" style="width:200px">${scene()}</div><br>RGB</figure><span class="arr">➜</span><figure><div class="frame gray" style="width:200px">${scene()}</div><br>image.convert('L')</figure></div>
<div class="tip"><span class="e">🎨</span><div>RGBA = Red-Green-Blue-<b>Alpha</b> · CMYK = Cyan, Magenta, Yellow, <b>Key (black)</b> · YCbCr = another colour space just like RGB.</div></div>`},
{t:'thumbnail() – shrink to fit', s:'53', html:`
<div class="simple">Using PIL to create thumbnails is <b>very simple</b>. <span class="hc">thumbnail()</span> takes a <b>tuple</b> with the new size and makes the image <b>fit within</b> it: width and height become <b>equal or smaller</b> than the specified shape (keeps proportions).</div>
<pre class="code">${hl(`# Create Thumbnails
image.thumbnail((128,128))
image`)}</pre>
<div class="simple">The slide then runs it a second time with a bigger box:</div>
<pre class="code">${hl(`# Create Thumbnails
image.thumbnail((512,512))
image`)}</pre>
<div class="tip"><span class="e">👀</span><div>(128,128) gives a tiny image; (512,512) a bigger one. Either way the photo keeps its shape and fits <b>inside</b> the box (width and height equal or smaller).</div></div>
<div class="imgop"><figure><div class="frame" style="width:240px;overflow:hidden"><div class="shrink">${scene()}</div></div><br>640×360 → fits in 128×128 → 128×72</figure></div>`},
{t:'crop() – cut a box', s:'54', html:`
<div class="simple">Cropping uses <span class="hc">crop()</span>. The region is a <b>4-tuple (left, upper, right, lower)</b>. PIL’s coordinate system has <span class="hl">(0, 0) in the upper left corner</span>.</div>
<pre class="code">${hl(`# Crop image
# Coordinates are (left, upper, right, lower)
# (0, 0)-->the upper left corner
box = (100,100,300,300)
region = image.crop(box)
region`)}</pre>
<div class="vis"><svg viewBox="0 0 640 360" style="width:100%;max-width:420px;display:block;margin:auto"><foreignObject width="640" height="360">${scene().replace('class="scene"','style="width:640px;display:block"')}</foreignObject><rect x="100" y="100" width="200" height="200" fill="none" stroke="#ffd23f" stroke-width="6" class="flowdash"/><circle cx="0" cy="0" r="12" fill="#ff5fa2"/><text x="16" y="28" fill="#fff" font-size="26" font-weight="bold">(0,0)</text><text x="104" y="92" fill="#ffd23f" font-size="24" font-weight="bold">(100,100)</text><text x="200" y="330" fill="#ffd23f" font-size="24" font-weight="bold">(300,300)</text></svg></div>`},
{t:'rotate() – counterclockwise', s:'55', html:`
<div class="simple"><span class="hc">rotate()</span> rotates the image using <b>counterclockwise angles</b>.</div>
<pre class="code">${hl(`# Rotate an image
img_rot= image.rotate(20)
img_rot`)}</pre>
<div class="imgop"><figure><div class="frame" style="width:260px;padding:10px 0"><div class="rot">${scene()}</div></div><br>rotate(20) ↺ 20° counterclockwise (black corners)</figure></div>`},
{t:'paste() & resize()', s:'56, 57', html:`
<div class="simple"><span class="hc">paste()</span> pastes an image at specific coordinates <b>(left, upper, right, lower)</b>.</div>
<pre class="code">${hl(`# Paste image
region = region.convert('L')
image.paste(region,box)
image`)}</pre>
<div class="vis center" style="position:relative"><div style="position:relative;display:inline-block;width:320px">${scene()}<div style="position:absolute;left:${100/640*100}%;top:${100/360*100}%;width:${200/640*100}%;height:${200/360*100}%;backdrop-filter:grayscale(1);-webkit-backdrop-filter:grayscale(1);outline:3px dashed #ffd23f"></div></div><p class="slides">A gray (mode L) square pasted back into the colour photo.</p></div>
<div class="simple"><span class="hc">resize()</span> resizes using a <b>tuple giving the new size</b> (does NOT keep proportions).</div>
<pre class="code">${hl(`# Resize Image
out = image.resize((256,256))
out`)}</pre>
<div class="imgop"><figure><div class="frame" style="width:240px"><div class="squash">${scene()}</div></div><br>→ forced to 256×256 (squashed)</figure></div>`},
{t:'save() – write to disk', s:'58', html:`
<div class="simple">An image object can be saved by calling the <span class="hc">save()</span> function – you can change the format too.</div>
<pre class="code">${hl(`# Save images in a different formate
image.save('opera_house.png', format='PNG')
# load the image again and inspect the format
image2 = Image.open('opera_house.png')
print(image2.format)
image2`)}</pre><pre class="code out">PNG</pre>`}
],
mem:[
{s:'Image formats & loading.', x:'Images are typically in {PNG} or {JPEG} format and can be loaded directly using the {open()} function on {Image class}'},
{s:'What open() returns.', x:'Returns an {Image object} that contains the {pixel data} for the image as well as {details} about the image'},
{s:'What PIL is.', x:'The {Python Imaging Library} (PIL) provides general image handling and lots of useful basic image operations like {resizing}, {cropping}, {rotating}, {color conversion} and much more'},
{s:'Image details printed.', x:'print(image.{format}) → JPEG; print(image.{mode}) → RGB; print(image.{size}) → (640, 360)'},
{s:'convert().', x:'Image.convert() → Convert the {mode} of the image, e.g. image.convert({\'L\'})'},
{s:'Modes 1, L, P.', x:'{1} (1-bit pixels, black and white, stored with one pixel per byte); {L} (8-bit pixels, black and white); {P} (8-bit pixels, mapped to any other mode using a {color palette})'},
{s:'Modes RGB, RGBA, CMYK, YCbCr.', x:'RGB ({3x8-bit} pixels, true color); RGBA ({4x8-bit} pixels, true color with {transparency mask}); CMYK (4x8-bit pixels, {color separation}); YCbCr (3x8-bit pixels, {color video format})'},
{s:'thumbnail() part 1.', x:'Using PIL to create thumbnails is {very simple}. The thumbnail() method takes a {tuple} specifying the new size and converts the image to a thumbnail image with size that {fits within} the tuple'},
{s:'thumbnail() part 2.', x:'The function takes a tuple with the {width and height} and the image will be resized so that the width and height of the image are {equal or smaller} than the specified shape'},
{s:'crop().', x:'Cropping a region from an image is done using the {crop()} method. The region is defined by a {4-tuple}, where coordinates are ({left, upper, right, lower}). PIL uses a coordinate system with {(0, 0)} in the {upper left} corner.'},
{s:'rotate().', x:'rotate() → To rotate an image, use {counterclockwise} angles'},
{s:'paste().', x:'paste() → To paste an image in a {specific coordinates} (left, upper, right, lower)'},
{s:'resize().', x:'resize() → To resize an image with a {tuple} giving the {new size}'},
{s:'save().', x:'An image object can be saved by calling the {save()} function, e.g. image.save(\'opera_house.png\', format={\'PNG\'})'}
],
mnemo:'🖼️ PIL toolbox in order: <b>O-C-T-C-R-P-R-S</b> → “<b>O</b>pen, <b>C</b>onvert, <b>T</b>humbnail, <b>C</b>rop, <b>R</b>otate, <b>P</b>aste, <b>R</b>esize, <b>S</b>ave”. Crop box = <b>L-U-R-L</b> (left, upper, right, lower). Rotate = <b>counterclockwise</b> ↺.',
code:[
{type:'fill', t:'Load & inspect', src:`from PIL import {{Image}}
image = Image.{{open}}('Sydney-Opera-House.jpg')
print(image.{{format}})   # JPEG
print(image.{{mode}})     # RGB
print(image.{{size}})     # (640, 360)`, why:'Image.open + format / mode / size attributes.'},
{type:'fill', t:'Grayscale & thumbnail', src:`# Convert the mode of image
image.{{convert}}('{{L}}')
# Create Thumbnails
image.{{thumbnail}}((128,128))`, why:"convert('L') = 8-bit black & white; thumbnail takes a tuple."},
{type:'fill', t:'Crop, rotate, paste', src:`box = (100,100,300,300)
region = image.{{crop}}(box)
img_rot= image.{{rotate}}(20)
region = region.convert('L')
image.{{paste}}(region,box)`, why:'crop(box), rotate(angle), paste(region, box).'},
{type:'fill', t:'Resize & save', src:`out = image.{{resize}}((256,256))
image.{{save}}('opera_house.png', format='PNG')
image2 = Image.open('opera_house.png')
print(image2.format)   # {{PNG}}`, why:'resize takes the new size tuple; save with format PNG → format prints PNG.'},
{type:'mcq', q:"image.rotate(20) rotates the image…", o:['20° clockwise','20° counterclockwise','20 pixels to the right','20 times'], a:1, why:'PIL uses counterclockwise angles.'},
{type:'mcq', q:'print(image.size) for the Sydney image prints…', o:['(360, 640)','(640, 360)','(360, 640, 3)','640×360'], a:1, why:'(width, height) = (640, 360).'}
],
calc:[
{t:'Thumbnail size (keeps the ratio)', steps:['Original size (640, 360) → ratio 640 : 360 = 16 : 9','thumbnail((128,128)) → the image must fit INSIDE 128 × 128','Width is the bigger side → width = 128, scale = 128 ÷ 640 = 0.2','Height = 360 × 0.2 = <b>72</b> → result <b>(128, 72)</b>'], q:'thumbnail((512,512)) on the original 640×360 image → what is the new HEIGHT?', a:288},
{t:'Crop size', steps:['box = (left, upper, right, lower) = (100, 100, 300, 300)','width = right − left = 300 − 100 = <b>200</b>','height = lower − upper = 300 − 100 = <b>200</b>'], q:'box = (50, 20, 250, 120). What is the HEIGHT of the cropped region?', a:100},
{t:'Bits per pixel', steps:['L = 8-bit → 8 bits','RGB = 3x8-bit → <b>24</b> bits','RGBA = 4x8-bit → <b>32</b> bits · CMYK = 32 · YCbCr = 24'], q:'How many bits per pixel does RGBA use?', a:32}
],
test:[
{type:'mcq', q:'Which mode is “8-bit pixels, black and white”?', o:['1','L','P','RGB'], a:1, why:'L (8-bit pixels, black and white).'},
{type:'mcq', q:'The crop() region is defined by a 4-tuple of…', o:['(x, y, width, height)','(left, upper, right, lower)','(top, bottom, left, right)','(width, height, depth, mode)'], a:1, why:'(left, upper, right, lower), with (0,0) in the upper left.'},
{type:'mcq', q:'thumbnail((128,128)) makes the width and height…', o:['exactly 128 × 128','equal or smaller than the specified shape','double the size','equal or larger than the specified shape'], a:1, why:'equal or smaller than the specified shape.'},
{type:'mcq', q:'Which mode means “4x8-bit pixels, true color with transparency mask”?', o:['RGB','CMYK','RGBA','YCbCr'], a:2, why:'RGBA.'},
{type:'mcq', q:'PIL stands for…', o:['Python Image Loader','Python Imaging Library','Pixel Image Library','Picture Input Language'], a:1, why:'Python Imaging Library.'},
{type:'word', q:'Which PIL method changes the mode of the image (e.g. to \'L\')?', a:['convert','convert()'], why:'Image.convert()'},
{type:'word', q:'In PIL’s coordinate system, (0, 0) is in the ______ left corner.', a:['upper','top'], why:'upper left corner.'},
{type:'word', q:'Which mode is “4x8-bit pixels, color separation”?', a:['cmyk'], why:'CMYK.'},
{type:'exam', q:'Explain how images are loaded with PIL and what PIL provides.', model:'Images are typically in PNG or JPEG format and can be loaded directly using the open() function on the Image class. It returns an Image object that contains the pixel data for the image as well as details about the image. The Python Imaging Library (PIL) provides general image handling and lots of useful basic image operations like resizing, cropping, rotating, color conversion and much more.', keys:['png','jpeg','open()|open','image class','image object','pixel data','details','python imaging library','resizing','cropping','rotating','color conversion']},
{type:'exam', q:'Write PIL code to: crop box (100,100,300,300), convert it to grayscale, paste it back, rotate the image 20°, resize to 256×256 and save as PNG.', model:"box = (100,100,300,300)\nregion = image.crop(box)\nregion = region.convert('L')\nimage.paste(region,box)\nimg_rot = image.rotate(20)\nout = image.resize((256,256))\nimage.save('opera_house.png', format='PNG')", keys:['crop','convert','\'l\'|"l"','paste','rotate(20)|rotate','resize((256,256))|resize','save','png']},
{type:'exam', q:'List the PIL image modes and their meaning.', model:'1 (1-bit pixels, black and white, stored with one pixel per byte); L (8-bit pixels, black and white); P (8-bit pixels, mapped to any other mode using a color palette); RGB (3x8-bit pixels, true color); RGBA (4x8-bit pixels, true color with transparency mask); CMYK (4x8-bit pixels, color separation); YCbCr (3x8-bit pixels, color video format).', keys:['1-bit','one pixel per byte','l','8-bit','p','color palette','rgb','true color','rgba','transparency mask','cmyk','color separation','ycbcr','color video']}
]});

/* ---------------- TOPIC 9 ---------------- */
TOPICS.push({
id:'ml', emoji:'🤖', color:'#9b7bff', group:'Images', title:'Images as NumPy Arrays & Machine Learning', slides:'Slides 59–65',
learn:[
{t:'ML sees images as NumPy arrays', s:'59, 60', html:`
<div class="simple"><ul><li>Machine learning algorithms work with images as <span class="hl">NumPy arrays of pixel data</span>.</li><li><span class="hc">imread()</span> loads the image as an array of pixels directly; <span class="hc">imshow()</span> displays an array of pixels as an image.</li></ul></div>
<pre class="code">${hl(`# load and display an image with Matplotlib
from matplotlib import image
from matplotlib import pyplot
# load image as pixel array
data = image.imread('Sydney-Opera-House.jpg')
# summarize shape of the pixel array
print(data.shape)
# display the array of pixels as an image
pyplot.imshow(data)
pyplot.show()`)}</pre><pre class="code out">(360, 640, 3)</pre>
<div class="tip"><span class="e">⚠️</span><div>NumPy shape = <b>(height, width, channels)</b> = (360, 640, 3). PIL size = <b>(width, height)</b> = (640, 360). Classic exam trap!</div></div>`},
{t:'Split the R, G, B channels', s:'61', html:`
<pre class="code">${hl(`import numpy as np

im_R = data.copy()
im_R[:, :, (1, 2)] = 0
im_G = data.copy()
im_G[:, :, (0, 2)] = 0
im_B = data.copy()
im_B[:, :, (0, 1)] = 0

im_RGB = np.concatenate((im_R, im_G, im_B), axis=1)
im = Image.fromarray(im_RGB)
im`)}</pre>
<div class="imgop"><div class="tint" style="--tc:#ff0000;width:160px">${scene()}</div><div class="tint" style="--tc:#00ff00;width:160px">${scene()}</div><div class="tint" style="--tc:#0000ff;width:160px">${scene()}</div></div>
<div class="tip"><span class="e">🎯</span><div>Channel index: <b>0 = R, 1 = G, 2 = B</b>. To keep RED, zero out (1, 2). <b>axis=1</b> joins them side by side (width grows).</div></div>`},
{t:'What the computer sees', s:'62', html:`
<div class="grid2"><div><div class="numgrid" id="ng"></div><p class="center slides">“What the computer sees”: just numbers</p></div>
<div class="mini"><b>image classification</b> →
<div class="prob">cat<i style="width:164px"></i>82%</div><div class="prob">dog<i style="width:30px"></i>15%</div><div class="prob">hat<i style="width:6px"></i>2%</div><div class="prob">mug<i style="width:3px"></i>1%</div></div></div>`,
 init(el){const g=el.querySelector('#ng');const tick=()=>{let s='';for(let r=0;r<10;r++){for(let c=0;c<14;c++)s+=String(Math.floor(Math.random()*100)).padStart(2,'0')+' ';s+='\n';}g.textContent=s;};tick();timers.push(setInterval(tick,700));}},
{t:'Cats vs. Dogs', s:'63', html:`
<div class="vis">${flow([['🐱 CAT / 🐶 DOG','(labeled photos)'],'>',['⋮⋮ layers','network learns'],'>','⋮','>',['OUTPUT','cat or dog']])}</div>
<div class="simple">Labeled photos go into a neural network (layers of neurons getting smaller) that outputs the class.</div>`},
{t:'ML vs. DL', s:'64', html:`
<div class="vis"><b class="hc">Machine Learning</b>${flow(['🧍 Input image','>',['👨‍💻 Feature Extraction','by a human'],'>',['🕸️ Classification','model'],'>','Person or Not'])}</div>
<div class="vis"><b class="hp">Deep Learning</b>${flow(['🧍 Input image','>',['🕸️🕸️ Feature Extraction + Classification','one network'],'>','Person or Not'])}</div>
<div class="tip"><span class="e">🧠</span><div>Difference: in ML features are extracted <b>separately (manually)</b>; in DL the network does <b>feature extraction + classification together</b>.</div></div>`},
{t:'Visual Character Recognition with ANN', s:'65', html:`
<div class="simple">The letter <b>A</b> is digitized into <span class="hl">6 X 8 = 48 digital cells</span>, each a single colour: black or white. Encode: <b>+1 for each black pixel</b>, <b>0 for each white pixel</b> → the <b>binary image matrix</b> (Fig. c).</div>
<div class="vis"><div class="grid2" style="align-items:center"><div><div class="chargrid" id="cg"></div><div class="row" style="justify-content:center;margin-top:8px"><button class="btn sm ghost" id="cgA">Draw “A”</button><button class="btn sm ghost" id="cgC">Clear</button></div></div><div><div class="matrix" id="cm"></div><p class="center" id="cs" style="font-weight:800"></p></div></div><p class="center slides">Tap cells to paint. (a) letter → (b) grid → (c) binary matrix — the pattern is copied from the slide’s Fig. (c).</p></div>
<div class="tip"><span class="e">⚠️</span><div>Look closely at the slide’s picture: its matrix (c) is drawn with <b>9 rows</b> of 6, but the slide’s <b>text says 6X8 = 48</b> cells. For the exam, write the slide’s words: <b>“digitized into 6X8=48 digital cells”</b>.</div></div>`,
 init(el){const G=el.querySelector('#cg'),M=el.querySelector('#cm'),S=el.querySelector('#cs');const A='001100001100011110010010011110110011100001100001100001';let st=A.split('').map(Number);
  const draw=()=>{G.innerHTML=st.map((v,i)=>`<b class="${v?'on':''}" data-i="${i}">${v}</b>`).join('');let m='';for(let r=0;r<st.length/6;r++)m+=st.slice(r*6,r*6+6).join(' ')+'\n';M.textContent=m;S.innerHTML=`${st.length} cells drawn · black (1) = ${st.filter(x=>x).length} · white (0) = ${st.filter(x=>!x).length}`;
   G.querySelectorAll('b').forEach(b=>b.onclick=()=>{st[+b.dataset.i]^=1;draw();});};
  el.querySelector('#cgA').onclick=()=>{st=A.split('').map(Number);draw();};el.querySelector('#cgC').onclick=()=>{st=st.map(()=>0);draw();};draw();}}
],
mem:[
{s:'ML uses NumPy arrays.', x:'Machine learning algorithms work with images as {NumPy arrays} of {pixel data}'},
{s:'imread / imshow.', x:'{imread()} function loads the image an {array of pixels} directly and the {imshow()} function that will {display} an array of pixels as an image.'},
{s:'Shape of the array.', x:'data = image.imread(\'Sydney-Opera-House.jpg\'); print(data.shape) → ({360, 640, 3})'},
{s:'Keep only red channel.', x:'im_R = data.{copy()}; im_R[:, :, {(1, 2)}] = 0'},
{s:'Join channels side by side.', x:'im_RGB = np.{concatenate}((im_R, im_G, im_B), axis={1}); im = Image.{fromarray}(im_RGB)'},
{s:'Image classification example.', x:'What the computer sees = {numbers}; image classification → {82% cat}, 15% dog, 2% hat, 1% mug'},
{s:'ML vs DL.', x:'Machine Learning: Input image → {Feature Extraction} → {Classification} → Output (Person or Not). Deep Learning: Input image → {Feature Extraction + Classification} → Output'},
{s:'Character recognition 1.', x:'The alphabet A has been digitized into {6X8=48} digital cells, each has a single color, either {black} or {white}.'},
{s:'Character recognition 2.', x:'We then encode this information in a form meaningful to a computer. For this, we assign a value {+1} to each {black} pixel and {0} to each {white} pixel and create the {binary image matrix}'}
],
mnemo:'🤖 <b>imREAD = read into array, imSHOW = show array</b>. Shape is <b>H-W-C</b> (360, 640, 3) — “<b>H</b>ow <b>W</b>ide <b>C</b>olours”. Channels <b>0-1-2 = R-G-B</b>. Letter A: <b>6×8 = 48</b>, black = <b>1</b>, white = <b>0</b>.',
code:[
{type:'fill', t:'Load as a pixel array', src:`from matplotlib import image
from matplotlib import pyplot
data = image.{{imread}}('Sydney-Opera-House.jpg')
print(data.{{shape}})
pyplot.{{imshow}}(data)
pyplot.show()`, why:'imread → NumPy array; shape → (360, 640, 3); imshow displays it.'},
{type:'fill', t:'Keep only the green channel', src:`im_G = data.copy()
im_G[:, :, {{(0, 2)|(0,2)}}] = 0`, why:'Green is channel 1, so zero out channels 0 (R) and 2 (B).'},
{type:'fill', t:'Combine channel images', src:`im_RGB = np.{{concatenate}}((im_R, im_G, im_B), axis={{1}})
im = Image.{{fromarray}}(im_RGB)`, why:'concatenate along axis=1 (width); Image.fromarray converts the array back to a PIL image.'},
{type:'mcq', q:'print(data.shape) outputs…', o:['(640, 360)','(360, 640, 3)','(640, 360, 3)','(3, 360, 640)'], a:1, why:'(height, width, channels).'},
{type:'mcq', q:'im_B[:, :, (0, 1)] = 0 keeps which colour?', o:['Red','Green','Blue','None'], a:2, why:'Zeroing R (0) and G (1) leaves Blue.'}
],
calc:[
{t:'Shape after concatenate', steps:['Each channel image: (360, 640, 3)','axis=1 is the WIDTH axis → widths add: 640 + 640 + 640 = 1920','Result shape = <b>(360, 1920, 3)</b>'], q:'What is the WIDTH (second number) of im_RGB?', a:1920},
{t:'How many numbers in an image array?', steps:['Shape (360, 640, 3)','360 × 640 = 230,400 pixels','× 3 channels = <b>691,200</b> values'], q:'How many PIXELS (not values) does the 640×360 image have?', a:230400},
{t:'Character grid', steps:['Grid 6 wide × 8 tall = <b>48</b> cells','Black → +1, white → 0','Number of 1s in the matrix = number of black cells'], q:'If a letter were digitized into a 5 × 7 grid, how many digital cells?', a:35}
],
test:[
{type:'mcq', q:'Which function displays an array of pixels as an image?', o:['imread()','imshow()','open()','fromarray()'], a:1, why:'imshow()'},
{type:'mcq', q:'In the character recognition example, black pixels are encoded as…', o:['0','+1','-1','255'], a:1, why:'+1 for black, 0 for white.'},
{type:'mcq', q:'Main difference between ML and DL in the slides:', o:['DL does feature extraction + classification together','ML needs no input image','DL has no output','ML does not classify'], a:0, why:'DL: Feature Extraction + Classification in one.'},
{type:'mcq', q:'In the image classification example, the top prediction is…', o:['15% dog','82% cat','2% hat','1% mug'], a:1, why:'82% cat.'},
{type:'calc', q:'In the character recognition example, the letter A is digitized into a grid <b>6 cells wide</b> and <b>8 cells tall</b>. Calculate how many digital cells there are.', a:48, why:'6 × 8 = <b>48</b> digital cells (slide wording: “6X8=48 digital cells”).'},
{type:'word', q:'ML algorithms work with images as ______ arrays of pixel data.', a:['numpy'], why:'NumPy arrays'},
{type:'word', q:'Which function loads the image as an array of pixels directly?', a:['imread','imread()','image.imread'], why:'imread()'},
{type:'exam', q:'How do machine learning algorithms work with images? Explain imread() and imshow().', model:'Machine learning algorithms work with images as NumPy arrays of pixel data. The imread() function loads the image as an array of pixels directly and the imshow() function will display an array of pixels as an image. e.g. data = image.imread(\'Sydney-Opera-House.jpg\'); print(data.shape) → (360, 640, 3); pyplot.imshow(data); pyplot.show().', keys:['numpy arrays','pixel data','imread','array of pixels','imshow','display']},
{type:'exam', q:'Explain visual character recognition using artificial neural networks (letter A example).', model:'The alphabet A has been digitized into 6X8=48 digital cells, each has a single color, either black or white. We then encode this information in a form meaningful to a computer: we assign a value +1 to each black pixel and 0 to each white pixel and create the binary image matrix (Fig. c).', keys:['6x8|6 x 8','48','black','white','+1|1','0','binary image matrix|binary matrix']},
{type:'exam', q:'Compare Machine Learning and Deep Learning pipelines for images.', model:'Machine Learning: Input image → Feature Extraction → Classification → Output (Person or Not). Deep Learning: Input image → Feature Extraction + Classification (done together by the network) → Output (Person or Not).', keys:['input image','feature extraction','classification','output','feature extraction + classification|together']}
]});

/* ---------------- TOPIC 10 ---------------- */
TOPICS.push({
id:'txt', emoji:'📝', color:'#ffd23f', group:'Text', title:'ETL with Textual Data & Text Classification', slides:'Slides 66–71',
learn:[
{t:'Pandas string functions', s:'66', html:`
<div class="simple">Pandas provides a set of <b>string functions</b> which make it easy to operate on string data (used as <code>.str.function()</code>).</div>
<div class="grid2">
<div class="mini"><b>lower()</b> → strings to lower case<br><b>upper()</b> → strings to upper case<br><b>len()</b> → string length<br><b>split(' ')</b> → splits each string with the pattern<br><b>contains(pattern)</b> → True if the substring is in the element, else False<br><b>replace(a,b)</b> → replaces value a with value b<br><b>cat(sep=' ')</b> → concatenates elements with the separator</div>
<div class="mini" style="--d:.2s"><b>find(pattern)</b> → first position of the first occurrence<br><b>findall(pattern)</b> → list of all occurrences<br><b>swapcase</b> → swaps lower/upper<br><b>islower()</b> → all lower case? Boolean<br><b>isupper()</b> → all upper case? Boolean<br><b>isnumeric()</b> → all numeric? Boolean</div></div>`},
{t:'Playground – try them!', s:'66', html:`<div class="playground vis"><input id="pgin" value="William Rick"><div class="fnbtns" id="pgb"></div><div class="out" id="pgo">Tap a function ☝️</div></div>`,
 init(el){const inp=el.querySelector('#pgin'),o=el.querySelector('#pgo');const F={
  'lower()':s=>s.toLowerCase(),'upper()':s=>s.toUpperCase(),'len()':s=>s.length,"split(' ')":s=>JSON.stringify(s.split(' ')).replace(/"/g,"'"),
  "contains('Rick')":s=>s.includes('Rick')?'True':'False',"replace('i','I')":s=>s.split('i').join('I'),"find('i')":s=>s.indexOf('i'),"findall('i')":s=>JSON.stringify(s.match(/i/g)||[]).replace(/"/g,"'"),
  'swapcase()':s=>[...s].map(c=>c===c.toUpperCase()?c.toLowerCase():c.toUpperCase()).join(''),'islower()':s=>/[a-z]/.test(s)&&s===s.toLowerCase()?'True':'False','isupper()':s=>/[A-Z]/.test(s)&&s===s.toUpperCase()?'True':'False','isnumeric()':s=>/^[0-9]+$/.test(s)?'True':'False'};
  el.querySelector('#pgb').innerHTML=Object.keys(F).map(k=>`<button>.str.${k}</button>`).join('');
  el.querySelectorAll('#pgb button').forEach((b,i)=>b.onclick=()=>{const k=Object.keys(F)[i];o.textContent=`'${inp.value}'.str.${k}  →  ${F[k](inp.value)}`;snd(true);});}},
{t:'Series example', s:'67', html:`
<pre class="code">${hl(`import pandas as pd
import numpy as np

s = pd.Series(['Tom', 'William Rick', 'John',
               'Alber@t', np.nan, '1234',
               'SteveSmith'])
s`)}</pre>
<div class="vis">${tbl(['','s','s.str.lower()','s.str.upper()','s.str.isnumeric()'],[['0','Tom','tom','TOM','False'],['1','William Rick','william rick','WILLIAM RICK','False'],['2','John','john','JOHN','False'],['3','Alber@t','alber@t','ALBER@T','False'],['4','NaN','NaN','NaN','NaN'],['5','1234','1234','1234','True'],['6','SteveSmith','stevesmith','STEVESMITH','False']],(r,c)=>r===5&&c===4)}</div>
<pre class="code">${hl(`s.str.cat(sep='_')`)}</pre><pre class="code out">'Tom_William Rick_John_Alber@t_1234_SteveSmith'</pre>
<div class="tip"><span class="e">👀</span><div>NaN stays NaN in lower/upper/isnumeric, and <b>cat() skips the NaN</b>.</div></div>`},
{t:'Sentences example', s:'68', html:`
<pre class="code">${hl(`# Read text data to a dataframe
time_sentences = ["Monday: The doctor's appointment is at 2:45pm.",
                  "Tuesday: The dentist's appointment is at 11:30 am.",
                  "Wednesday: At 7:00pm, there is a basketball game!",
                  "Thursday: Be back home by 11:15 pm at the latest.",
                  "Friday: Take the train at 08:10 am, arrive at 09:00am."]
df = pd.DataFrame(time_sentences, columns=['text'])`)}</pre>
<div class="vis">${tbl(['','findall(\'am\')','contains(\'appointment\')','split() → len()'],[['0 Monday','[]','True','7'],['1 Tuesday','[am]','True','8'],['2 Wednesday','[am]','False','8'],['3 Thursday','[]','False','10'],['4 Friday','[am, am]','False','10']])}</div>
<pre class="code">${hl(`df['text'].str.findall('am')
# find which entries contain the word 'appointment'
df['text'].str.contains('appointment')
# split the text into tokens
splits = df['text'].str.split()
# the number of tokens for each string in df['text']
splits.str.len()
df['text'].str.replace('am','AM')`)}</pre>
<div class="tip"><span class="e">😄</span><div>Trap: “basketball g<b>am</b>e” also matches 'am' → findall gives [am] for Wednesday, and replace gives “basketball g<b>AM</b>e!”.</div></div>`},
{t:'Text classification task', s:'69', html:`
<div class="vis">${flow([['📄 Documents & Categories','(Labels)'],'>',['🔴 Machine Learning Algorithm','Model Training'],'>','Publish Model','>',['🟣 Trained Model','Model Serving'],'>','🟨 Text Categories'])}
<p class="center slides">New Documents → go into the Trained Model (Model Serving) → Text Categories</p></div>`},
{t:'Binary vs multi-class', s:'70, 71', html:`
<div class="grid2"><div class="mini"><b>Binary Text Classification</b><br>✉️ emails → <b>CLASSIFIER</b> → 📥 INBOX or 🚫 SPAM FOLDER (2 classes)</div>
<div class="mini" style="--d:.2s"><b>Multi-Class Text Classification</b><br>📚 Documents data set → <b>Classification System</b> → Art · Business · Culture · Entertainment<br><i>“A simple example algorithm framework for text categorization.”</i></div></div>`}
],
mem:[
{s:'Pandas string functions.', x:'Pandas provides a set of {string functions} which make it easy to operate on {string data}'},
{s:'lower, upper, len.', x:'lower() : Converts strings in the Series/Index to {lower case}. upper() : Converts strings in the Series/Index to {upper case}. len() : Computes {String length}().'},
{s:'split, contains.', x:'split(\' \') : Splits each string with the given {pattern}. contains(pattern) : Returns a {Boolean} value True for each element if the {substring} contains in the element, else False.'},
{s:'replace, cat.', x:'replace(a,b) : Replaces the value {a} with the value {b}. cat(sep=\' \') : {Concatenates} the series/index elements with given {separator}.'},
{s:'find, findall.', x:'find(pattern) : Returns the {first position} of the first occurrence of the pattern. findall(pattern) : Returns a {list of all occurrence} of the pattern.'},
{s:'swapcase, islower, isupper, isnumeric.', x:'swapcase : {Swaps the case} lower/upper. islower() : Checks whether all characters in each string are in {lower case}. isupper() : … {upper case}. isnumeric() : … are {numeric}. Returns {Boolean}.'},
{s:'Series cat output.', x:'s.str.cat(sep=\'_\') → {\'Tom_William Rick_John_Alber@t_1234_SteveSmith\'}'},
{s:'Text classification pipeline.', x:'Documents & Categories ({Labels}) → {Machine Learning Algorithm} (Model Training) → {Publish Model} → Trained Model ({Model Serving}) ← {New Documents} → {Text Categories}'},
{s:'Binary vs multi-class.', x:'Binary: emails → {CLASSIFIER} → {INBOX} / {SPAM FOLDER}. Multi-class: Documents data set → {Classification System} → Art, Business, Culture, Entertainment'}
],
mnemo:'📝 Case trio: <b>lower / upper / swapcase</b>. Checkers (return Boolean): <b>is-lower, is-upper, is-numeric, contains</b>. Searchers: <b>find = first position</b>, <b>findall = list of all</b>. Glue: <b>cat(sep)</b>. Pipeline: <b>Train → Publish → Serve → Categories</b>.',
code:[
{type:'fill', t:'Series string ops', src:`s = pd.Series(['Tom', 'William Rick', 'John', 'Alber@t', np.nan, '1234', 'SteveSmith'])
s.str.{{lower}}()
s.str.{{isnumeric}}()
s.str.{{cat}}(sep='_')`, why:'lower(), isnumeric(), cat(sep=\'_\').'},
{type:'fill', t:'Sentence ops', src:`df = pd.DataFrame(time_sentences, columns=['text'])
df['text'].str.{{findall}}('am')
df['text'].str.{{contains}}('appointment')
splits = df['text'].str.{{split}}()
splits.str.{{len}}()
df['text'].str.{{replace}}('am','AM')`, why:'findall, contains, split, len, replace.'},
{type:'mcq', q:"s.str.isnumeric() for '1234' returns…", o:['False','True','NaN','1234'], a:1, why:'All characters are numeric → True.'},
{type:'mcq', q:"s.str.cat(sep='_') output:", o:["'Tom_William Rick_John_Alber@t_NaN_1234_SteveSmith'","'Tom_William Rick_John_Alber@t_1234_SteveSmith'","'Tom William Rick John Alber@t 1234 SteveSmith'","['Tom','William Rick',...]"], a:1, why:'cat skips NaN.'},
{type:'mcq', q:"df['text'].str.findall('am') for Friday (\"…at 08:10 am, arrive at 09:00am.\") gives…", o:['[]','[am]','[am, am]','2'], a:2, why:'two occurrences.'}
],
calc:[
{t:'Counting tokens with split()', steps:['Monday sentence: “Monday: The doctor\'s appointment is at 2:45pm.”','split() on spaces → Monday: | The | doctor\'s | appointment | is | at | 2:45pm.','Count = <b>7</b>'], q:'How many tokens in “Thursday: Be back home by 11:15 pm at the latest.”?', a:10},
{t:'Counting matches with findall()', steps:['Tuesday: “…at 11:30 am.” → [am] → 1','Wednesday: “…basketball game!” → g-am-e → [am] → 1','Friday: “08:10 am … 09:00am.” → [am, am] → 2'], q:'Count the \'am\' matches that findall(\'am\') returns across all 5 sentences:<br><span class="mono" style="font-size:13px">0 Monday: The doctor\'s appointment is at 2:45pm.<br>1 Tuesday: The dentist\'s appointment is at 11:30 am.<br>2 Wednesday: At 7:00pm, there is a basketball game!<br>3 Thursday: Be back home by 11:15 pm at the latest.<br>4 Friday: Take the train at 08:10 am, arrive at 09:00am.</span>', a:4},
{t:'len() of a string', steps:["'William Rick' → W-i-l-l-i-a-m (7) + space (1) + R-i-c-k (4)",'len = <b>12</b> (spaces count!)'], q:"What is the len() of 'SteveSmith'?", a:10}
],
test:[
{type:'mcq', q:'Which function “Returns a list of all occurrence of the pattern”?', o:['find()','findall()','contains()','split()'], a:1, why:'findall(pattern).'},
{type:'mcq', q:'Which function returns the FIRST position of the first occurrence?', o:['find()','findall()','len()','cat()'], a:0, why:'find(pattern).'},
{type:'mcq', q:'Emails → CLASSIFIER → INBOX or SPAM FOLDER is an example of…', o:['Multi-class text classification','Binary text classification','Resampling','Image classification'], a:1, why:'Two classes → binary.'},
{type:'mcq', q:"df['text'].str.contains('appointment') returns which data type?", o:['int64','bool','object','float64'], a:1, why:'Name: text, dtype: bool.'},
{type:'mcq', q:'In the text classification task, after Model Training the model is…', o:['deleted','published → Trained Model (Model Serving)','converted to an image','resampled'], a:1, why:'Publish Model → Trained Model (Model Serving).'},
{type:'word', q:'Which function swaps lower and upper case?', a:['swapcase','swapcase()'], why:'swapcase'},
{type:'word', q:'Which function concatenates the series elements with a given separator?', a:['cat','cat()'], why:'cat(sep=\' \')'},
{type:'word', q:'Multi-class example categories: Art, Business, Culture and ______.', a:['entertainment'], why:'Entertainment'},
{type:'exam', q:'List 6 pandas string functions and what they do.', model:'lower(): converts strings in the Series/Index to lower case; upper(): converts to upper case; len(): computes string length; split(\' \'): splits each string with the given pattern; contains(pattern): returns a Boolean value True for each element if the substring contains in the element, else False; replace(a,b): replaces the value a with the value b; cat(sep=\' \'): concatenates the series/index elements with given separator; find(pattern): returns the first position of the first occurrence; findall(pattern): returns a list of all occurrence; swapcase: swaps the case; islower()/isupper()/isnumeric(): check all characters, return Boolean.', keys:['lower','upper','len','split','contains','replace','cat','find','findall','swapcase','islower|isupper|isnumeric','boolean']},
{type:'exam', q:'Describe the text classification task pipeline and give binary and multi-class examples.', model:'Documents & Categories (Labels) → Machine Learning Algorithm (Model Training) → Publish Model → Trained Model (Model Serving); New Documents go into the trained model → Text Categories. Binary text classification: emails → classifier → inbox or spam folder. Multi-class text classification: documents data set → classification system → Art, Business, Culture, Entertainment.', keys:['labels','machine learning algorithm','model training','publish','trained model','model serving','new documents','text categories','spam','inbox','art|business|culture|entertainment']}
]});
