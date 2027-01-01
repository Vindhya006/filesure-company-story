import {buildStory,validNumber} from './model.js';
const app=document.querySelector('#app'), message=document.querySelector('#message'), download=document.querySelector('#download'), upload=document.querySelector('#upload');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const number=(v,d=2)=>v==null?'—':v.toLocaleString('en-IN',{maximumFractionDigits:d});
const money=l=>l==null?'Not available':Math.abs(l)>=100?'₹'+number(l/100)+' Cr':'₹'+number(l)+' L';
const inr=n=>validNumber(n)?money(n/100000):'Not available';
const date=s=>new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(s+'T00:00:00Z'));
let story=null, rawText='', qualityPage=0, eventPage=0, filter='all', query='', issueFilter='all', order='desc', unit='lakhs', yearRange=0;
const EVENTS=50, ISSUE_PAGE=8, RANGE=12;
const pill=(s,kind='neutral')=>`<span class="pill ${kind}">${esc(s)}</span>`;
function stat(label,value,detail){return `<div class="stat"><div class="stat-label">${esc(label)}</div><div class="stat-value">${esc(value)}</div><div class="stat-detail">${esc(detail)}</div></div>`;}
function narrative(s){
 const parts=[];
 const first=s.years.find(y=>y.revenue!==null), latest=s.latest;
 const inc=s.records.find(r=>r.form.toLowerCase()==='incorporation');
 if(inc)parts.push(`Incorporated on ${date(inc.date)}.`);
 if(first&&latest&&first!==latest&&latest.revenue!==null)parts.push(`Reported revenue went from ${money(first.revenue)} in FY ${first.label} to ${money(latest.revenue)} in FY ${latest.label}.`);
 else if(latest)parts.push(`The latest available accounts are for FY ${latest.label}.`);
 if(latest?.profit!==null&&latest?.profit!==undefined)parts.push(`Latest reported ${latest.profit<0?'loss':'profit'}: ${money(Math.abs(latest.profit))}.`);
 if(s.lossYears)parts.push(`${s.lossYears} financial year${s.lossYears===1?'':'s'} report${s.lossYears===1?'s':''} a loss.`);
 const warnings=s.issues.filter(i=>i.severity==='warning').length;
 if(warnings)parts.push(`${warnings} data warnings need review before relying on these figures.`);
 return parts.join(' ')||'No dated financial records are available yet. Import another JSON file to explore a company.';
}
function render(){
 if(!story)return;
 const s=story,l=s.latest, warning=s.issues.filter(i=>i.severity==='warning').length, margin=l&&l.revenue>0&&l.profit!==null?l.profit/l.revenue*100:null;
 const period=s.first&&s.last?`${s.first.date.slice(0,4)} – ${s.last.date.slice(0,4)}`:'No dated records';
 const incorporation=s.records.find(r=>r.form.toLowerCase()==='incorporation');
 app.innerHTML=`<section class="hero"><p class="eyebrow">Company filings overview</p><h1>${esc(s.company)}</h1><div class="hero-meta">${pill(s.note.toLowerCase().includes('made up')?'Fictional company • Sample data':'Imported dataset','neutral')}<span>${esc(period)}</span><span>${s.rawCount} source filings</span>${incorporation?`<span>Incorporated ${date(incorporation.date)}</span>`:''}</div><p class="hero-story">${esc(narrative(s))}</p></section>
 <nav class="section-nav" aria-label="Story sections"><a href="#overview">Overview</a><a href="#financials">Financials</a><a href="#timeline">Timeline</a><a href="#quality">Data quality ${warning?'<span aria-hidden="true">•</span>':''}</a></nav>
 <section id="overview" class="stats" aria-label="Company snapshot">${stat('Latest revenue',money(l?.revenue),l?`FY ${l.label} · ${l.status==='suspect'?'Flagged':l.status==='invalid'?'Partial values':'As filed'}`:'No accounts')}${stat('Latest net '+(l?.profit<0?'loss':'profit'),money(l?.profit),margin!==null?`${number(margin,1)}% reported margin`:'Margin unavailable')}${stat('Revenue growth (YoY)',s.yoy===null?'—':(s.yoy>0?'+':'')+number(s.yoy,1)+'%',s.yoy!==null?'Compared with previous FY':l?'No reliable adjacent-year comparison':'No accounts')}${stat('Data quality',warning?warning+' warnings':'No warnings',`${s.records.length} dated records · ${s.duplicateCount} duplicate${s.duplicateCount===1?'':'s'} removed`)}</section>
 <section id="financials" class="panel"><div class="section-head"><div><h2>Financial performance</h2><p>Financial years, not filing years. All amounts normalized to a common unit.</p></div><div class="controls"><label class="visually-hidden" for="unit">Chart unit</label><select class="select" id="unit"><option value="lakhs">₹ lakh</option><option value="crores">₹ crore</option></select></div></div><div id="charts"></div></section>
 <div class="split"><section id="timeline" class="panel"><div class="section-head"><div><h2>Company timeline</h2><p>Grouped by calendar year of filing. Financial year shown separately.</p></div></div><div class="toolbar"><label for="filter" class="visually-hidden">Filter event type</label><select class="select" id="filter"><option value="all">All filings</option><option value="finance">Accounts</option><option value="people">Directors & ownership</option><option value="loans">Loans</option><option value="other">Other</option></select><label for="search" class="visually-hidden">Find filings</label><input type="search" class="search" id="search" placeholder="Search filings…" autocomplete="off"><label for="order" class="visually-hidden">Sort timeline</label><select class="select" id="order"><option value="desc">Newest first</option><option value="asc">Oldest first</option></select></div><div id="timeline-body" style="margin-top:17px"></div></section>
 <section id="quality" class="panel"><div class="section-head"><div><h2>Data quality</h2><p>What we found and how we handled it.</p></div>${pill(warning?warning+' to review':'No warnings',warning?'warn':'neutral')}</div><div class="quality-stats"><div class="quality-stat"><strong>${s.rawCount}</strong>Raw filings</div><div class="quality-stat"><strong>${s.records.length}</strong>Dated, unique records</div></div><label for="issue-filter" class="visually-hidden">Filter data issues</label><select class="select" id="issue-filter"><option value="all">All findings</option><option value="warning">Needs review</option><option value="info">Handled automatically</option></select><div id="quality-body" style="margin-top:18px"></div><div class="details"><details><summary>How we treat the source</summary><p class="note">Normalization creates a separate view. The download preserves every original row, including duplicates, unusual amounts and superseded versions. Absence of a filing here is not proof of non-compliance. No legal status or loan balance is inferred.</p></details></div></section></div>`;
 document.querySelector('#unit').value=unit;document.querySelector('#unit').onchange=e=>{unit=e.target.value;renderCharts();};
 document.querySelector('#filter').value=filter;document.querySelector('#filter').onchange=e=>{filter=e.target.value;eventPage=0;renderTimeline();};
 document.querySelector('#order').value=order;document.querySelector('#order').onchange=e=>{order=e.target.value;eventPage=0;renderTimeline();};
 document.querySelector('#search').value=query;document.querySelector('#search').oninput=e=>{query=e.target.value;eventPage=0;renderTimeline();};
 document.querySelector('#issue-filter').value=issueFilter;document.querySelector('#issue-filter').onchange=e=>{issueFilter=e.target.value;qualityPage=0;renderQuality();};
 renderCharts();renderTimeline();renderQuality();
}
function axisLabel(v,factor){return number(v/factor,2);}
function chart(years,key){
 const values=years.map(y=>y[key]).filter(v=>v!==null), mins=Math.min(0,...values), maxs=Math.max(0,...values);
 const span=Math.max(maxs-mins,1), step=10**Math.floor(Math.log10(span/4)), inc=Math.ceil(span/4/step)*step;
 const min=Math.floor(mins/inc)*inc,max=Math.max(inc,Math.ceil(maxs/inc)*inc), range=max-min, zero=100*(0-min)/range;
 const ticks=[max,max-range/2,min], factor=unit==='crores'?100:1, label=key==='revenue'?'Revenue':'Net profit';
 return `<div class="chart"><p class="chart-title">${label} <small>· ₹ ${unit==='crores'?'crore':'lakh'}</small></p><div class="chart-scroll" tabindex="0" role="region" aria-label="${label} chart; scroll horizontally if needed"><div class="chart-inner"><div class="axis" aria-hidden="true">${ticks.map(t=>`<span>${axisLabel(t,factor)}</span>`).join('')}</div><div class="plot" style="grid-template-columns:repeat(${years.length},minmax(28px,1fr));min-width:${Math.max(0,years.length*28)}px" role="img" aria-label="${label} for ${esc(years.map(y=>y.label+': '+(y[key]===null?'not available':money(y[key]))+(y.status==='suspect'?' (flagged)':'')).join('; '))}">${[0,50,100].map(p=>`<span class="gridline" style="bottom:${p}%;margin-bottom:21px;transform:translateY(${p*.21}px)"></span>`).join('')}<span class="gridline zero" style="bottom:calc(${zero}% + ${21*(1-zero/100)}px)"></span>${years.map(y=>{
 const v=y[key], suspect=y.status==='suspect', h=v===null?0:Math.abs(v)/range*100, bottom=v===null?zero:v>=0?zero:zero-h, top=bottom+h;
 return `<div class="barcol" title="FY ${esc(y.label)}: ${esc(v===null?'no value':money(v))}${suspect?' (flagged)':''}"><div class="bararea">${v===null?'<div class="missing-bar"></div>':`<div class="bar ${key==='profit'?'profit':''} ${v<0?'neg':''} ${suspect?'suspect':''}" style="height:${h}%;bottom:${bottom}%"></div>`}</div><span class="yearlab">${esc(y.label.slice(2))}${suspect?'*':''}</span></div>`;
 }).join('')}</div></div></div></div>`;
}
function renderCharts(){
 const root=document.querySelector('#charts'), all=story.years;
 if(!all.length){root.innerHTML='<div class="empty"><h3>No financial years</h3><p>No usable accounts or financial-year references are present.</p></div>';return;}
 const total=Math.ceil(all.length/RANGE), start=Math.max(0,all.length-(yearRange+1)*RANGE), end=all.length-yearRange*RANGE, ys=all.slice(start,end), factor=unit==='crores'?100:1, suspicious=all.filter(y=>y.status==='suspect');
 root.innerHTML=`<div class="chart-grid">${chart(ys,'revenue')}${chart(ys,'profit')}</div><div class="legend"><span><i class="swatch"></i>Reported revenue / profit</span><span><i class="swatch neg"></i>Loss</span><span><i class="swatch warn"></i>Flagged value*</span><span><i class="swatch gap"></i>Unavailable</span></div>${total>1?`<div class="pager"><button class="button" id="yr-older" ${yearRange>=total-1?'disabled':''}>Older years</button><span>FY ${esc(ys[0].label)} – ${esc(ys.at(-1).label)}</span><button class="button" id="yr-newer" ${yearRange===0?'disabled':''}>Newer years</button></div>`:''}${suspicious.length?`<div class="callout"><span aria-hidden="true">⚠</span><div><strong>Check FY ${esc(suspicious.map(y=>y.label).join(', '))}.</strong> A sharp drop and rebound may indicate a reporting or unit error. The charts retain the figures as filed, and growth involving the flagged year is withheld.</div></div>`:''}
 <details class="details"><summary>View underlying financial figures</summary><div class="table-wrap"><table><thead><tr><th>FY</th><th>Revenue (₹ ${unit==='crores'?'Cr':'L'})</th><th>Profit (₹ ${unit==='crores'?'Cr':'L'})</th><th>Filing / status</th></tr></thead><tbody>${ys.map(y=>`<tr><td>${esc(y.label)}</td><td>${y.revenue===null?'—':number(y.revenue/factor,4)}</td><td>${y.profit===null?'—':number(y.profit/factor,4)}</td><td>${esc(y.id||'No filing')} · ${esc(y.status==='suspect'?'Check value':y.status==='missing'?'Missing':y.status==='invalid'?'Incomplete':'Reported')}</td></tr>`).join('')}</tbody></table></div><p class="note">A dash means unavailable, not zero. Figures use Indian number formatting.</p></details>`;
 root.querySelector('#yr-older')?.addEventListener('click',()=>{yearRange++;renderCharts()});root.querySelector('#yr-newer')?.addEventListener('click',()=>{yearRange--;renderCharts()});
}
function eventDesc(r){
 const f=r.original, form=r.form.toLowerCase();
 if(form==='incorporation')return `Company incorporated${Array.isArray(f.directors)?' with directors '+f.directors.filter(v=>typeof v==='string').join(' and '):''}. Capital: ${inr(f.capital_inr)}.`;
 if(form==='accounts'){
 const y=story.years.find(y=>y.year===r.fy&&y.id===r.id&&r.status==='Selected'), prev=y&&story.years.find(x=>x.year===y.year-1);
 const change=y&&prev&&y.status==='reported'&&prev.status==='reported'&&prev.revenue>0&&y.revenue!==null?(y.revenue/prev.revenue-1)*100:null;
 const fact=y&&y.revenue!==null&&y.profit!==null?`FY ${y.label}: ${money(y.revenue)} revenue; ${money(Math.abs(y.profit))} net ${y.profit<0?'loss':'profit'}.`:`FY ${f.financial_year??'unknown'} · reported revenue ${validNumber(f.revenue)?number(f.revenue):'unavailable'} ${f.unit??'(unit missing)'}; net ${validNumber(f.profit)&&f.profit<0?'loss':'profit'} ${validNumber(f.profit)?number(Math.abs(f.profit)):'unavailable'} ${f.unit??''}.`;
 return fact+(y?.status==='suspect'?' Figures flagged for verification.':change!==null?` Revenue ${change>=0?'grew':'fell'} ${number(Math.abs(change),1)}% from prior FY.`:'');
 }
 if(form==='annual return')return `FY ${f.financial_year??'unknown'} · ${validNumber(f.shareholders)?number(f.shareholders):'Unknown number of'} shareholders reported.`;
 if(form==='share allotment')return `${validNumber(f.shares)?number(f.shares):'Unknown number of'} shares allotted; ${inr(f.raised_inr)} raised.`;
 if(form==='director joined'||form==='director left')return `${f.name??'Unnamed director'} ${form==='director joined'?'joined the board':'left the board'}.`;
 if(form==='loan registered'||form==='loan repaid')return `${inr(f.amount_inr)} ${form==='loan registered'?'registered with':'reported repaid to'} ${f.lender??'unknown lender'}.`;
 return f.financial_year?'FY '+f.financial_year:'Filing recorded; see the original JSON for details.';
}
function category(r){const f=r.form.toLowerCase();return f==='accounts'?'finance':f.includes('loan')?'loans':f.includes('director')||f.includes('share')||f==='incorporation'||f==='annual return'?'people':'other';}
function event(r){
 const flagged=story.issues.some(i=>i.severity==='warning'&&i.ids.includes(r.id));
 return `<article class="event"><div class="event-title">${esc(r.form)}</div><div class="event-meta">${date(r.date)} · ${esc(r.id)}</div><p class="event-desc">${esc(eventDesc(r))}</p>${r.status||flagged?`<div class="event-badges">${r.status?pill(r.status,r.status==='Selected'?'neutral':'neutral'):''}${flagged?pill('Check source','warn'):''}</div>`:''}</article>`;
}
function renderTimeline(){
 const root=document.querySelector('#timeline-body'), q=query.trim().toLowerCase();
 const groups=story.calendar.map(g=>({...g,events:g.events.filter(r=>(filter==='all'||category(r)===filter)&&(!q||[r.id,r.form,r.date,eventDesc(r)].join(' ').toLowerCase().includes(q)))})).filter(g=>g.events.length);
 if(order==='asc')groups.reverse();
 // Paginate individual filings as well as years; very large single-year datasets remain manageable.
 const flat=groups.flatMap(g=>(order==='desc'?[...g.events].reverse():g.events).map(r=>({year:g.year,r})));
 const total=flat.length,pages=Math.max(1,Math.ceil(total/EVENTS));eventPage=Math.min(eventPage,pages-1);
 const slice=flat.slice(eventPage*EVENTS,(eventPage+1)*EVENTS), displayed=[];
 for(const item of slice){if(displayed.at(-1)?.year!==item.year)displayed.push({year:item.year,events:[]});displayed.at(-1).events.push(item.r);}
 root.innerHTML=total?`<p class="data-summary">${total} filing${total===1?'':'s'} · ${groups.length} calendar year${groups.length===1?'':'s'}</p><div class="timeline">${displayed.map(g=>`<div class="year-group"><div class="year-num">${g.year}</div><div class="events">${g.events.map(event).join('')}</div></div>`).join('')}</div>${pages>1?`<div class="pager"><button class="button" id="tl-prev" ${eventPage===0?'disabled':''}>Previous</button><span>${eventPage+1} / ${pages}</span><button class="button" id="tl-next" ${eventPage===pages-1?'disabled':''}>Next</button></div>`:''}`:'<div class="empty"><h3>No matching filings</h3><p>Try another search or filter, or import a dataset with dated records.</p></div>';
 root.querySelector('#tl-prev')?.addEventListener('click',()=>{eventPage--;renderTimeline()});root.querySelector('#tl-next')?.addEventListener('click',()=>{eventPage++;renderTimeline()});
}
function renderQuality(){
 const root=document.querySelector('#quality-body'), list=story.issues.filter(i=>issueFilter==='all'||i.severity===issueFilter).sort((a,b)=>Number(b.severity==='warning')-Number(a.severity==='warning'));
 const pages=Math.max(1,Math.ceil(list.length/ISSUE_PAGE));qualityPage=Math.min(qualityPage,pages-1);
 root.innerHTML=list.length?`<p class="data-summary">${list.length} finding${list.length===1?'':'s'}</p>${list.slice(qualityPage*ISSUE_PAGE,(qualityPage+1)*ISSUE_PAGE).map(i=>`<article class="issue"><div class="issue-title"><span class="issue-dot ${i.severity==='warning'?'warning':''}" aria-hidden="true"></span><span>${esc(i.title)}</span></div><p>${esc(i.detail)}</p>${i.ids.length?`<div class="issue-id">${esc(i.ids.join(' · '))}</div>`:''}</article>`).join('')}${pages>1?`<div class="pager"><button class="button" id="q-prev" ${qualityPage===0?'disabled':''}>Previous</button><span>${qualityPage+1} / ${pages}</span><button class="button" id="q-next" ${qualityPage===pages-1?'disabled':''}>Next</button></div>`:''}`:'<div class="empty"><h3>No findings in this view</h3><p>Try another filter. Automated checks do not establish legal compliance.</p></div>';
 root.querySelector('#q-prev')?.addEventListener('click',()=>{qualityPage--;renderQuality()});root.querySelector('#q-next')?.addEventListener('click',()=>{qualityPage++;renderQuality()});
}
function load(text){const candidate=buildStory(JSON.parse(text));story=candidate;rawText=text;qualityPage=eventPage=yearRange=0;filter=issueFilter='all';query='';order='desc';unit='lakhs';render();download.disabled=false;}
function notify(text,error=false){message.innerHTML=`<div class="${error?'error-banner':'ok-banner'}">${esc(text)}</div>`;}
upload.onchange=async()=>{const file=upload.files?.[0];if(!file)return;try{if(file.size>10*1024*1024)throw new Error('Files over 10 MB are not supported. Split the file and try again.');load(await file.text());notify('Imported '+file.name+'. The original JSON is available to download.');}catch(err){notify('Import failed: '+err.message+(story?' The previous dataset is still displayed.':''),true);}finally{upload.value='';}};
download.onclick=()=>{if(!story)return;const url=URL.createObjectURL(new Blob([rawText],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='filings.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
try{const response=await fetch('data/filings.json');if(!response.ok)throw new Error('Sample file could not be loaded.');load(await response.text());}catch(err){app.innerHTML='<div class="panel empty" style="margin-top:24px"><h2>Start with a filing dataset</h2><p>Use Import JSON to select a valid company filing file.</p></div>';notify(err.message,true);}
