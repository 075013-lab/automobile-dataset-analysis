// Synthetic operational appointments; no real patient records.
function buildClinic(){
 let state=338181622;
 const n=max=>{state^=state<<13;state^=state>>>17;state^=state<<5;return (state>>>0)%max};
 const id=(prefix,x)=>prefix+String(x).padStart(3,'0');
 const day=(m,d)=>'2026-'+m+'-'+String(d).padStart(2,'0');

 const clinics=['Dental','General Medicine','Physiotherapy','Eye Care'].map((department,i)=>({_id:id('CL',i+1),department,site:i%2===0?'North Campus':'South Campus'}));
 const appointments=Array.from({length:320},(_,i)=>{
  const c=clinics[i%4],lead=n(15),slot=['Morning','Afternoon','Evening'][n(3)],prob=lead<=2?8:lead<=7?18:35, missed=n(100)<prob,
  wait=missed?null:(n(100)<[38,65,22,48][i%4]?16+n(35):n(16));
  return {appointment_id:id('A',i+1),clinic_id:c._id,appointment_date:day('10',1+n(28)),booking_lead_days:lead,slot,status:missed?'No-show':'Attended',wait_min:wait};
 });
 appointments[2].slot=' morning ';appointments[4].booking_lead_days=String(appointments[4].booking_lead_days);appointments[6].appointment_date='2026-10-32';appointments[8].clinic_id='CL999';appointments[10].booking_lead_days=-3;appointments[12].slot=null;appointments.push(JSON.parse(JSON.stringify(appointments[0])));

 return {clinics,appointments};
}
function cleanClinic(raw){
 const clinics=new Set(raw.clinics.map(x=>x._id));
 const dates=(v,m)=>typeof v==='string'&&new RegExp('^2026-'+m+'-(0[1-9]|[12][0-9]|30'+(m==='10'?'|31':'')+')$').test(v);
 const int=(x,lo,hi)=>Number.isInteger(x)&&x>=lo&&x<=hi;
 function prep(rows,key,transform,check){
  const seen=new Set(),cleaned=[],audit=[];
  for(const row of rows){
   const d=JSON.parse(JSON.stringify(row)), code=d[key];
   if(seen.has(code)){audit.push({id:code,action:'remove duplicate',reason:'Repeated business key'});continue}seen.add(code);
   for(const reason of transform(d))audit.push({id:code,action:'correct',reason});
   const problems=check(d);
   if(problems.length){audit.push({id:code,action:'quarantine',reason:problems.join('; ')});continue}
   cleaned.push({...d,_id:code});
  }
  return {cleaned,audit};
 }

 const appointments=prep(raw.appointments,'appointment_id',d=>{
  const fixes=[];if(typeof d.slot==='string'&&d.slot.trim().toLowerCase()==='morning'&&d.slot!=='Morning'){d.slot='Morning';fixes.push('normalized slot')}
  if(typeof d.booking_lead_days==='string'&&/^\d+$/.test(d.booking_lead_days)){d.booking_lead_days=Number(d.booking_lead_days);fixes.push('cast lead time to number')}return fixes;
 },d=>{
  const e=[];
  if(!clinics.has(d.clinic_id))e.push('broken clinic reference');
  if(!dates(d.appointment_date,'10'))e.push('invalid appointment date');
  if(!int(d.booking_lead_days,0,14))e.push('invalid booking lead days');
  if(!['Morning','Afternoon','Evening'].includes(d.slot))e.push(d.slot===null?'missing slot':'invalid slot');
  if(!['No-show','Attended'].includes(d.status))e.push('invalid status');
  if(d.status==='Attended'&&!int(d.wait_min,0,50))e.push('missing/invalid waiting minutes');
  if(d.status==='No-show'&&d.wait_min!==null)e.push('no-show has waiting duration');
  return e;
 });

 return appointments;
}

const fs=require('node:fs'),path=require('node:path');
const raw=buildClinic(),result=cleanClinic(raw);
const write=(file,rows)=>{const p=path.join(__dirname,file);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,'[\n'+rows.map(x=>'  '+JSON.stringify(x)).join(',\n')+'\n]\n')};
write('data/raw/clinics.json',raw.clinics);for(let i=0;i<raw.appointments.length;i+=80)write('data/raw/appointments_'+String(i/80+1).padStart(2,'0')+'.json',raw.appointments.slice(i,i+80));
write('data/cleaned/clinics.json',raw.clinics);for(let i=0;i<result.cleaned.length;i+=80)write('data/cleaned/appointments_'+String(i/80+1).padStart(2,'0')+'.json',result.cleaned.slice(i,i+80));
fs.mkdirSync(path.join(__dirname,'results'),{recursive:true});fs.writeFileSync(path.join(__dirname,'results','cleaning_audit.json'),JSON.stringify(result.audit,null,2)+'\n');console.log({raw:raw.appointments.length,clean:result.cleaned.length});
