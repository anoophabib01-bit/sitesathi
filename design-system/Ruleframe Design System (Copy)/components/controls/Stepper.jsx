import React from 'react';
export function Stepper({value,onDec,onInc,decLabel='Decrease',incLabel='Increase',style}){
  const b={width:22,height:22,display:'grid',placeItems:'center',borderRadius:'var(--radius-sm)',border:'1px solid var(--border)',background:'var(--surface2)',color:'var(--text-dim)',fontFamily:'inherit',fontSize:13,fontWeight:700,cursor:'pointer',padding:0};
  return <span style={{display:'inline-flex',alignItems:'center',gap:6,...style}}>
    <button type="button" aria-label={decLabel} onClick={onDec} style={b}>−</button>
    <span style={{fontFamily:'var(--font-mono)',fontWeight:700,fontSize:'var(--fs-value)',minWidth:28,textAlign:'center',fontVariantNumeric:'tabular-nums'}}>{value}</span>
    <button type="button" aria-label={incLabel} onClick={onInc} style={b}>+</button>
  </span>;
}
