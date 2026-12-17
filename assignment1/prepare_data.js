// Transform the existing automobile CSV without inventing missing historical values.
// Uses numeric types and nested dimensions/engine objects, plus clearly synthetic maintenance events.
function prepareAuto(csv){
 const lines=csv.trim().split(/\r?\n/), headers=lines[0].split(',');
 const seen=new Set(), audits={input_rows:lines.length-1,exact_duplicate_rows:0,invalid_rows:[],missing_sentinels:{},category_corrections:{},retained_missing_fields:{}};
 const cars=[], makerMap=new Map();
 const num=(value,key)=>{if(value==='?'){audits.missing_sentinels[key]=(audits.missing_sentinels[key]||0)+1;return null;} const v=Number(value);if(!Number.isFinite(v))throw Error('invalid numeric '+key);return v};
 const countWords={two:2,three:3,four:4,five:5,six:6,eight:8,twelve:12};
 const categories={ 'alfa-romero':'alfa-romeo','peugot':'peugeot' };
 for(let idx=1;idx<lines.length;idx++){
  const source=lines[idx];
  if(seen.has(source)){audits.exact_duplicate_rows++;continue;}seen.add(source);
  const row=source.split(',');
  if(row.length!==headers.length){audits.invalid_rows.push({line:idx+1,reason:'field count'});continue}
  const r=Object.fromEntries(headers.map((key,i)=>[key,row[i]]));
  let make=r.make.trim().toLowerCase(), brand=categories[make]||make;
  if(brand!==make)audits.category_corrections[make]=(audits.category_corrections[make]||0)+1;
  const n=k=>num(r[k],k);
  const doors=r['num-of-doors']==='?'?(audits.missing_sentinels['num-of-doors']=(audits.missing_sentinels['num-of-doors']||0)+1,null):countWords[r['num-of-doors']];
  const d={_id:'V'+String(idx).padStart(3,'0'),source_row:idx,manufacturer_id:brand,source_make:make,symboling:n('symboling'),normalized_losses:n('normalized-losses'),fuel_type:r['fuel-type'],aspiration:r.aspiration,doors,body_style:r['body-style'],drive_wheels:r['drive-wheels'],dimensions:{wheel_base_in:n('wheel-base'),length_in:n('length'),width_in:n('width'),height_in:n('height'),curb_weight_lb:n('curb-weight')},engine:{location:r['engine-location'],type:r['engine-type'],cylinders:countWords[r['num-of-cylinders']],size_cuin:n('engine-size'),fuel_system:r['fuel-system'],bore_in:n('bore'),stroke_in:n('stroke'),compression_ratio:n('compression-ratio'),horsepower:n('horsepower'),peak_rpm:n('peak-rpm')},city_mpg:n('city-mpg'),highway_mpg:n('highway-mpg'),price_usd:n('price')};
  if(!brand||!['diesel','gas'].includes(d.fuel_type)||!['convertible','hardtop','hatchback','sedan','wagon'].includes(d.body_style)||d.symboling<-3||d.symboling>3||d.city_mpg<=0||d.highway_mpg<=0||d.price_usd!==null&&d.price_usd<=0||Object.values(d.dimensions).some(v=>v<=0)||d.engine.size_cuin<=0){audits.invalid_rows.push({line:idx+1,reason:'invalid domain or range'});continue}
  cars.push(d);makerMap.set(brand,{_id:brand,manufacturer_name:brand,source:'distinct cleaned make'});
 }
 const manufacturers=[...makerMap.values()].sort((a,b)=>a._id.localeCompare(b._id));
 // A service event is fabricated for a specification to illustrate the reference; not actual maintenance history.
 const service_records=cars.filter((_,i)=>i%2===0).flatMap((car,i)=>Array.from({length:i%4===0?2:1},(_,j)=>({_id:'S'+car._id.slice(1)+'_'+(j+1),vehicle_id:car._id,service_date:'2026-08-'+String(1+(i+j*7)%28).padStart(2,'0'),service_type:['Inspection','Oil Change','Brake Check'][(i+j)%3],charges_inr:800+((i*137+j*99)%4200),duration_min:30+((i*17+j*11)%91),synthetic:true})));
 audits.output_rows=cars.length;audits.manufacturers=manufacturers.length;audits.synthetic_service_records=service_records.length;
 audits.retained_missing_fields={...audits.missing_sentinels};
 return {cars,manufacturers,service_records,audits};
}

const fs=require('node:fs'), path=require('node:path');
const base=path.join(__dirname,'data','cleaned');fs.mkdirSync(base,{recursive:true});
const prepared=prepareAuto(fs.readFileSync(path.join(__dirname,'data','raw','Automobile_data.csv'),'utf8'));
const write=(name,rows)=>fs.writeFileSync(path.join(base,name),'[\n'+rows.map(x=>'  '+JSON.stringify(x)).join(',\n')+'\n]\n');
for(let i=0;i<prepared.cars.length;i+=50)write('automobile_data_'+String(i/50+1).padStart(2,'0')+'.json',prepared.cars.slice(i,i+50));
write('manufacturers.json',prepared.manufacturers);write('service_records.json',prepared.service_records);
fs.mkdirSync(path.join(__dirname,'results'),{recursive:true});
fs.writeFileSync(path.join(__dirname,'results','cleaning_audit.json'),JSON.stringify(prepared.audits,null,2)+'\n');console.log(prepared.audits);
