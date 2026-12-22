import React from 'react';
const tones={go:['var(--green)','var(--green-tint)'],caution:['var(--amber)','var(--amber-tint)'],stop:['var(--red)','var(--red-tint)'],neutral:['var(--text-mid)','transparent'],london:['var(--london)','color-mix(in srgb,var(--london) 8%,transparent)'],ny:['var(--ny)','color-mix(in srgb,var(--ny) 8%,transparent)']};
export function ChoiceChip({selected=false,tone='go',size='sm',icon,children,style,...rest}){
  const [c,bg]=tones[tone]||tones.go;
  const s=size==='md'?{fontSize:'var(--fs-tag)',padding:'6px 14px',borderRadius:'var(--radius-choice-md)'}:{fontSize:'var(--fs-micro)',padding:'4px 7px',borderRadius:'var(--radius-choice)'};
  return <button aria-pressed={selected} style={{display:'inline-flex',alignItems:'center',gap:4,fontFamily:'inherit',whiteSpace:'nowrap',cursor:'pointer',border:'1px solid var(--border)',background:'transparent',color:'var(--text-dim)',transition:'all var(--dur-fast) var(--ease-out)',...s,...(selected?{borderColor:'color-mix(in srgb,'+c+' 55%,transparent)',color:c,background:bg,fontWeight:700}:{}),...style}} {...rest}>{icon!=null&&<span aria-hidden="true">{icon}</span>}{children}</button>;
}
