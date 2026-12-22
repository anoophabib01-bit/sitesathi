// v2 left panel (same 290px): cushion · since last exit · Today / Account / No-trade rows · Maru · actions
function VRow({label,value,valueColor,sub,tone,open,onToggle,children}){
  return <div style={{borderTop:v2.line}}>
    <button onClick={onToggle} aria-expanded={open} style={{display:'grid',gridTemplateColumns:'1fr auto 12px',alignItems:'center',gap:8,width:'100%',padding:'11px 0',background:'none',border:'none',color:'var(--text)',fontFamily:'inherit',cursor:'pointer',textAlign:'left'}}>
      <span style={{fontSize:13,fontWeight:600,display:'flex',alignItems:'center',gap:7}}>{label}</span><span style={{...v2.mono,fontSize:13,fontWeight:600,color:valueColor||'var(--text)'}}>{value}</span><span style={{color:'var(--text-dim)',transform:open?'rotate(90deg)':'none',transition:'transform .15s'}}>›</span>
      {sub&&!open&&<span style={{gridColumn:'1/-1',fontSize:11.5,color:tone==='alert'?'var(--red)':'var(--text-dim)',marginTop:-4}}>{sub}</span>}</button>
    {open&&<div style={{padding:'0 0 14px'}}>{children}</div>}</div>;}
