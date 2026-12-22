import React from 'react';
const c={green:'var(--green)',red:'var(--red)',amber:'var(--amber)'};
export function StatRow({label,value,tone,pill=false,mono=true,style}){
  const col=tone?c[tone]:'var(--text)';
  const p=pill&&(tone==='green'||tone==='red')?{padding:'2px 8px',borderRadius:5,background:'linear-gradient(90deg,transparent,color-mix(in srgb,'+col+' 14%,transparent) 60%,transparent)'}:{};
  return <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:10,padding:'4px 0',...style}}>
    <span style={{color:'var(--text-dim)',fontSize:'var(--fs-small)'}}>{label}</span>
    <span style={{fontFamily:mono?'var(--font-mono)':'inherit',fontSize:'var(--fs-body)',fontWeight:700,fontVariantNumeric:'tabular-nums',color:col,whiteSpace:'nowrap',...p}}>{value}</span></div>;
}
