import React from 'react';
export function RfButton({variant='ink',size='md',children,style,...rest}){
  const [h,setH]=React.useState(false);
  const v={ink:{background:'var(--rf-ink)',borderColor:'var(--rf-ink)',color:'var(--rf-paper)',opacity:h?.86:1},ghost:{background:'transparent',color:'var(--rf-ink)',borderColor:h?'var(--rf-ink)':'var(--rf-rule)'},lamp:{background:'var(--rf-lamp)',borderColor:'var(--rf-lamp)',color:'#141210',opacity:h?.86:1}}[variant];
  return <a onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)} style={{display:'inline-flex',alignItems:'center',gap:9,fontFamily:'var(--font-rf-sans)',fontSize:size==='sm'?'.8125rem':'.875rem',fontWeight:500,padding:size==='sm'?'7px 14px':'9px 18px',border:'1px solid',textDecoration:'none',cursor:'pointer',transition:'opacity 180ms,border-color 180ms',...v,...style}} {...rest}>{children}</a>;
}
