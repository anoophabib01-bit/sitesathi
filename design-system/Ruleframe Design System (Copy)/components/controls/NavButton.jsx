import React from 'react';
export function NavButton({tone='default',icon,trailing,children,style,...rest}){
  const [h,setH]=React.useState(false);
  const s={display:'flex',alignItems:'center',gap:10,width:'100%',textAlign:'left',padding:'10px 12px',borderRadius:'var(--radius-nav)',background:'var(--surface2)',border:'1px solid transparent',color:'var(--text-dim)',fontFamily:'inherit',fontSize:'var(--fs-small)',fontWeight:600,cursor:'pointer',transition:'border-color var(--dur-fast) var(--ease-out),color var(--dur-fast) var(--ease-out)'};
  let ic='var(--text-dim)';
  if(tone==='primary'){Object.assign(s,{borderColor:'var(--green)',color:'var(--text)',background:'linear-gradient(90deg,color-mix(in srgb,var(--green) 14%,transparent),transparent 75%)'});ic='var(--green)';}
  if(tone==='hero'){Object.assign(s,{borderColor:'var(--green)',color:'var(--text)',background:'linear-gradient(90deg,color-mix(in srgb,var(--green) 14%,transparent),transparent 75%)',padding:'14px 14px',fontSize:'var(--fs-lead)',fontWeight:800});ic='var(--green)';}
  if(tone==='danger'){Object.assign(s,{borderColor:'var(--red)',color:'var(--red)',background:'linear-gradient(90deg,color-mix(in srgb,var(--red) 12%,transparent),transparent 75%)'});ic='var(--red)';}
  if(h&&tone==='default'){s.borderColor='var(--border2)';s.color='var(--text)';}
  return <button onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)} style={{...s,...style}} {...rest}>{icon!=null&&<span aria-hidden="true" style={{width:16,textAlign:'center',color:ic}}>{icon}</span>}<span style={{flex:1}}>{children}</span>{trailing!=null&&<span style={{color:'var(--text-dim)'}}>{trailing}</span>}</button>;
}
