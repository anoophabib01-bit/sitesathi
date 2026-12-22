import React from 'react';
const t={go:'var(--green)',nogo:'var(--red)',pending:'var(--amber)',neutral:'var(--text-dim)',accent:'var(--accent)'};
export function Pill({tone='neutral',size='sm',children,style}){
  const c=t[tone]||t.neutral;
  const s=size==='lg'?{fontSize:'var(--fs-caption)',padding:'4px 12px',borderRadius:'var(--radius-pill)',fontWeight:700,letterSpacing:'normal'}:size==='md'?{fontSize:'var(--fs-caption)',padding:'2px 8px',borderRadius:'var(--radius-sm)',fontWeight:800,letterSpacing:'.04em'}:{fontSize:'var(--fs-micro)',padding:'2px 6px',borderRadius:5,fontWeight:800,letterSpacing:'var(--tracking-pill)'};
  return <span style={{display:'inline-flex',alignItems:'center',gap:4,whiteSpace:'nowrap',background:'var(--surface2)',border:'1px solid '+(tone==='neutral'?'var(--border)':c),color:c,lineHeight:1.3,...s,...style}}>{children}</span>;
}
