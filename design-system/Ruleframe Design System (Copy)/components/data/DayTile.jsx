import React from 'react';
export function DayTile({dow,date,pnl,meta,breaches,check,result='future',style}){
  const r={green:['var(--green-tint)','color-mix(in srgb,var(--green) 40%,transparent)','var(--green)'],red:['var(--red-tint)','color-mix(in srgb,var(--red) 40%,transparent)','var(--red)'],flat:['var(--surface3)','var(--border)','var(--text)'],held:['color-mix(in srgb,var(--accent) 13%,transparent)','color-mix(in srgb,var(--accent) 45%,transparent)','var(--accent)'],future:['transparent','var(--border)','var(--text-dim)']}[result];
  const dashed=result==='future'||result==='held';
  return <div style={{display:'flex',flexDirection:'column',gap:1,minHeight:92,padding:'6px 5px',border:'1px '+(dashed?'dashed':'solid')+' '+r[1],borderRadius:'var(--radius-sm)',background:r[0],opacity:result==='future'?.5:1,minWidth:0,...style}}>
    <div style={{fontSize:'var(--fs-micro)',fontWeight:700,textTransform:'uppercase',letterSpacing:'.06em',color:'var(--text-mid)'}}>{dow}</div>
    <div style={{fontSize:8,color:'var(--text-dim)',marginBottom:3}}>{date}</div>
    {result==='future'?<div style={{fontSize:10,color:'var(--text-dim)',margin:'auto 0',textAlign:'center'}}>—</div>:<>
    <div style={{fontSize:result==='held'?11:13,letterSpacing:result==='held'?'.08em':0,fontWeight:700,fontVariantNumeric:'tabular-nums',color:r[2]}}>{pnl}</div>
    {meta&&<div style={{fontSize:8,color:'var(--text-dim)'}}>{meta}</div>}
    {breaches&&<div style={{fontSize:8,marginTop:'auto',color:'var(--red)'}}>{breaches}</div>}
    {check&&<span style={{fontSize:7,letterSpacing:'.05em',padding:'1px 4px',borderRadius:3,alignSelf:'flex-start',marginTop:2,background:check==='GO'?'var(--green-tint)':'var(--red-tint)',color:check==='GO'?'var(--green)':'var(--red)'}}>{check}</span>}</>}
  </div>;
}
