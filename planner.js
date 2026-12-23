"use strict";
const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const overlaps = (a,b) => a.day===b.day && a.start<b.end && b.start<a.end;
const clock = m => String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');

function parse(source) {
  const groups = new Map(), blocked = [];
  let combinations=1;
  source.split('\n').forEach((row,i)=>{
    if (!row.trim()) return;
    const fail = msg => {throw Error('Line '+(i+1)+' — '+msg)};
    const [name,section,...slots]=row.trim().split(/\s+/);
    if (!slots.length) fail('Use Course Section Mon@09:00-10:00');
    const meetings=[];
    for (const slot of slots) {
      const match=slot.match(/^([a-z]{3})@(\d\d?):([0-5]\d)-(\d\d?):([0-5]\d)$/i);
      if (!match) fail('Check day and time in '+slot);
      const [,day,h,m,H,M]=match;
      const start=h*60 + +m, end=H*60 + +M;
      const d=days.findIndex(x=>x.toLowerCase()===day.toLowerCase());
      if (d<0 || end>1440 || start>=end) fail('Use Mon to Sun and an increasing time range.');
      const event={day:d,start,end,name,section};
      if (meetings.some(a=>overlaps(a,event))) fail('This section overlaps itself.');
      meetings.push(event);
    }
    if(name==='!') {blocked.push(...meetings);return}
    if (!groups.has(name)) groups.set(name,[]);
    const choices=groups.get(name);
    if (choices.some(c=>c.section===section)) fail('Put all meetings of this section on one line.');
    choices.push({name,section,meetings});
  });
  if(!groups.size) throw Error('Add at least one course.');
  for (const list of groups.values()) combinations*=list.length;
  if(combinations>50000 || groups.size>16 || source.length>4000) throw Error('Try fewer options. Limit 16 courses and 50,000 combinations.');
  return {groups:[...groups.values()],blocked,combinations};
}

function metrics(events) {
  const sorted=events.slice().sort((a,b)=>a.day-b.day || a.start-b.start);
  let trips=0,wait=0,prev;
  for(const e of sorted){
    if(prev && prev.day===e.day) wait+=e.start-prev.end;
    else trips++;
    prev=e;
  }
  return {events:sorted,trips,wait};
}

// Each variable is a course. Its domain is the set of offered sections.
function solve(data) {
  const {groups,blocked}=data;
  const valid=[], clashes=new Map();
  function visit(i,chosen) {
    if(i===groups.length){valid.push(metrics(chosen));return}
    for(const option of groups[i]){
      let conflict;
      for(const m of option.meetings){
        const other=blocked.find(x=>overlaps(x,m)) || chosen.find(x=>overlaps(x,m));
        if(other){
          const label=x=>x.name==='!'?x.section:x.name+' '+x.section;
          conflict=label(m)+' overlaps '+label(other)+' on '+days[m.day]+' at '+clock(Math.max(m.start,other.start));
          break;
        }
      }
      if(conflict) clashes.set(conflict,true);
      else visit(i+1,chosen.concat(option.meetings));
    }
  }
  visit(0,[]);
  return {valid,clashes:[...clashes.keys()]};
}
function rank(plans,mode){
  const gap=(a,b)=>a.wait-b.wait || a.trips-b.trips;
  const fare=(a,b)=>a.trips-b.trips || a.wait-b.wait;
  return plans.slice().sort(mode==='gap'?gap:fare);
}
if(typeof module!=='undefined') module.exports={parse,solve,rank,metrics};
