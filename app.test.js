'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {parseKit,totals,place}=require('./app.js');

const part={name:'Spare battery',qty:2,count:1,x:.15,y:.8};
const kit={format:'gear-kit-map/1',name:'Camera',photo:'data:image/jpeg;base64,AAAA',parts:[part]};

test('a saved kit retains partial counts and relative pin positions',()=>{
  const parsed=parseKit(JSON.parse(JSON.stringify(kit)));
  assert.deepEqual(parsed,kit);
  parsed.parts[0].count=2;
  assert.equal(kit.parts[0].count,1);
});
test('totals count individual pieces',()=>{
  assert.deepEqual(totals([part,{qty:4,count:0}]),{qty:6,count:1});
  assert.deepEqual(totals([]),{qty:0,count:0});
});
test('drag position accounts for offsets and clips at the photo boundary',()=>{
  const p={};
  const rect={left:100,top:200,width:600,height:400};
  place(p,250,400,rect);
  assert.deepEqual(p,{x:.25,y:.5});
  place(p,-20,900,rect);
  assert.deepEqual(p,{x:0,y:1});
});
test('reject invalid coordinates, quantities and counts',()=>{
  for(const patch of [{x:-.1},{y:Infinity},{qty:0},{qty:1.9},{qty:1000},{count:-1},{count:3},{name:['a']}]){
    assert.throws(()=>parseKit({...kit,parts:[{...part,...patch}]}));
  }
});
test('reject remote, malformed and non-raster photo sources',()=>{
  for(const photo of ['https://example.invalid/x',null,'data:image/svg+xml;base64,AAAA',['data:image/jpeg;base64,AAAA']])
    assert.throws(()=>parseKit({...kit,photo}));
  assert.throws(()=>parseKit({...kit,format:'other'}));
});
