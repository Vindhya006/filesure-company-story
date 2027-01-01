// Pure transformation layer. Never mutates the supplied filing data.
export const MAX_RECORDS = 20000;
export const UNIT = { rupees: 1 / 100000, lakhs: 1, crores: 100 };
export const validNumber = v => typeof v === 'number' && Number.isFinite(v);
export function parseDate(value) {
  if (typeof value !== 'string') return null;
  let m = value.match(/^(\d{4})-(\d{2})-(\d{2})$/), y, mo, d;
  if (m) [, y, mo, d] = m;
  else { m = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/); if (!m) return null; [, d, mo, y] = m; }
  const iso = `${y}-${mo}-${d}`, date = new Date(iso + 'T00:00:00Z');
  return !Number.isNaN(+date) && date.toISOString().slice(0,10) === iso ? iso : null;
}
export function parseFY(v) {
  const m = typeof v === 'string' && v.match(/^(\d{4})-(\d{2}|\d{4})$/);
  if (!m) return null;
  const start = +m[1], end = start + 1;
  if (start < 1900 || start > 2099 || +m[2] !== (m[2].length === 2 ? end % 100 : end)) return null;
  return start;
}
export const fyLabel = year => `${year}-${String((year + 1) % 100).padStart(2,'0')}`;
const stable = v => Array.isArray(v) ? `[${v.map(stable).join(',')}]` : v && typeof v === 'object' ? `{${Object.keys(v).sort().map(k => JSON.stringify(k)+':'+stable(v[k])).join(',')}}` : JSON.stringify(v);
const norm = v => typeof v === 'string' ? v.trim().toLowerCase() : '';
export function buildStory(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw) || !Array.isArray(raw.filings)) throw new Error('Expected a JSON object containing a company name and a filings array.');
  if (typeof raw.company !== 'string' || !raw.company.trim()) throw new Error('The company field must be a non-empty string.');
  if (raw.filings.length > MAX_RECORDS) throw new Error(`This viewer supports up to ${MAX_RECORDS.toLocaleString('en-IN')} filings per file. Split the file and try again.`);
  const issues = [], records = [], seen = new Map();
  const issue = (type, severity, title, detail, ids = []) => issues.push({type,severity,title,detail,ids});
  let duplicateCount = 0, invalidCount = 0;
  for (const [index, f] of raw.filings.entries()) {
    if (!f || typeof f !== 'object' || Array.isArray(f) || typeof f.form !== 'string' || !f.form.trim()) {
      invalidCount++; issue('invalid','warning',`Unusable record ${index+1}`,'Missing a valid form. Kept in the original download; excluded from the story.'); continue;
    }
    const id = typeof f.id === 'string' && f.id.trim() ? f.id.trim() : `Record ${index+1}`;
    if (id === `Record ${index+1}` && !(typeof f.id === 'string' && f.id.trim())) issue('id','warning','Missing filing ID','A temporary row label is used. The original record is preserved.',[id]);
    const date = parseDate(f.filed);
    if (!date) { invalidCount++; issue('date-invalid','warning',`Invalid filing date · ${id}`,'Could not establish a valid date; excluded from dated timeline and financial series.',[id]); continue; }
    if (date !== f.filed) issue('date-format','info','Date format standardized',`${f.filed} was read as ${date} (DD/MM/YYYY).`,[id]);
    const signature = stable({...f,id, filed:date});
    const prior = seen.get(id) || new Set();
    if (prior.has(signature)) { duplicateCount++; issue('duplicate','info','Duplicate filing removed',`${id} contains identical data after date normalization. Counted once; both source rows remain in the download.`,[id]); continue; }
    if (prior.size) issue('id-conflict','warning',`Conflicting records share ID ${id}`,'Records differ, so neither was silently deleted. Check the source documents.',[id]);
    prior.add(signature); seen.set(id,prior);
    records.push({id,date,form:f.form.trim(),original:f,index,fy:parseFY(f.financial_year)});
  }
  if (records.some((r,i)=>i && r.date < records[i-1].date)) issue('ordering','info','Filings reordered','The source is not chronological. Events are displayed in filing-date order, without changing the original JSON.');
  records.sort((a,b)=>a.date.localeCompare(b.date)||a.index-b.index);
  const accounts = records.filter(r=>norm(r.form)==='accounts');
  const units = new Set(accounts.map(r=>norm(r.original.unit)).filter(u=>Object.hasOwn(UNIT,u)));
  if (units.size>1) issue('units','info','Financial units standardized','Reported rupees, lakhs and/or crores are converted to ₹ lakh for comparison. 1 crore = 100 lakh; 1 lakh = 100,000 rupees.');
  const groups = new Map();
  for (const r of records) {
    if (r.original.financial_year != null && r.fy === null) issue('fy-invalid','warning',`Invalid financial year · ${r.id}`,'Kept in the filing timeline but cannot be assigned to a financial year.',[r.id]);
    if (norm(r.form)!=='accounts') continue;
    if (r.fy===null) { if (r.original.financial_year==null) issue('fy-invalid','warning',`Missing financial year · ${r.id}`,'Excluded from financial series; retained in timeline.',[r.id]); continue; }
    if (!groups.has(r.fy)) groups.set(r.fy,[]);
    groups.get(r.fy).push(r);
  }
  const validFYs = [...new Set(records.filter(r=>r.fy!==null).map(r=>r.fy))].sort((a,b)=>a-b);
  const years = [], statuses = new Map();
  for (let y=validFYs[0]; validFYs.length && y<=validFYs.at(-1);y++) {
    const options = groups.get(y) || [], label=fyLabel(y);
    if (!options.length) { years.push({year:y,label,status:'missing',revenue:null,profit:null,id:null}); issue('missing-fy','warning',`FY ${label}: accounts missing`,'No accounts filing is present in this dataset. Shown as a gap, never zero; this does not establish non-compliance.'); continue; }
    const revised = options.filter(r=>/\brevised\b/i.test(String(r.original.note||'')));
    const candidates = revised.length ? revised : options;
    const latest = candidates.at(-1);
    const tied = candidates.filter(r=>r.date===latest.date);
    const conflict = tied.length>1 && new Set(tied.map(r=>stable([r.original.unit,r.original.revenue,r.original.profit]))).size>1;
    if (conflict) { years.push({year:y,label,status:'invalid',revenue:null,profit:null,id:null}); issue('accounts-conflict','warning',`FY ${label}: conflicting accounts`,'Equally dated accounts disagree; no financial figures selected.',tied.map(r=>r.id)); for(const r of options) statuses.set(r.index,'Conflicting'); continue; }
    if (options.length>1) { issue(revised.length?'revision':'multiple-accounts',revised.length?'info':'warning',`FY ${label}: ${revised.length?'revised accounts selected':'multiple accounts'}`,`${latest.id} (${latest.date}) selected ${revised.length?'because it is marked revised':'as the most recent filing; verify which is authoritative'}. Other filings remain in the timeline.`,options.map(r=>r.id)); }
    for (const r of options) statuses.set(r.index,r===latest?'Selected': 'Superseded');
    const unit=norm(latest.original.unit), factor=UNIT[unit];
    const known = Object.hasOwn(UNIT,unit);
    const revenue=known && validNumber(latest.original.revenue) && latest.original.revenue>=0 && Number.isFinite(latest.original.revenue*factor) ? latest.original.revenue*factor:null;
    const profit=known && validNumber(latest.original.profit) && Number.isFinite(latest.original.profit*factor) ? latest.original.profit*factor:null;
    if (revenue===null || profit===null) issue('financial-invalid','warning',`FY ${label}: incomplete or invalid numbers`,'Unknown unit, missing/non-numeric value, or negative revenue. Unusable values are displayed as unavailable; no substitution made.',[latest.id]);
    years.push({year:y,label,status:revenue===null||profit===null?'invalid':'reported',revenue,profit,id:latest.id,date:latest.date,unit:latest.original.unit,original:latest.original});
  }
  // Conservative anomaly heuristic: a >=90% revenue drop followed by >=10x rebound.
  for(let i=1;i<years.length-1;i++) {
    const a=years[i-1], b=years[i], c=years[i+1];
    if (a.revenue>0 && b.revenue>0 && c.revenue>0 && b.revenue/a.revenue<=0.1 && c.revenue/b.revenue>=10) {
      b.status='suspect'; issue('outlier','warning',`FY ${b.label}: unusual revenue dip`,`Reported revenue is ${b.revenue.toLocaleString('en-IN',{maximumFractionDigits:2})} lakh versus ${a.revenue.toLocaleString('en-IN',{maximumFractionDigits:2})} lakh and ${c.revenue.toLocaleString('en-IN',{maximumFractionDigits:2})} lakh in adjacent years. Possible unit/reporting error; as filed, not corrected. Growth comparisons involving this year are withheld.`,[b.id]);
    }
  }
  const loans = new Map();
  for(const r of records) {
    const f=r.original, type=norm(r.form);
    if(!['loan registered','loan repaid'].includes(type)) continue;
    if(!norm(f.lender)||!validNumber(f.amount_inr)||f.amount_inr<=0){issue('loan-invalid','warning',`Incomplete loan record · ${r.id}`,'Lender or positive amount is missing. Loan chronology cannot be verified.',[r.id]);continue;}
    const key=stable([norm(f.lender),f.amount_inr]); if(!loans.has(key))loans.set(key,[]); loans.get(key).push(r);
  }
  for(const rs of loans.values()) {
    const open=[]; const early=[];
    for(const r of rs){if(norm(r.form)==='loan registered'){if(early.length){const repaid=early.shift(); issue('loan-order','warning','Loan repayment precedes registration',`${repaid.id} (${repaid.date}) shows repayment before ${r.id} (${r.date}) shows registration, for the same lender and amount. Dates kept as filed; no loan balance inferred.`,[repaid.id,r.id]);}else open.push(r);}else if(open.length)open.shift();else early.push(r);}
    for(const r of early)issue('loan-unmatched','warning','Repayment without matching registration','No earlier matching registration found in this dataset; no loan balance inferred.',[r.id]);
  }
  const latest=years.filter(y=>y.revenue!==null||y.profit!==null).at(-1)||null;
  const previous=latest&&years.find(y=>y.year===latest.year-1);
  const goodCompare=latest&&previous&&latest.status==='reported'&&previous.status==='reported'&&previous.revenue>0&&latest.revenue!==null;
  const yoy=goodCompare?(latest.revenue/previous.revenue-1)*100:null;
  const calendar = new Map();
  for(const r of records){const year=+r.date.slice(0,4);if(!calendar.has(year))calendar.set(year,[]);calendar.get(year).push({...r,status:statuses.get(r.index)||null});}
  return {company:raw.company.trim(),note:typeof raw.note==='string'?raw.note:'',raw,records,years,issues,calendar:[...calendar].map(([year,events])=>({year,events})).reverse(),latest,yoy,duplicateCount,invalidCount,rawCount:raw.filings.length,lossYears:years.filter(y=>y.profit!==null&&y.profit<0).length,first:records[0],last:records.at(-1)};
}
