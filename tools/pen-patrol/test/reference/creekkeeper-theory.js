/* Pure exercise-recognition theory; no DOM or device access. */
(function(root){
'use strict';
const EXERCISES=Object.freeze({
 knee:{label:'Seated knee extension',view:'Side view',joints:[23,25,27],out:'Extend within approved range',back:'Return to start'},
 slide:{label:'Heel slide',view:'Side view of bed',joints:[23,25,27],out:'Slide within approved range',back:'Slide back to start'},
 march:{label:'Seated hip flexion',view:'Side view',joints:[11,23,25],out:'Move within approved range',back:'Return to start'},
 ankle:{label:'Ankle movement',view:'Side view of lower leg and foot',joints:[25,27,31],out:'Move ankle within approved range',back:'Return to start'}
});
const LIMITS=Object.freeze({maxReps:30,maxHoldMs:10000,maxGapMs:500,confirmMs:240,minDelta:6,margin:.025,minVisibility:.65,maxSamples:12,minSamples:6,maxSpread:7});
const finite=Number.isFinite;
function clamp(x,a=0,b=1){return Math.min(b,Math.max(a,x))}
function good(p){return !!p&&finite(p.x)&&finite(p.y)&&finite(p.visibility)&&p.visibility>=LIMITS.minVisibility&&p.x>LIMITS.margin&&p.x<1-LIMITS.margin&&p.y>LIMITS.margin&&p.y<1-LIMITS.margin}
function jointIds(exercise,side){const e=EXERCISES[exercise];if(!e||!['left','right'].includes(side))return [];return e.joints.map(i=>i+(side==='right'?1:0))}
function angle(a,b,c,w,h){
 if(!a||!b||!c||!finite(w)||!finite(h)||w<=0||h<=0)return null;
 const ax=(a.x-b.x)*w,ay=(a.y-b.y)*h,cx=(c.x-b.x)*w,cy=(c.y-b.y)*h;
 const u=Math.hypot(ax,ay),v=Math.hypot(cx,cy);if(u<4||v<4)return null;
 return Math.acos(clamp((ax*cx+ay*cy)/(u*v),-1,1))*180/Math.PI;
}
function measure(lm,exercise,side,w,h){
 const ids=jointIds(exercise,side);
 if(ids.length!==3||!Array.isArray(lm)||lm.length<33)return {valid:false,reason:'joints',ids,visible:ids.map(()=>false)};
 const p=ids.map(i=>lm[i]),visible=p.map(good);
 if(!visible.every(Boolean))return {valid:false,reason:'joints',ids,visible};
 const span=Math.max(...p.map(x=>x.x))-Math.min(...p.map(x=>x.x)),height=Math.max(...p.map(x=>x.y))-Math.min(...p.map(x=>x.y));
 if(Math.hypot(span,height)<.105)return {valid:false,reason:'small',ids,visible};
 const value=angle(p[0],p[1],p[2],w,h);
 return {valid:finite(value),reason:finite(value)?'':'geometry',value,ids,visible,anchor:{x:p[0].x,y:p[0].y}};
}
function capture(samples){
 if(!Array.isArray(samples)||samples.length<LIMITS.minSamples||samples.length>LIMITS.maxSamples||!samples.every(finite))return null;
 const a=samples.slice().sort((x,y)=>x-y),spread=a[a.length-1]-a[0];
 if(spread>LIMITS.maxSpread)return null;
 return {value:a[Math.floor(a.length/2)],spread};
}
function calibration(start,end){
 if(!start||!end||![start.value,end.value,start.spread,end.spread].every(finite))return null;
 const delta=end.value-start.value;
 if(Math.abs(delta)<Math.max(LIMITS.minDelta,start.spread*2.5,end.spread*2.5))return null;
 return {start:start.value,delta};
}
function prescription(exercise,side,reps,holdMs){
 if(!EXERCISES[exercise]||!['left','right'].includes(side)||!Number.isInteger(reps)||reps<1||reps>LIMITS.maxReps||!Number.isInteger(holdMs)||holdMs<0||holdMs>LIMITS.maxHoldMs)return null;
 return {exercise,side,reps,holdMs};
}
function create(config,cal){
 if(!config||!cal||!finite(cal.start)||!finite(cal.delta)||Math.abs(cal.delta)<LIMITS.minDelta)return null;
 if(!prescription(config.exercise,config.side,config.reps,config.holdMs))return null;
 return {phase:'START',count:0,limit:config.reps,holdMs:config.holdMs,start:cal.start,delta:cal.delta,since:null,last:null,progress:0,reason:''};
}
function reset(s,reason){return {...s,phase:'START',since:null,last:null,progress:0,reason}}
function update(s,value,t,valid=true){
 if(!s||s.phase==='DONE')return {state:s,event:'none'};
 if(!valid||!finite(value)||!finite(t))return {state:reset(s,'tracking'),event:'lost'};
 if(s.last!==null&&(t<=s.last||t-s.last>LIMITS.maxGapMs))return {state:{...reset(s,'gap'),last:t},event:'lost'};
 const p=(value-s.start)/s.delta;
 let n={...s,last:t,progress:clamp(p),reason:''},event='none';
 if(p>1.28||p<-.35)return {state:{...reset(n,'range'),last:t},event:'reset'};
 const atStart=p>=-.22&&p<=.22,atEnd=p>=.84&&p<=1.18;
 function confirmed(condition,duration){if(!condition){n.since=null;return false}if(n.since===null)n.since=t;return t-n.since>=duration}
 if(n.phase==='START'){
  if(confirmed(atStart,LIMITS.confirmMs)){n.phase='OUT';n.since=null;event='ready'}
 }else if(n.phase==='OUT'){
  if(confirmed(atEnd,LIMITS.confirmMs)){n.phase=n.holdMs>0?'HOLD':'RETURN';n.since=n.holdMs>0?t:null;event='endpoint'}
 }else if(n.phase==='HOLD'){
  if(!atEnd){return {state:{...reset(n,'hold-interrupted'),last:t},event:'hold-interrupted'}}
  else if(confirmed(true,n.holdMs)){n.phase='RETURN';n.since=null;event='return'}
 }else if(n.phase==='RETURN'){
  if(confirmed(atStart,LIMITS.confirmMs)){n.count++;n.since=null;n.phase=n.count>=n.limit?'DONE':'OUT';event=n.phase==='DONE'?'complete':'rep'}
 }else return {state:reset(n,'state'),event:'reset'};
 return {state:n,event};
}
root.CKTheory=Object.freeze({EXERCISES,LIMITS,good,jointIds,angle,measure,capture,calibration,prescription,create,reset,update,clamp});
})(typeof window==='undefined'?globalThis:window);