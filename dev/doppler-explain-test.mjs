import assert from 'node:assert/strict';
import {passAt,curveShape,readBackwards,parabolaPeak,readCurve} from '../doppler/explain-math.js';
import {predictReceivedCurve,interpolateArrival} from '../doppler/physics.js';
import {fitDopplerShape} from '../doppler/detection.js';
import {makeDemo} from '../doppler/demo.js';
const near=(a,b,tol,label)=>assert.ok(Math.abs(a-b)<=tol,`${label}: ${a} vs ${b}`);
const pass={speed:120,distance:1500,tone:160};
// Retarded-time identity, and agreement with the lab's own WGS84 predictor.
for(let T=-40;T<=40;T+=.5){const p=passAt(T,pass);near(p.emitted+p.range/343,T,1e-9,'arrival identity');assert.ok(p.emitted<T);}
const lat=49.25,lon=-123.1,sec=Array.from({length:241},(_,i)=>(i-120)*.5);
const track={times_utc:sec.map(t=>1e6+t),latitudes:sec.map(()=>lat),longitudes:sec.map(t=>lon+t*120/(6378137/Math.sqrt(1-6.69437999014e-3*Math.sin(lat*Math.PI/180)**2)*Math.cos(lat*Math.PI/180))*180/Math.PI),altitudes_m:sec.map(()=>1500),altitude_datum:'geometric'};
const curve=predictReceivedCurve(track,{latitude:lat,longitude:lon,elevation_m:0});
for(let T=-30;T<=30;T+=2)near(passAt(T,pass).heard,160*interpolateArrival(curve,1e6+T),.15,'matches predictReceivedCurve');
// Asymptotes, slope and the inverse.
const shape=curveShape(pass),h=1e-3,c0=shape.closestHeardAt;
near(passAt(-1e5,pass).heard,shape.high,.01,'approach level');near(passAt(1e5,pass).heard,shape.low,.01,'departure level');
near((passAt(c0+h,pass).heard-passAt(c0-h,pass).heard)/(2*h),shape.slope,1e-4,'slope');near(passAt(c0,pass).heard,160,1e-9,'true tone at closest');
const back=readBackwards(shape);near(back.speed,120,1e-9,'speed');near(back.distance,1500,1e-6,'distance');near(back.tone,160,1e-9,'tone');
// Exact parabola recovery.
const par=x=>5-3*(x-.2)**2,peak=parabolaPeak(par(-1),par(0),par(1));near(peak.shift,.2,1e-12,'peak shift');near(peak.height,5,1e-12,'peak height');
assert.equal(parabolaPeak(1,1,1).shift,0);
assert.throws(()=>passAt(0,{speed:343,distance:1,tone:1}),/subsonic/);
// Curve readings on the synthetic flights: 105 m/s, slant distances hypot(1200,1800) and hypot(1700,2200).
let seed=9;const noise=()=>{let s=0;for(let i=0;i<12;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;s+=seed/4294967296;}return s-6;};
makeDemo().events.forEach((e,i)=>{const f=e.frequencies_hz.map(v=>v+.3*noise()),r=readCurve(e.times_s,f,fitDopplerShape(e.times_s,f));
  near(r.speed,105,4,'demo speed');near(r.distance,[2163.3,2780.3][i],150,'demo distance');assert.equal(r.speedLoose||r.distanceLoose,false);
  assert.ok(r.speedRange[0]<=105&&r.speedRange[1]>=105,'true speed lies in range');});
// Only the start of a pass: the reading must admit it is loose.
const part=[];for(let T=-14;T<=-2;T+=.25)part.push(T);const pf=part.map(T=>passAt(T,{...pass,distance:2500}).heard+.4*noise()),pr=readCurve(part,pf,fitDopplerShape(part,pf));
assert.equal(pr.distanceLoose,true,'partial pass is loose');
console.log('PASS explainer maths: arrival identity, parity with the WGS84 predictor, asymptotes, slope, inverse readings, sub-bin peak, and loose partial passes.');
