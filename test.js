const assert=require('node:assert/strict');
const {parse,solve,rank}=require('./planner');
const sample=require('fs').readFileSync(__dirname+'/sample.txt','utf8');
const plans=s=>solve(parse(s)).valid;
assert.equal(parse(sample).combinations,64);
const valid=plans(sample);
assert.equal(valid.length,56);
for(const [mode,w,t] of [['gap',0,3],['fare',90,2]]){
  const p=rank(valid,mode)[0];
  assert.deepEqual([p.wait,p.trips,new Set(p.events.map(e=>e.name)).size],[w,t,5]);
}
assert.equal(plans(sample+'! Work Thu@08:00-15:00').length,0);
assert.equal(plans(sample+'! Work Wed@08:00-15:00').length,10);
assert.equal(plans('X A Mon@9:00-10:00 Wed@9:00-10:00\nY A Wed@09:30-11:00').length,0);
assert.equal(plans('X A Sun@9:00-10:00\nY A Sun@10:00-11:00')[0].wait,0);
for(const bad of ['','X A Mon@10:00-09:00','X A Sun@10:00-24:10','X A Sat@10:00-11:00\nX A Tue@11:00-12:00','Y A Thu@09:00-10:00 Thu@9:05-11:00'])assert.throws(()=>parse(bad));
console.log('Planner checks passed');
