const fs=require('fs'), clinicDb=db.getSiblingDB('bdma_075013_clinic');
const read=name=>JSON.parse(fs.readFileSync('assignment2/data/cleaned/'+name,'utf8'));
const src={clinics:read('clinics.json'),appointments:["appointments_01.json","appointments_02.json","appointments_03.json","appointments_04.json"].flatMap(read)};
for(const [name,docs] of Object.entries(src)){
 const col=clinicDb.getCollection(name);col.bulkWrite(docs.map(doc=>({replaceOne:{filter:{_id:doc._id},replacement:doc,upsert:true}})));const actual=col.countDocuments({});printjson({name,expected:docs.length,actual});if(actual!==docs.length)throw Error('Unexpected extra records');
}
