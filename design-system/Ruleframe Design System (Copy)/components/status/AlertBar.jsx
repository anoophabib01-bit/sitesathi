import React from 'react';
export function AlertBar({tone='stop',pulse=true,children,style}){
  const c=tone==='caution'?'var(--amber)':'var(--red)';
  return <div role="alert" style={{background:c,color:tone==='caution'?'#1a1400':'#fff',fontWeight:800,fontSize:'var(--fs-body)',letterSpacing:'.06em',textAlign:'center',padding:'7px 12px',animation:pulse?'rf-pulse var(--pulse-alarm) ease-in-out infinite':'none',...style}}>{children}</div>;
}
