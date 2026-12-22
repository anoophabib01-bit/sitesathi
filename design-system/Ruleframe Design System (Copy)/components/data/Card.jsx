import React from 'react';
const edges={stop:'var(--red)',go:'var(--green)',caution:'var(--amber)',focus:'var(--accent)'};
export function Card({title,aside,tone,edge,radius='var(--radius-card)',children,style}){
  const c=tone?edges[tone]:null;
  return <section style={{background:tone?'linear-gradient(90deg,color-mix(in srgb,'+c+' 10%,transparent),transparent 75%),var(--surface)':'var(--surface)',border:'1px solid '+(c||'var(--border)'),borderLeft:edge?'3px solid '+(edges[edge]||'var(--accent)'):undefined,borderRadius:radius,padding:'var(--pad-block)',boxShadow:'none',...style}}>
    {(title||aside)&&<div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:8,marginBottom:10}}>
      {title&&<div style={{fontSize:'var(--fs-caption)',fontWeight:700,letterSpacing:'var(--tracking-eyebrow)',textTransform:'uppercase',color:'var(--text-dim)',display:'flex',alignItems:'center',gap:6}}>{title}</div>}{aside}</div>}
    {children}</section>;
}
