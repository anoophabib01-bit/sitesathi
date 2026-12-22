function Titlebar({onAccount,stage,setStage,size,setSize,who,setWho,killed,setKilled,clock}){
  const {Segmented,StatusChip,Button}=window.RuleframeDesignSystem_c98a07;
  const chip={display:'flex',alignItems:'center',gap:6,padding:'3px 10px',borderRadius:11,border:'1px solid var(--border)',background:'var(--surface)',fontFamily:'var(--font-mono)',fontSize:11,color:'var(--text-dim)',whiteSpace:'nowrap',cursor:'pointer'};
  return <div style={{height:44,flex:'none',background:'var(--panel)',borderBottom:'1px solid var(--border)',display:'flex',alignItems:'center',gap:12,padding:'0 14px'}}>
    <div style={{fontWeight:800,fontSize:14,letterSpacing:.5,lineHeight:1.05,textTransform:'uppercase'}}>TRADING<br/><span style={{color:'var(--accent)'}}>CO-PILOT</span></div>
    <Segmented tone="amber" options={['EVAL','FUNDED']} value={stage} onChange={setStage}/>
    <Segmented options={['50K','100K','150K']} value={size} onChange={setSize}/>
    <Segmented tone="light" size="sm" options={['YOU','ASSIST']} value={who} onChange={setWho}/>
    <div style={{display:'flex',alignItems:'center',gap:6,fontSize:11,color:'var(--text-dim)'}}><span style={{width:7,height:7,borderRadius:'50%',background:'var(--green)',boxShadow:'0 0 6px var(--green)'}}></span>TradingView connected</div>
    <StatusChip state="armed">Size guard: ARMED · cap 4 · flat</StatusChip>
    <span style={chip}>Plan · open Today</span>
    <span style={{marginLeft:'auto',fontFamily:'var(--font-mono)',fontSize:11,color:'var(--text-dim)',lineHeight:1.3,textAlign:'right'}}>{clock} IST<br/>● NY LIVE</span>
    <Button size="sm" variant={killed?'amber':'danger'} icon={killed?'↻':'🛑'} onClick={()=>setKilled(!killed)}>{killed?'Reconnect TradingView':'Kill TradingView'}</Button>
    <Button size="sm" icon="⇄" onClick={onAccount}>Account</Button>
    <Button size="sm" icon="⚙">Settings</Button>
  </div>;
}
window.Titlebar=Titlebar;