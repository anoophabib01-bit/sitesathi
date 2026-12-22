import React from 'react';
const c={green:'var(--green)',red:'var(--red)',amber:'var(--amber)',accent:'var(--accent)'};
export function KpiTile({label,value,tone,sub,size='md',align='center',style}){
  return <div style={{background:'var(--surface2)',border:'1px solid var(--border)',borderRadius:'var(--radius-tile)',padding:'7px 8px',textAlign:align,minWidth:0,...style}}>
    <div style={{fontSize:'var(--fs-micro)',color:'var(--text-dim)',textTransform:'uppercase',letterSpacing:'.05em',lineHeight:1.4}}>{label}</div>
    <div style={{fontSize:size==='lg'?'var(--fs-quad)':'var(--fs-kpi)',fontWeight:700,fontVariantNumeric:'tabular-nums',marginTop:2,color:tone?c[tone]:'var(--text)',lineHeight:1.2}}>{value}</div>
    {sub&&<div style={{fontSize:'var(--fs-micro)',color:'var(--text-dim)',lineHeight:1.4,marginTop:2}}>{sub}</div>}</div>;
}
