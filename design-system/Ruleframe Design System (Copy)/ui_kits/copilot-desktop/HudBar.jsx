function HudBar(){
  const inp={width:62,background:'var(--surface2)',border:'1px solid var(--border)',borderRadius:6,padding:'4px 7px',color:'var(--text)',fontFamily:'inherit',fontSize:11};
  return <div style={{height:46,flex:'none',display:'flex',alignItems:'center',gap:10,padding:'0 14px',background:'var(--panel)',borderTop:'1px solid var(--border)',fontSize:12,color:'var(--text-mid)',fontVariantNumeric:'tabular-nums',whiteSpace:'nowrap',overflow:'hidden'}}>
    <b style={{color:'var(--green)'}}>● LIVE · ✓ CLEAR — 4/12 trades</b>
    <span style={{overflow:'hidden',textOverflow:'ellipsis',minWidth:0}}>Day $326 · trades 4/12 · stop −$326 · RATCHET −$326 (yday +$84) · size 2/4 · vol 0/36 · score 93 · ⚠ COUNT broker 0 round trip(s) vs tracked 4</span>
    <span style={{flex:1}}></span><input placeholder="size" style={inp}/><input placeholder="P&L $" style={inp}/>
    <button style={{background:'var(--surface2)',border:'1px solid var(--border)',borderRadius:8,padding:'5px 10px',color:'var(--text-mid)',fontWeight:700,fontSize:11,fontFamily:'inherit',cursor:'pointer'}}>Log trade</button>
  </div>;
}
window.HudBar=HudBar;