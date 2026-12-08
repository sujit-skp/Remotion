import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, Sequence, interpolate, registerRoot, staticFile, useCurrentFrame} from 'remotion';
import listings from './listings.json';

const blue='#233f9f', cream='#faf5e9', ink='#15254d';
const rooms=[1,4,0,5,3].map(i=>listings[i]);
const districts=['Leopoldstadt','Josefstadt','Meidling','Favoriten','Brigittenau'];
const fill:React.CSSProperties={position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover'};
const pos=(left:number,top:number):React.CSSProperties=>({position:'absolute',left,top});
const clamp=(f:number,a:number,b:number,x:number,y:number)=>interpolate(f,[a,b],[x,y],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
function Picture({name,style={}}:{name:string;style?:React.CSSProperties}){return <Img src={staticFile(name)} style={{...fill,...style}}/>}
function Mark({light=false}:{light?:boolean}){return <div style={{display:'flex',alignItems:'center',gap:12,color:light?cream:blue,fontWeight:750,fontSize:40,letterSpacing:0}}><Img src={staticFile('mark.svg')} style={{width:68,height:68,filter:light?'brightness(0) invert(1)':undefined}}/>WOHNA</div>}
const label:React.CSSProperties={fontSize:30,fontWeight:700,letterSpacing:4,textTransform:'uppercase'};
const display:React.CSSProperties={fontFamily:'Georgia,serif',fontWeight:400,letterSpacing:-5,lineHeight:1.03};
const shade='linear-gradient(0deg,rgba(8,16,36,.92) 4%,rgba(8,16,36,.73) 28%,transparent 69%,rgba(8,16,36,.28) 100%)';
function Intro({dinner=false}:{dinner?:boolean}){
 const f=useCurrentFrame();
 return <AbsoluteFill><Picture name={dinner?'dinner.png':'winter.png'} style={{transform:'scale('+clamp(f,0,89,1,1.09)+')'}}/><AbsoluteFill style={{background:shade}}/><div style={pos(76,200)}><Mark light/></div><div style={{...pos(74,1160),color:cream,transform:'translateY('+clamp(f,0,10,22,0)+'px)'}}><div style={label}>{dinner?'A new city. A new home.':'Moving to Vienna'}</div><div style={{...display,fontSize:dinner?100:122,marginTop:22}}>{dinner?<>Your new Vienna<br/><i>chapter starts here.</i></>:<>This<br/><i>December?</i></>}</div></div></AbsoluteFill>
}
function Reveal(){
 const f=useCurrentFrame();
 return <AbsoluteFill style={{background:blue,color:cream}}><div style={pos(72,200)}><Mark light/></div>
 <div style={{...pos(72,360),...label}}>December move-in</div><div style={{...pos(65,423),...display,fontSize:109}}>Five rooms<br/><i>to discover.</i></div>
 <div style={{...pos(80,1030),width:915,height:520,background:'#1b2030',borderRadius:29,padding:20,transform:'perspective(1200px) rotateX('+clamp(f,0,20,20,0)+'deg)',boxSizing:'border-box'}}><div style={{position:'relative',height:'100%',overflow:'hidden',borderRadius:10,background:'white'}}><Picture name="desktop.png"/></div><div style={{position:'absolute',bottom:-18,left:-46,width:1006,height:25,borderRadius:'0 0 35px 35px',background:'#ccd3df'}}/></div>
 {rooms.map((r,i)=>{let t=clamp(f,10+i*5,30+i*5,0,1);return <div key={r.id} style={{...pos(65+i*174,888+(1-t)*240),width:235,height:264,background:cream,padding:8,opacity:t,transform:'rotate('+((i-2)*6)+'deg)',boxShadow:'0 10px 20px #13265b55'}}><div style={{position:'relative',height:'100%',overflow:'hidden'}}><Picture name={'room-'+r.id+'.webp'}/></div></div>})}</AbsoluteFill>
}
function Room({i}:{i:number}){
 const f=useCurrentFrame(),r=rooms[i],district=r.address.slice(-3,-1),rates=JSON.parse(r.monthly||'{}'),dec=rates['2026-12-01']||r.typical;
 return <AbsoluteFill style={{background:cream,color:ink,transform:'translateX('+clamp(f,0,5,72,0)+'px)'}}>
 <div style={{...pos(0,0),width:1080,height:1080,overflow:'hidden'}}><Picture name={'room-'+r.id+'.webp'} style={{transform:'scale('+clamp(f,0,59,1.01,1.06)+')'}}/></div>
 <div style={{...pos(70,210),background:cream,color:blue,padding:'14px 26px',borderRadius:50,...label}}>Room 0{i+1} / 05</div>
 <div style={{...pos(70,1130),width:945}}><div style={{...label,color:blue}}>Vienna · District {district} · {districts[i]}</div>
 <div style={{...display,fontSize:r.name.startsWith('Laxen')?87:99,marginTop:20}}>{r.name.split(' ')[0]}</div>
 <div style={{fontSize:32,marginTop:8,color:'#46536c'}}>Room {r.name.split(' ').slice(1).join(' ')} · December 1 move-in</div>
 <div style={{borderTop:'2px solid #bcbcaf',marginTop:26,paddingTop:15,display:'flex',alignItems:'baseline',gap:20,color:blue}}><b style={{fontSize:93,letterSpacing:-6}}>€{dec}</b><span style={{fontSize:38}}>{dec===r.typical?'/ month':'for December'}</span></div>
 {dec!==r.typical && <div style={{fontSize:34,marginTop:3}}>Typical rent €{r.typical} / month</div>}</div></AbsoluteFill>
}
function Booking({trust=false}:{trust?:boolean}){
 const f=useCurrentFrame(), calendar=!trust&&f<68;
 return <AbsoluteFill style={{background:trust?blue:cream,color:trust?cream:ink}}><div style={pos(72,200)}><Mark light={trust}/></div>
 <div style={{...pos(72,375),...label}}>{trust?'Verified listings':'Your next move'}</div>
 <div style={{...pos(66,448),...display,fontSize:96}}>{trust?<>Payment<br/><i>protection.</i></>:calendar?<>Pick your<br/><i>dates.</i></>:<>Request<br/><i>to book.</i></>}</div>
 {trust?<div style={{...pos(73,865),width:872,height:640,overflow:'hidden',background:'white',borderRadius:28,boxShadow:'0 24px 70px #101f5a77'}}><Picture name="request.png" style={{width:1810,height:'auto',left:-915,top:-55}}/></div>:
 <div style={{...pos(205,771),width:661,height:840,border:'15px solid #132140',borderRadius:48,overflow:'hidden',background:'white',boxShadow:'0 24px 50px #18254633'}}><Picture name={calendar?'dates.png':'listing.png'} style={{height:'auto',top:calendar?-492:-498}}/></div>}
 </AbsoluteFill>
}
function End(){
 const f=useCurrentFrame();
 return <AbsoluteFill style={{background:blue,color:cream}}>{rooms.map((r,i)=><div key={i} style={{...pos(i<2?i*542:(i-2)*361,i<2?0:450),width:i<2?537:356,height:i<2?445:330,overflow:'hidden'}}><Picture name={'room-'+r.id+'.webp'} style={{transform:'scale('+clamp(f,0,89,1.08,1)+')'}}/></div>)}
 <div style={pos(72,860)}><Mark light/></div><div style={{...pos(70,1010),...display,fontSize:96}}>Your December<br/><i>home is waiting.</i></div>
 <div style={{...pos(73,1325),borderRadius:64,padding:'24px 42px',background:cream,color:blue,fontSize:39,fontWeight:700}}>Explore rooms on Wohna →</div><div style={{...pos(77,1468),fontSize:34}}>wohna.eu</div></AbsoluteFill>
}
function Promo(){return <AbsoluteFill style={{fontFamily:'Segoe UI, sans-serif',background:blue}}><Audio src={staticFile('mix.wav')}/><Sequence durationInFrames={90}><Intro/></Sequence><Sequence from={90} durationInFrames={90}><Intro dinner/></Sequence><Sequence from={180} durationInFrames={90}><Reveal/></Sequence>{rooms.map((_,i)=><Sequence key={i} from={270+i*60} durationInFrames={60}><Room i={i}/></Sequence>)}<Sequence from={570} durationInFrames={150}><Booking/></Sequence><Sequence from={720} durationInFrames={90}><Booking trust/></Sequence><Sequence from={810}><End/></Sequence></AbsoluteFill>}
registerRoot(()=> <Composition id="WohnaDecember" component={Promo} durationInFrames={900} fps={30} width={1080} height={1920}/>);


