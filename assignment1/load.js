// From repo root: mongosh "$MONGODB_URI" --file assignment1/load.js
const fs=require('fs'), autoDb=db.getSiblingDB('bdma_075013_auto');
const parts=["automobile_data_01.json","automobile_data_02.json","automobile_data_03.json","automobile_data_04.json","automobile_data_05.json"];
const read=name=>JSON.parse(fs.readFileSync('assignment1/data/cleaned/'+name,'utf8'));
const datasets={automobile_data:parts.flatMap(read),manufacturers:read('manufacturers.json'),service_records:read('service_records.json')};
for(const [name,docs] of Object.entries(datasets)){
 const col=autoDb.getCollection(name);
 col.bulkWrite(docs.map(doc=>({replaceOne:{filter:{_id:doc._id},replacement:doc,upsert:true}})));
 const actual=col.countDocuments({});printjson({collection:name,expected:docs.length,actual});
 if(actual!==docs.length)throw Error('Unexpected extra records: '+name+' — use a fresh database');
}
