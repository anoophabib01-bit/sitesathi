import React from 'react';
export function HintChip({children,style,...rest}){
  const [h,setH]=React.useState(false);
  return <button onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)} style={{fontFamily:'inherit',fontSize:'var(--fs-caption)',padding:'5px 11px',borderRadius:'var(--radius-chip)',background:'var(--surface2)',border:'1px solid '+(h?'var(--border2)':'var(--border)'),color:h?'var(--text)':'var(--text-dim)',cursor:'pointer',whiteSpace:'nowrap',...style}} {...rest}>{children}</button>;
}
