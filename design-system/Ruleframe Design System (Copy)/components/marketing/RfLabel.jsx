import React from 'react';
export function RfLabel({dot,children,boxed=false,style}){
  const l=<span style={{fontFamily:'var(--font-rf-mono)',fontSize:'var(--rf-fs-label)',fontWeight:500,letterSpacing:'var(--rf-tracking-label)',textTransform:'uppercase',color:boxed?'var(--rf-ink-2)':'var(--rf-ink-3)'}}>{children}</span>;
  if(!boxed) return <span style={{display:'inline-flex',alignItems:'center',gap:9,...style}}>{dot&&<span style={{width:6,height:6,borderRadius:'50%',background:'var(--rf-ok)'}}></span>}{l}</span>;
  return <span style={{display:'inline-flex',alignItems:'center',gap:9,border:'1px solid var(--rf-rule)',background:'var(--rf-card)',padding:'6px 13px',...style}}>{dot&&<span style={{width:6,height:6,borderRadius:'50%',background:'var(--rf-ok)'}}></span>}{l}</span>;
}
