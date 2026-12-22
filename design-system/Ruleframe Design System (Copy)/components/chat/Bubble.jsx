import React from 'react';
export function Bubble({role='assistant',children,style}){
  if(role==='system') return <div style={{alignSelf:'center',maxWidth:'100%',fontSize:'var(--fs-caption)',lineHeight:1.55,color:'var(--text-dim)',background:'var(--surface)',border:'1px solid var(--border)',borderRadius:'var(--radius-pill)',padding:'6px 14px',textAlign:'center',overflowWrap:'anywhere',...style}}>{children}</div>;
  return <div style={{alignSelf:role==='user'?'flex-end':'flex-start',maxWidth:'82%',background:role==='user'?'var(--surface2)':'var(--surface)',border:'1px solid var(--border)',borderRadius:'var(--radius-bubble)',padding:'var(--pad-block)',fontSize:'var(--fs-body)',lineHeight:'var(--lh-body)',color:'var(--text)',boxShadow:'none',overflowWrap:'anywhere',...style}}>{children}</div>;
}
