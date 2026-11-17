
/* ---------------- TOPIC 5 ---------------- */
TOPICS.push({
id:'dt', emoji:'⏰', color:'#ff9f43', group:'Time series', title:'Dates & Times in Python (datetime, NumPy, Pandas)', slides:'Slides 30–34',
learn:[
{t:'The dataset: OPSD', s:'30', html:`
<div class="simple"><b>OPSD = Open Power Systems Data</b> (Germany). Electricity production and consumption are reported <b>daily</b> in <span class="hl">gigawatt-hours (GWh)</span>.</div>
<div class="vis">${tbl(['','Date','Consumption','Wind','Solar','Wind+Solar'],[['4378','2017-12-27','1263.94091','394.507','16.530','411.037'],['4379','2017-12-28','1299.86398','506.424','14.162','520.586'],['4380','2017-12-29','1295.08753','584.277','29.854','614.131'],['4381','2017-12-30','1215.44897','721.247','7.467','728.714'],['4382','2017-12-31','1107.11488','721.176','19.980','741.156']])}</div>
<div class="grid2"><div class="mini"><b>Date</b> — the date (yyyy-mm-dd format)<br><b>Consumption</b> — electricity consumption in GWh<br><b>Wind</b> — wind power production in GWh<br><b>Solar</b> — solar power production in GWh<br><b>Wind+Solar</b> — sum of wind and solar power production in GWh</div>
<div class="mini"><b>df_power.dtypes</b><br><span class="mono">Date object<br>Consumption float64<br>Wind float64<br>Solar float64<br>Wind+Solar float64</span><br><span class="hp">Date is only text (object) until we parse it!</span></div></div>`},
{t:'Python’s datetime library – 4 objects', s:'31', html:`
<div class="grid2">
<div class="mini"><b>⏱️ time</b><br>only time: hours, minutes, seconds, microseconds</div>
<div class="mini" style="--d:.1s"><b>📅 date</b><br>only year, month and day</div>
<div class="mini" style="--d:.2s"><b>📆⏱️ datetime</b><br>all components of time and date</div>
<div class="mini" style="--d:.3s"><b>↔️ timedelta</b><br>an amount of time with a maximum unit of <b>days</b> (delta = difference)</div></div>`},
{t:'NumPy datetime64 & timedelta64', s:'31', html:`
<div class="simple"><ul><li>NumPy has <b>no separate</b> date and time objects – just <b>one datetime64</b> object for a single moment in time.</li>
<li>Python’s datetime has <b>microsecond</b> precision (one-millionth of a second).</li>
<li>NumPy datetime64 lets you set precision from <b>hours</b> all the way to <span class="hl">attoseconds (10^-18, one quintillionth of a second)</span>.</li>
<li>Its constructor is <b>more flexible</b> and takes a variety of inputs.</li>
<li><b>timedelta64</b> = differences in times in different units (days, hours, minutes, seconds); can be <b>positive and negative</b>.</li></ul></div>
<div class="vis">${flow(['hours','>','minutes','>','seconds','>','micro (10⁻⁶)','>','… attoseconds (10⁻¹⁸)'])}</div>`},
{t:'Understanding timedelta64', s:'32', html:`
<div class="simple">timedelta64 = a <b>duration</b> or difference between two datetime objects. Sign tells the <b>direction</b>.</div>
<div class="vis"><svg viewBox="0 0 400 90" style="width:100%;max-width:460px;display:block;margin:auto"><line x1="20" y1="45" x2="380" y2="45" stroke="#a9aee0" stroke-width="2"/><circle cx="200" cy="45" r="7" fill="#ffd23f"/><text x="200" y="75" fill="#ffd23f" font-size="12" text-anchor="middle">now</text>
<path d="M200 30 Q290 0 370 30" stroke="#3ddc84" fill="none" stroke-width="3" class="flowdash"/><text x="290" y="14" fill="#3ddc84" font-size="12" text-anchor="middle">np.timedelta64(10, 'D') → 10 days in the future</text>
<path d="M200 60 Q160 85 110 60" stroke="#ff5a6e" fill="none" stroke-width="3" class="flowdash"/><text x="120" y="88" fill="#ff5a6e" font-size="12" text-anchor="middle">np.timedelta64(-5, 'D') → 5 days in the past</text></svg></div>
<pre class="code">${hl(`import numpy as np
# Create two datetime objects
date1 = np.datetime64('2023-11-03')
date2 = np.datetime64('2023-11-08')
# Calculate the time difference
time_delta = date2 - date1
print(time_delta)  # Output: 5 days`)}</pre>`},
{t:'Pandas Timestamp & to_datetime()', s:'33', html:`
<div class="simple">Pandas builds on all these tools to give a <span class="hl">Timestamp</span> object = the <b>efficient storage</b> and <b>vectorized interface</b> of numpy.datetime64.<br><span class="hc">to_datetime()</span> creates Timestamps from strings in a <b>wide variety</b> of date/time formats.</div>
<pre class="code">${hl(`pd.to_datetime('2018-01-15 3:45pm')`)}</pre><pre class="code out">Timestamp('2018-01-15 15:45:00')</pre>
<pre class="code">${hl(`pd.to_datetime('7/8/1952')`)}</pre><pre class="code out">Timestamp('1952-07-08 00:00:00')</pre>
<pre class="code">${hl(`pd.to_datetime(['2018-01-05', '7/8/1952', 'Oct 10, 1995'])`)}</pre><pre class="code out">DatetimeIndex(['2018-01-05', '1952-07-08', '1995-10-10'], dtype='datetime64[ns]', freq=None)</pre>
<div class="tip"><span class="e">👀</span><div>One string → <b>Timestamp</b>. A list → <b>DatetimeIndex</b>. ‘7/8/1952’ is read as month/day → July 8.</div></div>`},
{t:'Parse Date – two ways', s:'34', html:`
<div class="simple">Turn the Date column from <span class="hp">object</span> into <span class="hg">datetime64[ns]</span>:</div>
<div class="mini"><b>Way 1 – after loading</b><pre class="code">${hl(`df_power = pd.read_csv("https://raw.githubusercontent.com/jenfly/opsd/master/opsd_germany_daily.csv")
df_power['Date']=pd.to_datetime(df_power['Date'])
df_power.dtypes`)}</pre></div>
<div class="mini" style="margin-top:8px;--d:.2s"><b>Way 2 – while loading</b><pre class="code">${hl(`df_power = pd.read_csv("https://raw.githubusercontent.com/jenfly/opsd/master/opsd_germany_daily.csv",parse_dates=['Date'])
df_power.dtypes`)}</pre></div>
<pre class="code out">Date           datetime64[ns]
Consumption           float64
Wind                  float64
Solar                 float64
Wind+Solar            float64
dtype: object</pre>`}
],
mem:[
{s:'OPSD dataset meaning & units.', x:'OPSD: {Open Power Systems Data}. Electricity production and consumption are reported {daily} in {gigawatt-hours (GWh)}.'},
{s:'OPSD columns.', x:'Date — the date ({yyyy-mm-dd} format); Consumption — electricity {consumption} in GWh; Wind — wind power production in GWh; Solar — solar power production in GWh; Wind+Solar — {sum} of wind and solar power production in GWh'},
{s:'datetime library has 4 objects.', x:'The datetime standard library has four main objects: {time}, {date}, {datetime}, {timedelta}'},
{s:'time & date objects.', x:'time - only time, measured in {hours, minutes, seconds and microseconds}; date - only {year, month and day}'},
{s:'datetime & timedelta objects.', x:'datetime - {All components} of time and date; timedelta - An amount of time with a maximum unit of {days} (delta means {difference})'},
{s:'NumPy has just one datetime64 object.', x:'NumPy has {no separate} date and time objects, just a single {datetime64} object to represent a {single moment in time}. The datetime module\'s datetime object has {microsecond} precision (one-millionth of a second).'},
{s:'datetime64 precision.', x:'NumPy\'s datetime64 object allows you to set its precision from {hours} all the way to {attoseconds} (10 ^ -18, one {quintillionth} of a second). It\'s constructor is more {flexible} and can take a variety of inputs.'},
{s:'timedelta64.', x:'timedelta64 objects → {differences in times}, expressed in different units, e.g. days, hours, minutes, seconds. They can be both {positive} and {negative}.'},
{s:'Positive vs negative timedelta64.', x:'Positive timedelta64: represents a time difference in the {future} (np.timedelta64(10, \'D\') = 10 days in the future). Negative: a time difference in the {past} (np.timedelta64(-5, \'D\') = 5 days in the past).'},
{s:'Pandas Timestamp.', x:'Pandas builds upon all the tools to provide a {Timestamp} object, which combines the {efficient storage} and {vectorized interface} of {numpy.datetime64}.'},
{s:'to_datetime().', x:'{to_datetime()} function to create Timestamps from {strings} in a wide variety of date/time formats'}
],
mnemo:'⏰ datetime’s 4 objects = <b>“T-D-D-T”</b>: time, date, datetime, timedelta. Precision ladder: Python = <b>micro</b>, NumPy = up to <b>atto</b> (10⁻¹⁸). Pandas <b>Timestamp</b> = NumPy’s <b>storage + vectorized</b> powers.',
code:[
{type:'fill', t:'Load the OPSD data', src:`df_power = pd.{{read_csv}}("https://raw.githubusercontent.com/jenfly/opsd/master/opsd_germany_daily.csv")
df_power.{{tail}}(5)`, why:'pd.read_csv loads the CSV; tail(5) shows the last 5 rows (4378–4382).'},
{type:'fill', t:'Parse the Date column (way 1)', src:`df_power['Date']=pd.{{to_datetime}}(df_power['Date'])
df_power.{{dtypes}}`, why:'to_datetime converts the strings → datetime64[ns]. dtypes shows each column’s type.'},
{type:'fill', t:'Parse dates while reading (way 2)', src:`df_power = pd.read_csv("https://raw.githubusercontent.com/jenfly/opsd/master/opsd_germany_daily.csv",{{parse_dates}}=['Date'])`, why:'parse_dates=[\'Date\'] tells read_csv to convert that column.'},
{type:'fill', t:'timedelta64 in NumPy', src:`import numpy as np
date1 = np.{{datetime64}}('2023-11-03')
date2 = np.datetime64('2023-11-08')
time_delta = date2 - date1
print(time_delta)  # Output: {{5 days|5days}}`, why:'Subtracting two datetime64 gives a timedelta64 of 5 days.'},
{type:'mcq', q:'Before parsing, what is the dtype of the Date column after pd.read_csv?', o:['datetime64[ns]','object','float64','Timestamp'], a:1, why:'df_power.dtypes shows Date → object.'},
{type:'mcq', q:'Output of pd.to_datetime(\'2018-01-15 3:45pm\')?', o:["Timestamp('2018-01-15 03:45:00')","Timestamp('2018-01-15 15:45:00')","DatetimeIndex(['2018-01-15'])","'2018-01-15 3:45pm'"], a:1, why:'3:45pm → 15:45:00, and a single string gives a Timestamp.'},
{type:'mcq', q:'Output type of pd.to_datetime([\'2018-01-05\', \'7/8/1952\', \'Oct 10, 1995\'])?', o:['Timestamp','DatetimeIndex with dtype datetime64[ns]','list of strings','timedelta64'], a:1, why:"DatetimeIndex(['2018-01-05', '1952-07-08', '1995-10-10'], dtype='datetime64[ns]', freq=None)"}
],
calc:[
{t:'timedelta arithmetic', steps:["date1 = np.datetime64('2023-11-03'), date2 = np.datetime64('2023-11-08')",'date2 − date1 = 8 − 3 = <b>5 days</b> (positive → future)','date1 − date2 = <b>−5 days</b> (negative → past)'], q:"What is np.datetime64('2023-11-03') + np.timedelta64(10, 'D')? (type yyyy-mm-dd)", a:['2023-11-13']},
{t:'How many rows does OPSD have?', steps:['Data runs daily from 2006-01-01 to 2017-12-31 = 12 years','12 × 365 = 4380, plus leap days (2008, 2012, 2016) = +3','Total = <b>4383</b> rows → index 0 … 4382 (the tail shows 4378–4382)'], q:'The last row index is 4382. How many rows are there?', a:4383},
{t:'Precision powers', steps:['microsecond = 10⁻⁶ s (Python datetime)','attosecond = 10⁻¹⁸ s (NumPy datetime64 max)','10⁻⁶ ÷ 10⁻¹⁸ = 10¹² → NumPy can be a trillion times finer'], q:'An attosecond is 10 to the power of what? (type the number)', a:-18, alts:[1e-18]}
],
test:[
{type:'mcq', q:'Which datetime object holds ONLY year, month and day?', o:['time','date','datetime','timedelta'], a:1, why:'date - only year, month and day.'},
{type:'mcq', q:'NumPy’s datetime64 precision can go from hours all the way to…', o:['microseconds','nanoseconds','attoseconds','days'], a:2, why:'attoseconds (10^-18, one quintillionth of a second).'},
{type:'mcq', q:'The Pandas Timestamp combines…', o:['the efficient storage and vectorized interface of numpy.datetime64','time and timedelta','strings and floats','the date and time objects of NumPy'], a:0, why:'Slide 33.'},
{type:'mcq', q:'np.timedelta64(-5, \'D\') represents…', o:['5 days in the future','5 days in the past','5 hours ago','an error'], a:1, why:'Negative timedelta64 → time difference in the past.'},
{type:'word', q:'OPSD stands for Open Power ______ Data.', a:['systems'], why:'Open Power Systems Data.'},
{type:'word', q:'Which pandas function creates Timestamps from strings in many date/time formats?', a:['to_datetime','pd.to_datetime','to_datetime()'], why:'to_datetime()'},
{type:'word', q:'Which read_csv argument parses the Date column while loading?', a:['parse_dates'], why:"parse_dates=['Date']"},
{type:'word', q:'The datetime module\'s datetime object has ______ precision.', a:['microsecond','microseconds'], why:'microsecond precision (one-millionth of a second).'},
{type:'exam', q:'List the four main objects of Python’s datetime standard library.', model:'time - only time, measured in hours, minutes, seconds and microseconds; date - only year, month and day; datetime - all components of time and date; timedelta - an amount of time with a maximum unit of days (delta means difference).', keys:['time','hours','microseconds','date','year, month and day|year month day','datetime','all components','timedelta','maximum unit of days|days','difference']},
{type:'exam', q:'Explain NumPy’s datetime64 and timedelta64 objects.', model:'NumPy has no separate date and time objects, just a single datetime64 object to represent a single moment in time. The datetime module\'s datetime object has microsecond precision. NumPy\'s datetime64 allows you to set its precision from hours all the way to attoseconds (10^-18). Its constructor is more flexible and can take a variety of inputs. timedelta64 objects → differences in times, expressed in different units (days, hours, minutes, seconds); they can be both positive and negative.', keys:['no separate','single moment','microsecond','hours','attoseconds','flexible','variety of inputs','differences in times','positive','negative']},
{type:'exam', q:'Write code to load the OPSD data and convert the Date column to datetime (two ways).', model:"df_power = pd.read_csv(\"https://raw.githubusercontent.com/jenfly/opsd/master/opsd_germany_daily.csv\")\ndf_power['Date'] = pd.to_datetime(df_power['Date'])\n— OR —\ndf_power = pd.read_csv(\"…opsd_germany_daily.csv\", parse_dates=['Date'])\ndf_power.dtypes  → Date datetime64[ns]", keys:['read_csv','to_datetime','parse_dates','dtypes|datetime64']}
]});

/* ---------------- TOPIC 6 ---------------- */
TOPICS.push({
id:'tv', emoji:'🎨', color:'#ff5fa2', group:'Time series', title:'Time Series Transformation & Visualization', slides:'Slides 35–42',
learn:[
{t:'Pull parts out of a Timestamp', s:'35', html:`
<pre class="code">${hl(`Time=df_power['Date'][4378]
print(Time)
print("Day Name:",Time.day_name())
print("Month Name:",Time.month_name())
print("Year:",Time.year)
print("Month:",Time.month)
print("Day:",Time.day)`)}</pre>
<pre class="code out">2017-12-27 00:00:00
Day Name: Wednesday
Month Name: December
Year: 2017
Month: 12
Day: 27</pre>
<div class="tip"><span class="e">👀</span><div><b>day_name()</b> and <b>month_name()</b> are methods (with brackets). <b>year, month, day</b> are attributes (no brackets).</div></div>`},
{t:'Make Date the index', s:'36', html:`
<pre class="code">${hl(`# Set the data column as an index of the dataframe
df_power = df_power.set_index('Date')
df_power.tail(3)`)}</pre>
<div class="vis">${tbl(['Date','Consumption','Wind','Solar','Wind+Solar'],[['2017-12-29','1295.08753','584.277','29.854','614.131'],['2017-12-30','1215.44897','721.247','7.467','728.714'],['2017-12-31','1107.11488','721.176','19.980','741.156']])}</div>`},
{t:'Add Year, Month, Day, WeekNo columns', s:'36', html:`
<pre class="code">${hl(`# Add columns with year, month, day, and week
df_power['Year'] = df_power.index.year
df_power['Month'] = df_power.index.month
df_power['Day'] = df_power.index.day
df_power['WeekNo'] = df_power.index.week

df_power.tail(3)`)}</pre>
<div class="vis">${tbl(['Date','Consumption','Wind','Solar','Wind+Solar','Year','Month','Day','WeekNo'],[['2017-12-29','1295.08753','584.277','29.854','614.131','2017','12','29','52'],['2017-12-30','1215.44897','721.247','7.467','728.714','2017','12','30','52'],['2017-12-31','1107.11488','721.176','19.980','741.156','2017','12','31','52']],(r,c)=>c>4)}</div>`},
{t:'Select by date string', s:'37', html:`
<pre class="code">${hl(`# Select only records in 2015
df_power['2015'].head(5)`)}</pre>
<div class="vis">${tbl(['Date','Consumption','Wind','Solar','Wind+Solar','Year','Month','Day','WeekNo'],[['2015-01-01','1111.336','325.128','17.079','342.207','2015','1','1','1'],['2015-01-02','1300.884','603.558','7.758','611.316','2015','1','2','1'],['2015-01-03','1265.271','462.953','7.236','470.189','2015','1','3','1'],['2015-01-04','1198.854','385.024','19.984','405.008','2015','1','4','1'],['2015-01-05','1449.861','216.543','26.524','243.067','2015','1','5','2']],(r,c)=>r===4&&c===8)}</div>
<div class="tip"><span class="e">📅</span><div>Because Date is the index, a string like <b>'2015'</b> picks the whole year. Note WeekNo jumps to <b>2</b> on 2015-01-05.</div></div>`},
{t:'Visualization 1 – whole Consumption series', s:'38', html:`
<pre class="code">${hl(`opsd_daily['Consumption'].plot(linewidth=0.5);`)}</pre>
<div class="vis">${line(Array.from({length:140},(_,i)=>1300+Math.cos(i/140*12*Math.PI*2)*180+((i*37)%11)*12-60),{w:420,h:120})}<p class="center slides">2006 → 2018: consumption ~800–1600 GWh, repeating every year (seasonality).</p></div>`},
{t:'Visualization 2 – three subplots', s:'39', html:`
<pre class="code">${hl(`cols_plot = ['Consumption', 'Solar', 'Wind']
axes = opsd_daily[cols_plot].plot(marker='.', alpha=0.5, linestyle='None', figsize=(11, 9), subplots=True)
for ax in axes:
    ax.set_ylabel('Daily Totals (GWh)')`)}</pre>
<div class="grid2"><div class="mini"><b>marker='.'</b> → dots</div><div class="mini"><b>alpha=0.5</b> → half transparent</div><div class="mini"><b>linestyle='None'</b> → no lines</div><div class="mini"><b>figsize=(11, 9)</b> · <b>subplots=True</b> → one plot per column</div></div>`},
{t:'Visualization 3 – zoom in with .loc', s:'40–42', html:`
<pre class="code">${hl(`# Consumption in 2016
ax = df_power.loc['2016', 'Consumption'].plot()
ax.set_ylabel('Consumption (GWh)');`)}</pre>
<pre class="code">${hl(`# Consumption in 2016 Dec
ax = df_power.loc['2016-12', 'Consumption'].plot(marker='o', linestyle='-')
ax.set_ylabel('Consumption (GWh)');`)}</pre>
<pre class="code">${hl(`# Consumption in 2016 23-30 Dec
ax = df_power.loc['2016-12-23':'2016-12-30', 'Consumption'].plot(marker='o', linestyle='-')
ax.set_ylabel('Daily Consumption (GWh)');`)}</pre>
<div class="vis">${line([1415,1195,1120,1122,1290,1295,1296,1292],{w:360,h:110,dots:true})}<p class="center slides">23 → 30 Dec 2016: consumption dips around Christmas (≈1120 GWh) then recovers (≈1290).</p></div>`}
],
mem:[
{s:'Get parts of a Timestamp.', x:'Time.{day_name()} → Wednesday; Time.{month_name()} → December; Time.{year} → 2017; Time.{month} → 12; Time.{day} → 27'},
{s:'Make the Date column the index.', x:'df_power = df_power.{set_index}(\'Date\')'},
{s:'Add date-part columns.', x:'df_power[\'Year\'] = df_power.{index.year}; [\'Month\'] = df_power.index.{month}; [\'Day\'] = df_power.index.{day}; [\'WeekNo\'] = df_power.index.{week}'},
{s:'Select one year.', x:'# Select only records in 2015 → df_power[{\'2015\'}].head(5)'},
{s:'Plot whole series.', x:'opsd_daily[\'Consumption\'].{plot}(linewidth={0.5});'},
{s:'Plot 3 columns as subplots.', x:'cols_plot = [\'Consumption\', \'Solar\', \'Wind\']; axes = opsd_daily[cols_plot].plot(marker={\'.\'}, alpha={0.5}, linestyle={\'None\'}, figsize=(11, 9), {subplots=True}); ax.set_ylabel(\'Daily Totals (GWh)\')'},
{s:'Zoom with .loc.', x:'df_power.{loc}[\'2016-12\', \'Consumption\'].plot(marker={\'o\'}, linestyle={\'-\'}); ax.{set_ylabel}(\'Consumption (GWh)\')'}
],
mnemo:'🎨 Recipe: <b>parse → set_index → add Year/Month/Day/WeekNo → select (\'2015\') → plot</b>. Methods with () : <b>day_name(), month_name()</b>. No (): <b>year, month, day, week</b>.',
code:[
{type:'fill', t:'Timestamp parts', src:`Time=df_power['Date'][4378]
print("Day Name:",Time.{{day_name()|day_name}})
print("Month Name:",Time.{{month_name()|month_name}})
print("Year:",Time.{{year}})`, why:'day_name() → Wednesday, month_name() → December, year → 2017.'},
{type:'fill', t:'Index + new columns', src:`df_power = df_power.{{set_index}}('Date')
df_power['Year'] = df_power.{{index}}.year
df_power['WeekNo'] = df_power.index.{{week}}`, why:'set_index(\'Date\') makes dates the index → index.year / index.week work.'},
{type:'fill', t:'Select 2015', src:`# Select only records in 2015
df_power[{{'2015'|"2015"}}].head(5)`, why:'With a DatetimeIndex you can select a year with a string.'},
{type:'fill', t:'Subplots', src:`cols_plot = ['Consumption', 'Solar', 'Wind']
axes = opsd_daily[cols_plot].plot(marker='.', alpha=0.5, linestyle='None', figsize=(11, 9), {{subplots}}=True)
for ax in axes:
    ax.{{set_ylabel}}('Daily Totals (GWh)')`, why:'subplots=True gives one axis per column; set_ylabel labels each.'},
{type:'fill', t:'Zoom on Dec 2016', src:`ax = df_power.{{loc}}['2016-12', 'Consumption'].plot(marker='o', linestyle='-')
ax.set_ylabel('Consumption (GWh)');`, why:'.loc[rows, column] with a date string.'},
{type:'mcq', q:"print(Time.day_name()) for Time = 2017-12-27 prints…", o:['Monday','Wednesday','December','27'], a:1, why:'Day Name: Wednesday.'},
{type:'mcq', q:"What does linestyle='None' with marker='.' do?", o:['draws only dots, no connecting lines','draws a thick line','hides the plot','draws bars'], a:0, why:'Dots only (scatter-like look).'}
],
calc:[
{t:'Week numbers', steps:['2015-01-01 … 2015-01-04 → WeekNo 1','2015-01-05 → WeekNo <b>2</b> (a new week starts on Monday 5 Jan)','2017-12-29, 30, 31 → WeekNo <b>52</b>'], q:'From the table, what is the WeekNo of 2015-01-05?', a:2},
{t:'How many points in a date slice?', steps:["df_power.loc['2016-12-23':'2016-12-30'] — date slicing in pandas INCLUDES both ends",'23, 24, 25, 26, 27, 28, 29, 30 → <b>8</b> points',"df_power.loc['2016-12'] → all of December = <b>31</b> points"], q:"How many rows does df_power.loc['2016'] return? (2016 is a leap year)", a:366},
{t:'Reading Timestamp parts', steps:['Time = 2017-12-27 00:00:00','Time.month → <b>12</b>, Time.month_name() → <b>December</b>','Time.day → <b>27</b>, Time.day_name() → <b>Wednesday</b>'], q:'For Time = 2017-12-27, what does Time.day return?', a:27}
],
test:[
{type:'mcq', q:'Which code makes Date the index of df_power?', o:["df_power.index('Date')","df_power = df_power.set_index('Date')","df_power['Date'].index()","pd.to_datetime(df_power)"], a:1, why:"df_power = df_power.set_index('Date')"},
{type:'mcq', q:'Which line adds a week-number column?', o:["df_power['WeekNo'] = df_power.index.week","df_power['WeekNo'] = df_power.week()","df_power['WeekNo'] = Time.day_name()","df_power.week = 52"], a:0, why:'index.week'},
{type:'mcq', q:"df_power['2015'].head(5) returns…", o:['the first 5 rows of 2015','5 random rows','rows where Consumption = 2015','an error'], a:0, why:'Select only records in 2015 → first 5.'},
{type:'mcq', q:'In the 3-subplot code, what does alpha=0.5 control?', o:['transparency','line width','figure size','number of plots'], a:0, why:'alpha = transparency.'},
{type:'word', q:'Which Timestamp method returns “December”?', a:['month_name','month_name()'], why:'Time.month_name()'},
{type:'word', q:'Which .plot() argument creates a separate plot for each column?', a:['subplots','subplots=true'], why:'subplots=True'},
{type:'word', q:'Which pandas indexer is used in df_power.____[\'2016\', \'Consumption\']?', a:['loc','.loc'], why:'.loc'},
{type:'exam', q:'Write code to set Date as the index and add Year, Month, Day and WeekNo columns.', model:"df_power = df_power.set_index('Date')\ndf_power['Year'] = df_power.index.year\ndf_power['Month'] = df_power.index.month\ndf_power['Day'] = df_power.index.day\ndf_power['WeekNo'] = df_power.index.week", keys:['set_index','index.year','index.month','index.day','index.week']},
{type:'exam', q:'Write code to plot Consumption, Solar and Wind as dotted subplots labelled “Daily Totals (GWh)”.', model:"cols_plot = ['Consumption', 'Solar', 'Wind']\naxes = opsd_daily[cols_plot].plot(marker='.', alpha=0.5, linestyle='None', figsize=(11, 9), subplots=True)\nfor ax in axes:\n    ax.set_ylabel('Daily Totals (GWh)')", keys:['cols_plot','marker','alpha','linestyle','figsize','subplots=true|subplots = true','set_ylabel','daily totals']}
]});

/* ---------------- TOPIC 7 ---------------- */
TOPICS.push({
id:'rs', emoji:'🔁', color:'#3ddc84', group:'Time series', title:'Resampling & Rolling Windows', slides:'Slides 43–49',
learn:[
{t:'Resampling = change the frequency', s:'43', html:`
<div class="simple">Resampling changes the <b>frequency</b> of the time series observations (higher or lower).</div>
<div class="grid2"><div class="mini"><b>⬇️ Downsampling</b> (to a <b>lower</b> frequency)<br>usually involves an <b>aggregation</b> operation → <span class="hp">Roll Up</span><br><i>Ex: computing monthly sales totals from daily data</i></div>
<div class="mini" style="--d:.2s"><b>⬆️ Upsampling</b> (to a <b>higher</b> frequency)<br>less common; often involves <b>interpolation</b> or other data filling → <span class="hc">Drill down</span><br><i>Ex: interpolating hourly weather data to 10-minute intervals for input to a scientific model</i></div></div>
<div class="tip"><span class="e">🌉</span><div>Link back to the cube topic: <b>downsampling = Roll Up</b>, <b>upsampling = Drill down</b>.</div></div>`},
{t:'See it: downsampling & interpolation', s:'44', html:`
<div class="vis"><b class="hc">Effect of downsampling</b> – original (black) vs downsampled (red dots): fewer points, shape kept.
${line(Array.from({length:60},(_,i)=>Math.sin(i/6)+((i*31)%7-3)*0.15+(i===44?3:0)),{w:360,h:100,color:'#cfd3ff'})}</div>
<div class="vis"><b class="hp">Interpolation</b> – resampled time series fills the gaps between original points (steps).
${line([0,0,2,2,2,3,3,5,5,7,7,11,11,11,12,15,15,15,16,18,20,20,22,22],{w:360,h:100,dots:true,color:'#ff9f43'})}</div>`},
{t:'Downsample to weekly mean', s:'45', html:`
<pre class="code">${hl(`# Resample to weekly frequency, aggregating with mean
columns = ['Consumption', 'Wind', 'Solar', 'Wind+Solar']
power_weekly_mean = df_power[columns].resample('W').mean()
power_weekly_mean.tail(5)`)}</pre>
<div class="vis">${tbl(['Date','Consumption','Wind','Solar','Wind+Solar'],[['2017-12-03','1536.236314','284.334286','18.320857','302.655143'],['2017-12-10','1554.824946','636.514714','16.440286','652.955000'],['2017-12-17','1543.856889','442.531857','18.143714','460.675571'],['2017-12-24','1440.342401','339.018429','9.895143','348.913571'],['2017-12-31','1203.265211','604.699143','19.240143','623.939286']])}</div>
<pre class="code">${hl(`print(df_power.shape)
print(power_weekly_mean.shape)`)}</pre><pre class="code out">(4383, 8)
(627, 4)</pre>
<div class="tip"><span class="e">🔢</span><div>4383 daily rows → <b>627 weekly</b> rows. 8 columns → 4 (only the selected columns).</div></div>`},
{t:'Plot daily vs weekly mean', s:'46', html:`
<pre class="code">${hl(`start, end = '2016-01', '2016-06'
fig, ax = plt.subplots()
ax.plot(df_power.loc[start:end, 'Solar'],
marker='.', linestyle='-', linewidth=0.5, label='Daily')
ax.plot(power_weekly_mean.loc[start:end, 'Solar'],
marker='o', markersize=8, linestyle='-', label='Weekly Mean Resample')
ax.set_ylabel('Solar Production in (GWh)')
ax.legend();`)}</pre>
<p class="slides">Weekly mean (orange big dots) is smoother than the noisy daily line.</p>`},
{t:'Rolling windows – a sliding window', s:'47', html:`
<div class="simple">Rolling window operations split the data into <b>time windows</b> and aggregate the data in each window with a <b>function</b>. Ex: <span class="hc">rolling()</span> → 7-day rolling mean; <span class="hl">center=True</span> labels each window at its <b>midpoint</b>.</div>
<div class="vis"><div class="win" id="win"></div><p class="center" id="winlab" style="font-weight:800;margin-top:10px"></p></div>
<div class="simple"><ul><li>2006-01-01 to 2006-01-07 — labelled as 2006-01-04</li><li>2006-01-02 to 2006-01-08 — labelled as 2006-01-05</li><li>2006-01-03 to 2006-01-09 — labelled as 2006-01-06</li><li>and so on…</li></ul></div>`,
 init(el){const w=el.querySelector('#win'),lab=el.querySelector('#winlab');const days=Array.from({length:12},(_,i)=>`01-${String(i+1).padStart(2,'0')}`);let s=0;
  const draw=()=>{w.innerHTML=days.map((d,i)=>`<div class="${i>=s&&i<s+7?(i===s+3?'mid':'in'):''}">${d}</div>`).join('');lab.innerHTML=`Window 2006-${days[s]} → 2006-${days[s+6]} &nbsp;⇒&nbsp; labelled <span class="hl">2006-${days[s+3]}</span>`;s=(s+1)%6;};
  draw();timers.push(setInterval(draw,1500));}},
{t:'Rolling code & the first NaNs', s:'48', html:`
<pre class="code">${hl(`df_power_7d = df_power[data_columns].rolling(7, center=True).mean()
df_power_7d.head(10)`)}</pre>
<div class="vis">${tbl(['Date','Consumption','Wind','Solar','Wind+Solar'],[['2006-01-01','NaN','NaN','NaN','NaN'],['2006-01-02','NaN','NaN','NaN','NaN'],['2006-01-03','NaN','NaN','NaN','NaN'],['2006-01-04','1361.471429','NaN','NaN','NaN'],['2006-01-05','1381.300143','NaN','NaN','NaN'],['2006-01-06','1402.557571','NaN','NaN','NaN'],['2006-01-07','1421.754429','NaN','NaN','NaN'],['2006-01-08','1438.891429','NaN','NaN','NaN'],['2006-01-09','1449.769857','NaN','NaN','NaN'],['2006-01-10','1469.994857','NaN','NaN','NaN']],(r,c)=>r===3&&c===1)}</div>
<div class="tip"><span class="e">🎯</span><div>The first non-missing rolling mean value is on <b>2006-01-04</b>, because this is the <b>midpoint of the first rolling window</b>. (Wind &amp; Solar stay NaN because they have no data yet in 2006.)</div></div>`},
{t:'Rolling mean vs resampling', s:'49', html:`
<pre class="code">${hl(`# Start and end of the date range to extract
start, end = '2017-01', '2017-06'
# Plot daily, weekly resampled, and 7-day rolling mean time series together
fig, ax = plt.subplots()
ax.plot(df_power.loc[start:end, 'Solar'],
marker='.', linestyle='-', linewidth=0.5, label='Daily')
ax.plot(power_weekly_mean.loc[start:end, 'Solar'],
marker='o', markersize=8, linestyle='-', label='Weekly Mean Resample')
ax.plot(df_power_7d.loc[start:end, 'Solar'],
marker='.', linestyle='-', label='7-d Rolling Mean')
ax.set_ylabel('Solar Production (GWh)')
ax.legend();`)}</pre>
<div class="simple">Purpose: <b>to visualize the differences between the rolling mean and resampling</b> – the weekly mean resampled series and the original daily data.</div>
<div class="grid2"><div class="mini"><b>resample('W').mean()</b><br>one value per week → <b>fewer rows</b> (627)</div><div class="mini"><b>rolling(7, center=True).mean()</b><br>one value per day (overlapping windows) → <b>same rows</b> (4383), smoother line</div></div>`}
],
mem:[
{s:'Resampling definition.', x:'Resampling involves changing the {frequency} of the time series observations'},
{s:'Common need.', x:'One common need for time series data is resampling at a {higher} or {lower} frequency'},
{s:'Downsampling.', x:'Resampling to a lower frequency ({downsampling}) usually involves an {aggregation} operation ({Roll Up}). Ex: computing {monthly sales totals} from {daily data}'},
{s:'Upsampling.', x:'Resampling to a higher frequency ({upsampling}) is {less common} and often involves {interpolation} or other data filling method ({Drill down}). Ex: interpolating {hourly weather data} to {10-minute intervals} for input to a scientific model'},
{s:'Weekly mean code.', x:'power_weekly_mean = df_power[columns].{resample}({\'W\'}).{mean()}'},
{s:'Shapes.', x:'print(df_power.shape) → ({4383}, 8); print(power_weekly_mean.shape) → ({627}, 4)'},
{s:'Rolling window definition.', x:'Rolling window operations → important transformation for time series data that split the data into {time windows} and the data in each window is {aggregated} with a {function}'},
{s:'Rolling example.', x:'Let’s use the {rolling()} method to compute the {7-day} rolling mean of our daily data. We use the {center=True} argument to label each window at its {midpoint}'},
{s:'Rolling code.', x:'df_power_7d = df_power[data_columns].{rolling}({7}, {center=True}).mean()'},
{s:'First non-missing value.', x:'The first non-missing rolling mean value is on {2006-01-04}, because this is the {midpoint} of the {first rolling window}'},
{s:'Why plot them together.', x:'To visualize the differences between the {rolling mean} and {resampling}, the {weekly mean} resampled time series and the original {daily} data.'}
],
mnemo:'🔁 <b>DOWN = Data gets fewer = aggregate = Roll Up</b>. <b>UP = more points = interpolate = Drill down</b>. Rolling 7 with center=True → label = <b>day 4</b> (3 NaNs before it).',
code:[
{type:'fill', t:'Weekly downsampling', src:`columns = ['Consumption', 'Wind', 'Solar', 'Wind+Solar']
power_weekly_mean = df_power[columns].{{resample}}({{'W'|"W"}}).{{mean}}()
power_weekly_mean.tail(5)`, why:"resample('W').mean() → weekly means."},
{type:'fill', t:'7-day centered rolling mean', src:`df_power_7d = df_power[data_columns].{{rolling}}({{7}}, {{center}}=True).mean()
df_power_7d.head(10)`, why:'rolling(7, center=True).mean()'},
{type:'fill', t:'Plot daily vs weekly', src:`start, end = '2016-01', '2016-06'
fig, ax = plt.{{subplots}}()
ax.plot(df_power.loc[start:end, 'Solar'], marker='.', linestyle='-', linewidth=0.5, label='Daily')
ax.plot(power_weekly_mean.loc[start:end, 'Solar'], marker='o', markersize=8, linestyle='-', label='Weekly Mean Resample')
ax.set_ylabel('Solar Production in (GWh)')
ax.{{legend}}();`, why:'plt.subplots() creates fig, ax; ax.legend() shows the labels.'},
{type:'mcq', q:'print(power_weekly_mean.shape) prints…', o:['(4383, 8)','(627, 4)','(627, 8)','(52, 4)'], a:1, why:'627 weeks × 4 selected columns.'},
{type:'mcq', q:'In df_power_7d.head(10), the first non-NaN Consumption value is on…', o:['2006-01-01','2006-01-04','2006-01-07','2006-01-10'], a:1, why:'Midpoint of the first 7-day window.'}
],
calc:[
{t:'Centered window labels', steps:['Window size = 7, center=True','The label is the middle day: position (7 + 1) ÷ 2 = <b>4th</b> day','First window 01-01 → 01-07 ⇒ labelled <b>2006-01-04</b>','So the first <b>3</b> rows are NaN'], q:'With rolling(5, center=True), how many NaN rows appear at the very start?', a:2},
{t:'A rolling mean by hand', steps:['Values for 7 days: 10, 12, 14, 16, 18, 20, 22','Sum = 112','Mean = 112 ÷ 7 = <b>16</b> → written on the 4th day'], q:'7-day window values: 5, 5, 6, 7, 8, 9, 2. What is the rolling mean? (2 decimals)', a:6.0, tol:0.01},
{t:'Downsampling row counts', steps:['df_power.shape = (4383, 8) → 4383 days','Weekly: 4383 ÷ 7 ≈ 626.1 → partial weeks at the edges count → <b>627</b> rows','Columns: 4 selected (Consumption, Wind, Solar, Wind+Solar)'], q:'Why does df_power have 8 columns? Count: Consumption, Wind, Solar, Wind+Solar + how many date-part columns?', a:4}
],
test:[
{type:'mcq', q:'Downsampling usually involves…', o:['interpolation','an aggregation operation (Roll Up)','adding new columns','rotating axes'], a:1, why:'lower frequency → aggregation → Roll Up.'},
{type:'mcq', q:'Which is an example of UPSAMPLING?', o:['monthly sales totals from daily data','interpolating hourly weather data to 10-minute intervals','weekly mean of daily power','7-day rolling mean'], a:1, why:'Higher frequency + interpolation.'},
{type:'mcq', q:'center=True in rolling() means…', o:['each window is labelled at its midpoint','the data is centred around zero','the window starts at the centre of the data','the plot is centred'], a:0, why:'label each window at its midpoint.'},
{type:'mcq', q:'Upsampling relates to which cube operation?', o:['Roll Up','Drill down','Slice','Pivot'], a:1, why:'(Drill down).'},
{type:'word', q:'Resampling involves changing the ______ of the time series observations.', a:['frequency'], why:'frequency'},
{type:'word', q:'Which pandas method computes a 7-day moving average?', a:['rolling','rolling()','.rolling'], why:'rolling(7, center=True).mean()'},
{type:'word', q:'Resampling to a higher frequency usually uses ______ or other data filling methods.', a:['interpolation'], why:'interpolation'},
{type:'exam', q:'Explain resampling, downsampling and upsampling with examples.', model:'Resampling involves changing the frequency of the time series observations; one common need is resampling at a higher or lower frequency. Resampling to a lower frequency (downsampling) usually involves an aggregation operation (Roll Up), ex: computing monthly sales totals from daily data. Resampling to a higher frequency (upsampling) is less common and often involves interpolation or other data filling method (Drill down), ex: interpolating hourly weather data to 10-minute intervals for input to a scientific model.', keys:['frequency','higher or lower|lower or higher','downsampling','aggregation','roll up','monthly sales','upsampling','less common','interpolation','drill down','hourly weather','10-minute']},
{type:'exam', q:'What are rolling window operations? Explain the 7-day rolling mean example and why the first value is on 2006-01-04.', model:'Rolling window operations → an important transformation for time series data that split the data into time windows and the data in each window is aggregated with a function. Ex: use the rolling() method to compute the 7-day rolling mean of the daily data, with center=True to label each window at its midpoint (2006-01-01 to 2006-01-07 labelled 2006-01-04, etc.). Code: df_power_7d = df_power[data_columns].rolling(7, center=True).mean(). The first non-missing rolling mean value is on 2006-01-04 because this is the midpoint of the first rolling window.', keys:['time windows','aggregated','function','rolling','7-day','center=true|center = true','midpoint','2006-01-04','first rolling window']},
{type:'exam', q:'Write code to downsample df_power to weekly means and print both shapes.', model:"columns = ['Consumption', 'Wind', 'Solar', 'Wind+Solar']\npower_weekly_mean = df_power[columns].resample('W').mean()\nprint(df_power.shape)        # (4383, 8)\nprint(power_weekly_mean.shape)  # (627, 4)", keys:['resample','w','mean','shape','4383','627']}
]});
