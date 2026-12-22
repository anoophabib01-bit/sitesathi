import React from 'react';
const t={caution:['var(--amber)','var(--amber-dim)'],stop:['var(--red)','var(--red-dim)'],go:['var(--green)','var(--green-dim)'],focus:['var(--accent)','linear-gradient(90deg,var(--accent-dim),transparent 70%)'],neutral:['var(--border2)','var(--surface2)']};
export function Verdict({tone='caution',icon,children,style}){
  const [c,bg]=t[tone]||t.caution;
  return <div style={{display:'flex',gap:8,alignItems:'flex-start',fontSize:'var(--fs-body)',lineHeight:1.5,fontWeight:600,padding:'10px 12px',borderLeft:'3px solid '+c,background:bg,borderRadius:'0 var(--radius-sm) var(--radius-sm) 0',color:'var(--text)',...style}}>{icon!=null&&<span aria-hidden="true">{icon}</span>}<div style={{minWidth:0}}>{children}</div></div>;
}
