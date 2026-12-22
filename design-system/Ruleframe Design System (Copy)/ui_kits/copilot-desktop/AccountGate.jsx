function AccountGate({onClose}){
  const accts=[['Account 1 — $84K EVAL','s1 · eval · floor $20,422.00'],['Account 2 — $50K EVAL','s2 · eval · floor $48,000.00'],['Account 3 — $100K FUNDED','s3 · funded · BLOWN']];
  return <div style={{position:'absolute',inset:0,zIndex:50,background:'color-mix(in srgb,var(--bg) 82%,transparent)',display:'grid',placeItems:'center'}}>
    <div style={{width:420,background:'var(--surface)',border:'1px solid var(--border2)',borderRadius:14,boxShadow:'var(--shadow-3)',padding:22}}>
      <div style={{fontSize:17,fontWeight:800,marginBottom:14}}>Which account are you trading?</div>
      <div style={{background:'var(--surface2)',border:'1px solid var(--accent)',borderRadius:10,padding:'12px 14px',marginBottom:12}}><div style={{fontWeight:700}}>Account 1 — $84K EVAL</div><div style={{fontFamily:'var(--font-mono)',fontSize:11,color:'var(--text-dim)',marginTop:2}}>s1 · eval · balance $20,422.50</div></div>
      <button onClick={onClose} style={{width:'100%',padding:'11px',borderRadius:9,border:'none',background:'var(--accent)',color:'var(--accent-active-text)',fontWeight:800,fontSize:13,fontFamily:'inherit',cursor:'pointer'}}>Confirm — this is correct</button>
      <div style={{fontSize:11,color:'var(--text-dim)',margin:'14px 0 6px'}}>Or switch account:</div>
      <div style={{display:'flex',flexDirection:'column',gap:6}}>{accts.slice(1).map(([a,b])=><button key={a} onClick={onClose} style={{textAlign:'left',padding:'9px 12px',borderRadius:9,border:'1px solid var(--border)',background:'var(--surface2)',color:'var(--text)',fontFamily:'inherit',cursor:'pointer'}}><div style={{fontSize:12.5,fontWeight:600}}>{a}</div><div style={{fontFamily:'var(--font-mono)',fontSize:10.5,color:'var(--text-dim)'}}>{b}</div></button>)}</div>
    </div></div>;
}
window.AccountGate=AccountGate;