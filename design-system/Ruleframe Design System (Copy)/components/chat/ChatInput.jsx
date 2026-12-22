import React from 'react';
export function ChatInput({value,onChange,onSend,placeholder='Ask for analysis, log a trade, check patterns...',hints=[],onHint,style}){
  return <div style={{background:'var(--surface)',borderTop:'1px solid var(--border)',padding:'12px 16px',...style}}>
    <div style={{display:'flex',alignItems:'center',gap:8,background:'var(--surface2)',border:'1px solid var(--border)',borderRadius:'var(--radius-bubble)',padding:'6px 6px 6px 14px'}}>
      <input value={value} onChange={e=>onChange&&onChange(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&onSend)onSend();}} placeholder={placeholder} style={{flex:1,minWidth:0,background:'transparent',border:'none',outline:'none',color:'var(--text)',fontFamily:'inherit',fontSize:14}}/>
      <button aria-label="Send" onClick={onSend} style={{width:40,height:40,borderRadius:'var(--radius-nav)',border:'none',background:'var(--accent)',color:'var(--accent-active-text)',fontWeight:800,fontSize:18,cursor:'pointer'}}>↑</button>
    </div>
    {hints.length>0&&<div style={{display:'flex',gap:6,flexWrap:'wrap',marginTop:10}}>{hints.map(h=><button key={h} onClick={()=>onHint&&onHint(h)} style={{fontFamily:'inherit',fontSize:'var(--fs-caption)',padding:'5px 11px',borderRadius:'var(--radius-chip)',background:'var(--surface2)',border:'1px solid var(--border)',color:'var(--text-dim)',cursor:'pointer'}}>{h}</button>)}</div>}
  </div>;
}
