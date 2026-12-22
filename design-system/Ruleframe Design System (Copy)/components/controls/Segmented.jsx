import React from 'react';
export function Segmented({options=[],value,onChange,tone='accent',size='md',style}){
  const act=tone==='amber'?{background:'var(--amber)',color:'#231a05'}:tone==='light'?{background:'var(--text)',color:'var(--bg)'}:{background:'var(--accent)',color:'var(--accent-active-text)'};
  return <div role="group" style={{display:'inline-flex',background:'var(--surface2)',border:'1px solid var(--border)',borderRadius:'var(--radius-seg)',padding:2,...style}}>
    {options.map(o=>{const v=typeof o==='string'?o:o.value;const l=typeof o==='string'?o:o.label;const on=v===value;
      return <button key={v} aria-pressed={on} onClick={()=>onChange&&onChange(v)} style={{padding:size==='sm'?'4px 9px':'var(--pad-seg)',border:'none',borderRadius:'var(--radius-sm)',fontFamily:'inherit',fontSize:size==='sm'?'var(--fs-tag)':'var(--fs-caption)',fontWeight:700,letterSpacing:'.04em',cursor:'pointer',background:'transparent',color:'var(--text-dim)',transition:'background var(--dur-fast) var(--ease-out),color var(--dur-fast) var(--ease-out)',...(on?act:{})}}>{l}</button>;})}
  </div>;
}
