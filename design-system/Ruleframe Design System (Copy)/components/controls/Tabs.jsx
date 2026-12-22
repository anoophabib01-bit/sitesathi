import React from 'react';
export function Tabs({tabs=[],value,onChange,style}){
  return <div role="tablist" style={{display:'flex',flexWrap:'nowrap',gap:3,overflowX:'auto',scrollbarWidth:'none',...style}}>
    {tabs.map(t=>{const v=typeof t==='string'?t:t.value;const l=typeof t==='string'?t:t.label;const on=v===value;
      return <button key={v} role="tab" aria-selected={on} onClick={()=>onChange&&onChange(v)} style={{fontFamily:'inherit',fontSize:'var(--fs-tab)',fontWeight:700,padding:'6px 7px',minWidth:0,flex:'0 1 auto',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis',borderRadius:'var(--radius-tab)',cursor:'pointer',background:on?'var(--accent)':'var(--surface)',border:'1px solid '+(on?'var(--accent)':'var(--border)'),color:on?'var(--accent-active-text)':'var(--text-dim)'}}>{l}</button>;})}
  </div>;
}
