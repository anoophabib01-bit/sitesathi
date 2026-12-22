import React from 'react';
export function RailRow({label,value,valueTone,sub,state,open=false,onClick,style}){
  const [h,setH]=React.useState(false);
  const vc={green:'var(--green)',red:'var(--red)',amber:'var(--amber)'}[valueTone]||'var(--text)';
  const alert=state==='alert';
  return <button type="button" aria-expanded={open} onClick={onClick} onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)} style={{display:'grid',gridTemplateColumns:'1fr auto 10px',alignItems:'center',gap:8,width:'100%',textAlign:'left',padding:'var(--pad-row)',borderRadius:'var(--radius-row)',background:alert?'var(--red-dim),var(--surface)':h?'var(--surface2)':'var(--surface)',border:'1px solid '+(alert?'var(--red)':state==='warn'?'var(--amber)':open?'var(--accent)':h?'var(--border2)':'var(--border)'),color:'var(--text)',fontFamily:'inherit',cursor:'pointer',transition:'border-color var(--dur-fast) var(--ease-out),background var(--dur-fast) var(--ease-out)',...style}}>
    <span style={{fontSize:'var(--fs-caption)',fontWeight:700,letterSpacing:'var(--tracking-eyebrow)',textTransform:'uppercase',color:'var(--text-dim)',display:'flex',alignItems:'center',gap:6,minWidth:0}}>{label}</span>
    <span style={{fontFamily:'var(--font-mono)',fontSize:'var(--fs-value)',fontWeight:700,fontVariantNumeric:'tabular-nums',color:vc,whiteSpace:'nowrap'}}>{value}</span>
    <span aria-hidden="true" style={{color:'var(--text-dim)',fontSize:14,lineHeight:1,transform:open?'rotate(90deg)':'none',transition:'transform var(--dur-fast) var(--ease-out)'}}>›</span>
    {sub&&<span style={{gridColumn:'1 / -1',fontSize:11.5,lineHeight:1.45,color:alert?'var(--red)':'var(--text-dim)',display:'-webkit-box',WebkitLineClamp:2,WebkitBoxOrient:'vertical',overflow:'hidden'}}>{sub}</span>}
  </button>;
}
