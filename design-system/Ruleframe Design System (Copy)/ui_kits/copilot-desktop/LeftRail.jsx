function LeftRail({onAction}){
  const {Card,RailRow,Pill,StatRow,Stepper,NavButton,ProgressBar}=window.RuleframeDesignSystem_c98a07;
  const [open,setOpen]=React.useState(null);const [cap,setCap]=React.useState(4);
  const t=k=>setOpen(open===k?null:k);
  return <div style={{width:300,flex:'none',background:'var(--panel)',borderRight:'1px solid var(--border)',display:'flex',flexDirection:'column',position:'relative'}}>
    <div style={{padding:'12px 12px 4px',display:'flex',flexDirection:'column',gap:6,overflow:'auto',flex:1}}>
      <Card title="Since your last exit" edge="focus" radius={12} style={{padding:'12px 13px',marginBottom:4}}>
        <div style={{fontSize:12.5,lineHeight:1.55,color:'var(--text-dim)'}}>No reading yet — either nothing has closed, or price has not moved far enough from your exit to say anything honest.</div>
        <div style={{fontSize:12.5,lineHeight:1.55,fontWeight:600,marginTop:6,paddingTop:6,borderTop:'1px solid var(--border)',fontVariantNumeric:'tabular-nums'}}>Now 20423.00 vs exit 20419.00 = +6.00 pts · 2c +$84 · 4c +$84 (MNQ $4/pt) · range at 4c +$326 / −$326</div>
      </Card>
      <RailRow label="Demo-acct — $84K eval account" value="$20,422.50" sub="Floor $20,422.00 · target $20,423.75 · stop −$326" open={open==='acct'} onClick={()=>t('acct')}/>
      <RailRow label={<>Today <Pill tone="nogo">NO-GO</Pill></>} value="+$326" valueTone="green" sub="NO-GO ✗" state="alert" open={open==='today'} onClick={()=>t('today')}/>
      <RailRow label="No-trade windows" value="clear" sub="Nothing left today · 8 more red later this week" open={open==='news'} onClick={()=>t('news')}/>
    </div>
    <div style={{padding:'12px 12px 14px',display:'flex',flexDirection:'column',gap:6}}>
      <NavButton tone="hero" icon="✓" onClick={()=>onAction('pre-session')}>Pre-Session Check</NavButton>
      <NavButton icon="◎" onClick={()=>onAction('analyze')}>Full Analysis</NavButton>
      <NavButton icon="⋯" trailing="›" onClick={()=>t('more')}>More actions</NavButton>
    </div>
    {open&&<div style={{position:'absolute',left:306,top:open==='more'?'auto':120,bottom:open==='more'?14:'auto',width:340,zIndex:20,background:'var(--surface)',border:'1px solid var(--border2)',borderRadius:14,boxShadow:'var(--shadow-3)',padding:'14px 16px 15px',animation:'rf-fly-in .13s ease-out'}}>
      <button onClick={()=>setOpen(null)} aria-label="Close" style={{position:'absolute',right:10,top:8,background:'none',border:'none',color:'var(--text-dim)',fontSize:16,cursor:'pointer'}}>×</button>
      {open==='acct'&&<><div style={{fontSize:11,fontWeight:700,letterSpacing:1.1,textTransform:'uppercase',color:'var(--text-dim)',marginBottom:10}}>Eval account</div><StatRow label="Balance" value="$20,422.50"/><StatRow label="DD Floor" value="$20,422.00"/><StatRow label="Target" value="$20,423.75" tone="green" pill/><StatRow label="Day stop" value="−$326" tone="red" pill/><ProgressBar value={8} style={{marginTop:10}}/></>}
      {open==='today'&&<><div style={{fontSize:11,fontWeight:700,letterSpacing:1.1,textTransform:'uppercase',color:'var(--text-dim)',marginBottom:10}}>Today</div><div style={{border:'1px solid var(--red)',color:'var(--red)',background:'var(--surface2)',borderRadius:10,textAlign:'center',fontWeight:700,padding:8,marginBottom:10}}>NO-GO — checklist not done</div><StatRow label="Day done at" value="$300"/><StatRow label="Stops left" value="1"/><StatRow label="P&L" value="+$326" tone="green" pill/><StatRow label="Trades" value="4 / 12"/><StatRow label="Size cap" value={<Stepper value={cap} onDec={()=>setCap(Math.max(2,cap-1))} onInc={()=>setCap(Math.min(6,cap+1))}/>}/><div style={{fontSize:11,color:'var(--text-dim)',marginTop:4}}>2–6 per entry · 6 is the hard ceiling</div></>}
      {open==='news'&&<><div style={{fontSize:11,fontWeight:700,letterSpacing:1.1,textTransform:'uppercase',color:'var(--text-dim)',marginBottom:10}}>No-Trade Windows</div>{[['Wed','CPI m/m','18:00'],['Wed','Core CPI m/m','18:00'],['Thu','Unemployment Claims','18:00'],['Fri','FOMC Member Speaks','22:30']].map((r,i)=><div key={i} style={{display:'flex',justifyContent:'space-between',gap:8,padding:'6px 9px',borderRadius:6,fontSize:11,background:'var(--red-dim)',color:'var(--red)',marginBottom:5}}><span>{r[0]} · {r[1]}</span><span style={{fontSize:10}}>{r[2]}</span></div>)}</>}
      {open==='more'&&<><div style={{fontSize:11,fontWeight:700,letterSpacing:1.1,textTransform:'uppercase',color:'var(--text-dim)',marginBottom:10}}>More actions</div><div style={{display:'flex',flexDirection:'column',gap:6}}>{[['★','Analyze Good Trade'],['▤','Reconcile with broker export'],['◱','Power of 3 (AMD)'],['☰','Scan Watchlist'],['📍','Mark London Levels'],['📍','Mark NY Levels'],['🔔','Alerts on NY levels'],['📁','End Day & Save']].map(([i,l])=><NavButton key={l} icon={i}>{l}</NavButton>)}<NavButton tone="danger" icon="■">End Session</NavButton></div></>}
    </div>}
  </div>;
}
window.LeftRail=LeftRail;