function VKV({k,v,c,ctl}){return <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:8,padding:'4px 0',fontSize:12.5}}><span style={{color:'var(--text-mid)'}}>{k}</span>{ctl||<span style={{...v2.mono,color:c||'var(--text)'}}>{v}</span>}</div>;}
function VStep({v,dec,inc,label}){const b={width:22,height:22,borderRadius:'var(--radius-tile)',border:v2.line,background:'var(--surface)',color:'var(--text-mid)',cursor:'pointer',fontFamily:'inherit',padding:0};return <span style={{display:'inline-flex',alignItems:'center',gap:6}}><button aria-label={'Lower '+label} onClick={dec} style={b}>−</button><span style={{...v2.mono,minWidth:42,textAlign:'center',fontSize:12.5}}>{v}</span><button aria-label={'Raise '+label} onClick={inc} style={b}>+</button></span>;}
function V2Left({acct,stage,state,today,onEndSession,onEndDay,onMarkExit,onAccountAction,onNewsChart,hidden,who='YOU',setWho}){
  const terms=PP.terms[acct.size]||PP.terms['50K'];const P=PP.dayPlan;
  const breached=state==='breached',empty=state==='empty';
  const bal=empty?terms.start:state==='near'?48730:breached?47960:acct.balance;
  const floor=empty?terms.start-2000:48420,cushion=bal-floor;
  const [open,setOpen]=React.useState(null);const tg=k=>setOpen(open===k?null:k);
  const [cap,setCap]=React.useState(P.sizeCap),[done,setDone]=React.useState(P.doneAt),[streak,setStreak]=React.useState(P.streakGate),[days,setDays]=React.useState(7);
  const go=state==='normal'||state==='corrected';
  const X=PP.lastExit;
  if(hidden) return null;
  return <aside data-tour="left" style={{width:290,flex:'none',background:'var(--panel)',borderRight:v2.line,display:'flex',flexDirection:'column',padding:'18px 18px 14px',overflow:'auto',minHeight:0}}>
    <div data-tour="who" title={who==='PARTNER'?'PARTNER: the app proposes tickets; nothing is sent without your click.':'YOU: you place every trade.'} style={{display:'flex',alignItems:'center',gap:8,flexShrink:0,marginBottom:14}}><VSeg options={['YOU','PARTNER']} value={who} onChange={setWho||(()=>{})} size={11}/><span style={{...v2.k,fontSize:10.5,lineHeight:1.2}}>{who==='PARTNER'?'tickets need your click':'you place trades'}</span></div>
    <div style={v2.k}>Cushion to floor</div>
    <div style={{...v2.mono,fontSize:32,fontWeight:600,lineHeight:1.1,marginTop:2,color:breached?'var(--red)':cushion<500?'var(--amber)':'var(--text)'}}>{state==='loading'?'—':fmt(Math.max(0,cushion))}</div>
    <div style={{height:4,background:'var(--surface3)',borderRadius:4,marginTop:10,overflow:'hidden',flexShrink:0}}><div style={{width:Math.max(0,Math.min(100,cushion/20))+'%',height:'100%',background:breached?'var(--red)':cushion<500?'var(--amber)':'var(--green)'}}></div></div>
    <div style={{...v2.k,marginTop:5}}>{breached?'Breached · read-only':cushion<500?'Close to floor · smallest size':'of $2,000 EOD drawdown'}</div>
    {state==='corrected'&&<div style={{...v2.k,marginTop:8,color:'var(--text-mid)'}}>✎ Balance corrected from the ledger ($50,460 → $50,420).</div>}

    <div data-tour="last-exit" style={{marginTop:16,padding:'12px 0 12px 12px',borderLeft:'2px solid var(--accent)',flexShrink:0}}>
      <div style={{fontSize:10.5,fontWeight:700,letterSpacing:'.08em',textTransform:'uppercase',color:'var(--text-dim)'}}>Since your last exit</div>
      {empty?<div style={{fontSize:12.5,color:'var(--text-dim)',marginTop:4}}>No reading yet — nothing has closed.</div>:<>
      <div style={{fontSize:13.5,fontWeight:700,lineHeight:1.35,marginTop:4}}>{X.verdict} <span style={{fontWeight:400,color:'var(--text-mid)'}}>{X.score}</span></div>
      <div style={{fontSize:12,color:'var(--text-mid)',marginTop:3,...v2.mono}}>{X.detail}</div>
      <div style={{fontSize:12,fontWeight:600,marginTop:3,...v2.mono}}>{X.money}</div>
      <div style={{fontSize:11.5,color:'var(--text-dim)',marginTop:3}}>{X.bias}</div>
      <button onClick={onMarkExit} style={{...v2.link,marginTop:6,fontSize:12}}>📍 Mark exit on chart</button></>}
    </div>

    <div style={{display:'flex',alignItems:'center',gap:12,padding:'12px 0',borderTop:v2.line,flexShrink:0}}>
      <span className={empty?'':'maru-live'} style={{display:'inline-block'}}><Maru pnl={empty?0:today.pnl} peak={empty?0:today.peak} trough={empty?0:today.trough} height={58} elder={empty} live={!empty}/></span>
      <div><div style={v2.k}>Today</div><div style={{...v2.mono,fontSize:19,fontWeight:600,color:empty?'var(--text-dim)':pc(today.pnl)}}>{empty?'$0':fmtS(today.pnl)}</div><div style={v2.k}>{empty?'No trades yet':today.n+' of '+P.maxTrades+' trades'}</div></div></div>

    <VRow label={<>Day plan <span style={{fontSize:9.5,fontWeight:800,letterSpacing:'.06em',padding:'1px 6px',borderRadius:5,border:'1px solid '+(go?'var(--green)':breached?'var(--red)':'var(--amber)'),color:go?'var(--green)':breached?'var(--red)':'var(--amber)'}}>{go?'GO':breached?'NO-GO':'PENDING'}</span></>} value={'cap '+cap} sub={'Done at '+fmt(done)+' · '+P.stopsLeft+' stops left'} open={open==='plan'} onToggle={()=>tg('plan')}>
      <div style={{display:'flex',gap:3,margin:'2px 0 8px'}}>{Array.from({length:P.maxTrades}).map((_,i)=><span key={i} style={{flex:1,height:5,borderRadius:3,background:i<today.n?'var(--text)':'var(--surface3)'}}></span>)}</div>
      <VKV k="Size cap" ctl={<VStep v={cap} label="size cap" dec={()=>setCap(Math.max(2,cap-1))} inc={()=>setCap(Math.min(6,cap+1))}/>}/>
      <div style={{...v2.k,fontSize:10.5,marginTop:-2,marginBottom:4}}>2–6 per entry · 6 is the hard ceiling</div>
      <VKV k="Day done at" ctl={<VStep v={'$'+done} label="satisfaction" dec={()=>setDone(Math.max(50,done-50))} inc={()=>setDone(done+50)}/>}/>
      <VKV k="Satisfaction" v={P.satisfaction}/>
      <VKV k="Eval chunk" ctl={<VStep v={days+'d'} label="plan days" dec={()=>setDays(Math.max(1,days-1))} inc={()=>setDays(days+1)}/>}/>
      <VKV k="Stops left" v={P.stopsLeft}/>
      <VKV k="Streak gate" ctl={<VStep v={streak} label="streak gate" dec={()=>setStreak(Math.max(1,streak-1))} inc={()=>setStreak(streak+1)}/>}/>
      <VKV k="Payout watch" v={P.payoutWatch}/><VKV k="Size" v={P.size+' micros'}/><VKV k="Break" v={P.brk}/>
      <div style={{...v2.k,fontSize:10.5,marginTop:6}}>Buttons only ask — the server clamps every number.</div>
    </VRow>
    <VRow label="Account" value={fmt(bal)} sub={'Floor '+fmt(floor)+' · target '+fmt(terms.target)} open={open==='acct'} onToggle={()=>tg('acct')}>
      <VKV k="Balance" v={fmt(bal)}/><VKV k={stage==='FUNDED'?'Hard floor':'DD floor'} v={fmt(floor)}/><VKV k="Target" v={fmt(terms.target)} c="var(--green)"/><VKV k="Day cap" v={fmt(terms.dayCap)}/><VKV k="Day stop" v="−$300" c="var(--red)"/>
      {stage==='FUNDED'&&<><VKV k="Buffer" v={fmt(Math.max(0,bal-terms.start))}/><VKV k="Next payout" v={fmt(terms.start+2000)}/></>}
      <div style={{...v2.k,margin:'10px 0 6px'}}>Acts on {acct.name} (slot {acct.slot})</div>
      <div style={{display:'flex',gap:6,flexWrap:'wrap'}}>{(stage==='FUNDED'?[['First payout','ok'],['Funded breached','bad']]:[['Cleared → Funded','ok'],['Eval breached','bad']]).map(([l,t])=><button key={l} onClick={()=>onAccountAction(l)} style={{...v2.chip,height:28,fontSize:11.5,color:t==='bad'?'var(--red)':'var(--text)',borderColor:t==='bad'?'color-mix(in srgb,var(--red) 50%,transparent)':'var(--border)'}}>{l}</button>)}</div>
    </VRow>
    <VRow label="No-trade windows" value="19:30" valueColor="var(--red)" sub="CB Consumer Confidence today · 6 more this week" open={open==='news'} onToggle={()=>tg('news')}>
      <div style={{display:'flex',gap:12,marginBottom:8}}><button style={{...v2.link,fontSize:12}}>↻ Refresh</button><button onClick={onNewsChart} style={{...v2.link,fontSize:12}}>📍 Mark on chart</button></div>
      {PP.news.map(d=><div key={d.day} style={{marginBottom:8,opacity:d.past?.45:1}}><div style={{fontSize:10.5,fontWeight:700,letterSpacing:'.08em',textTransform:'uppercase',color:d.today?'var(--text)':'var(--text-dim)'}}>{d.day}{d.today?' · today':''}</div>
        {d.items.length?d.items.map(([n,t])=><div key={n} style={{display:'flex',justifyContent:'space-between',fontSize:12,padding:'3px 0',color:d.today?'var(--red)':'var(--text-mid)'}}><span>{n}</span><span style={v2.mono}>{t}</span></div>):<div style={{fontSize:12,color:'var(--text-dim)',padding:'3px 0'}}>Clear — not permission to trade</div>}</div>)}
    </VRow>
    <span style={{flex:1,minHeight:12}}></span>
    <button data-tour="end" disabled={breached} onClick={onEndSession} style={{height:40,flexShrink:0,borderRadius:'var(--radius-btn)',border:'none',background:'var(--accent)',color:'var(--accent-active-text)',fontFamily:'inherit',fontWeight:600,fontSize:13,cursor:'pointer',opacity:breached?.4:1}}>■ End session</button>
    <button disabled={breached} onClick={onEndDay} style={{...v2.link,flexShrink:0,marginTop:10,alignSelf:'center',opacity:breached?.4:1}}>📁 End day &amp; save snapshot</button>
  </aside>;}
Object.assign(window,{V2Left,VRow,VKV,VStep});