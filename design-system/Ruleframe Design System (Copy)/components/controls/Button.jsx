import React from 'react';
const base={display:'inline-flex',alignItems:'center',gap:6,fontFamily:'inherit',fontSize:'var(--fs-btn)',fontWeight:700,padding:'var(--pad-btn)',borderRadius:'var(--radius-btn)',border:'1px solid var(--border)',background:'var(--surface2)',color:'var(--text-dim)',cursor:'pointer',boxShadow:'none',lineHeight:1.3,whiteSpace:'nowrap',transition:'border-color var(--dur-fast) var(--ease-out),color var(--dur-fast) var(--ease-out),background var(--dur-fast) var(--ease-out)'};
const variants={
  neutral:{},
  accent:{background:'var(--accent)',borderColor:'var(--accent)',color:'var(--accent-active-text)'},
  cyan:{background:'var(--cyan)',borderColor:'var(--cyan)',color:'var(--accent-active-text)'},
  danger:{borderColor:'var(--red)',color:'var(--red)',fontWeight:600},
  amber:{background:'var(--amber)',borderColor:'var(--amber)',color:'#1a1400'},
  light:{background:'var(--text)',borderColor:'var(--text)',color:'var(--bg)'}
};
const sizes={sm:{fontSize:'var(--fs-caption)',padding:'5px 9px'},md:{},lg:{fontSize:'var(--fs-body)',padding:'9px 14px',borderRadius:'var(--radius-nav)'}};
export function Button({variant='neutral',size='md',active=false,disabled=false,icon,children,style,...rest}){
  const [h,setH]=React.useState(false);
  const v=variants[variant]||{};
  const hover=h&&!disabled?(variant==='neutral'?{borderColor:'var(--border2)',color:'var(--text)'}:variant==='danger'?{background:'var(--red)',color:'#fff'}:{filter:'brightness(1.1)'}):{};
  const act=active&&variant==='neutral'?{borderColor:'var(--accent)',color:'var(--text)'}:{};
  return <button disabled={disabled} onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)} style={{...base,...v,...sizes[size],...act,...hover,...(disabled?{opacity:.6,cursor:'not-allowed'}:{}),...style}} {...rest}>{icon!=null&&<span aria-hidden="true">{icon}</span>}{children}</button>;
}
