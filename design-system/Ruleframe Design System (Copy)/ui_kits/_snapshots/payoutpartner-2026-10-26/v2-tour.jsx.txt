// Guided tour: spotlight + Next. Each step names where a function lives so nothing is hidden.
const TOUR=[
  {sel:'tabs',tab:'overview',t:'Six places, one job each',b:'Overview shows every tab’s summary — click any card. Today = trade the session. Checklist = pre-trade gate. Review = journal, week, forensics. Rules = limits, lessons, ladder, roadmap. Accounts = recovery, family, costs.'},
  {sel:'ov-today',tab:'overview',t:'Overview',b:'One screen, no scrolling. Each card is a live summary of its tab; the arrow opens the detail.'},
  {sel:'left',tab:'overview',t:'Left panel — account health',b:'Cushion to floor is the one big number. Below: Since your last exit (always open), today’s Maru, then three rows that unfold in place — Day plan (size cap 2–6, day done at, stops left, streak gate), Account (balances + breached / cleared / payout actions), No-trade windows (whole week + mark on chart).'},
  {sel:'last-exit',tab:'overview',t:'Since your last exit',b:'Verdict, points and dollars at 2 and 4 contracts, bias match — and 📍 Mark exit on chart.'},
  {sel:'end',tab:'overview',t:'End session vs End day',b:'End session runs Jessi’s coaching review and opens the Day recap. End day & save writes the snapshot. Different weight on purpose.'},
  {sel:'guards',tab:'overview',t:'Guards',b:'Size guard, per-trade stop and protection — three dots, always named in the menu. Red pulsing = blind. Click a guard to arm / disarm; Repair re-reads the broker panel.'},
  {sel:'feed',tab:'overview',t:'Feed + Kill TradingView',b:'The live-feed self-test (chart bridge, broker panel, bar archive), Re-run, and Kill / Reconnect TradingView. A dead feed puts a red bar across the whole app.'},
  {sel:'chart-tools-bar',tab:'overview',t:'Chart tools — from anywhere',b:'Mark London / NY levels, news, last exit; alerts on levels; Power of 3; scan watchlist. Also in the Today tab.'},
  {sel:'who',tab:'overview',t:'YOU / ASSIST',b:'Who places trades. In ASSIST the app proposes a ticket and you confirm each one — nothing is sent without your click.'},
  {sel:'account',tab:'overview',t:'Account switch',b:'Opens the account picker (also shown on launch). Stage and size live here.'},
  {sel:'today',tab:'today',t:'Today',b:'Brief · Setup (bias, key level, framework, last signal) · Trade ticket (Confirm / Dismiss) · Playbooks (live + shadow switches) · Monitors (engulf 1H/30M/15M/5M, FVG, SFP, P3 — Check now) · Trades with “if held”, Reconcile export. Full analysis + Chart tools in the header. All folded until you open them.'},
  {sel:'checklist',tab:'checklist',t:'Checklist — 12 sections',b:'Loop focus, screen time, body check, session, today’s plan, playbook, 5-step framework, HTF alignment, liquidity & structure, 5M entry, risk gate, weekly trend. Pre-trade done / Skip today at the top.'},
  {sel:'journal',tab:'journal',t:'Journal — every trade',b:'Stats for the account you are trading (Day / Week / Month / All), five chart views, the full trade table with filters and search. Click a trade for its detail: entry, exit, hold, MAE/MFE, if-held, mood, mistake, note, screenshots. The Lifetime switch shows every account together, read-only.'},
  {sel:'review',tab:'review',t:'Review',b:'Month: stats, calendar / Marus / equity, discipline radar, patterns. Week: verdict, KPIs, day by day, money × process, commitment. Always: Forensics (MAE/MFE with coverage) and the Journal with save + analyze good trade.'},
  {sel:'rules',tab:'rules',t:'Rules',b:'Rules as enforced (with the day each changed), Alignment notes & armed lessons, size ladder (reset actuals), 90-day roadmap.'},
  {sel:'accounts',tab:'accounts',t:'Accounts',b:'Recovery %, the family tree, next-account gate, costs + ledger, lifetime record, all-accounts report, partner shelf.'},
  {sel:'jessi',tab:'accounts',t:'Jessi',b:'Last three messages show; ▸ collapses. Debate / Scalper modes, ↻ refresh, 🎙 voice. Hint chips appear when you type.'},
  {sel:'hud',tab:'accounts',t:'Guardrail HUD + Log trade',b:'The live guardrail line from the original bottom bar. Click it to open the quick Log trade inputs.'},
  {sel:'tour-btn',tab:'overview',t:'That’s everything',b:'Reopen this tour any time. ⛶ hides everything except the tab content for reading.'}
];
function Tour({step,setStep,setTab,onClose}){
  const s=TOUR[step];const [r,setR]=React.useState(null);
  React.useEffect(()=>{setTab(s.tab);const f=()=>{const el=document.querySelector('[data-tour="'+s.sel+'"]');setR(el?el.getBoundingClientRect():null);};const t=setTimeout(f,60);addEventListener('resize',f);return()=>{clearTimeout(t);removeEventListener('resize',f);};},[step]);
  const pad=6,W=innerWidth,H=innerHeight;
  const box=r?{x:r.left-pad,y:r.top-pad,w:r.width+pad*2,h:Math.min(r.height+pad*2,H-r.top+pad-8)}:null;
  const cardW=340;let cx=box?Math.min(Math.max(12,box.x),W-cardW-12):W/2-cardW/2,cy=box?(box.y+box.h+12+190<H?box.y+box.h+12:Math.max(12,box.y-200)):H/2-90;
  if(box&&box.h>H*0.6){cx=Math.min(box.x+box.w+12,W-cardW-12);cy=Math.max(12,Math.min(box.y+20,H-220));if(box.x+box.w+cardW+24>W)cx=Math.max(12,box.x+box.w-cardW-16);}
  return <div style={{position:'absolute',inset:0,zIndex:90}}>
    <svg width={W} height={H} style={{position:'absolute',inset:0}}><defs><mask id="tm"><rect width={W} height={H} fill="#fff"/>{box&&<rect x={box.x} y={box.y} width={box.w} height={box.h} rx="8" fill="#000"/>}</mask></defs><rect width={W} height={H} fill="rgba(0,0,0,.55)" mask="url(#tm)"/>{box&&<rect x={box.x} y={box.y} width={box.w} height={box.h} rx="8" fill="none" stroke="var(--accent)" strokeWidth="2"/>}</svg>
    <div role="dialog" aria-label="Tour" style={{position:'absolute',left:cx,top:cy,width:cardW,background:'var(--surface)',border:'1px solid var(--border2)',borderRadius:'var(--radius-card)',boxShadow:'var(--shadow-3)',padding:'16px 18px'}}>
      <div style={{...v2.k,fontSize:10.5,letterSpacing:'.08em',textTransform:'uppercase'}}>Step {step+1} of {TOUR.length}</div>
      <div style={{fontFamily:'var(--font-display)',fontWeight:'var(--display-weight)',letterSpacing:'var(--display-tracking)',fontSize:16,margin:'4px 0 6px'}}>{s.t}</div>
      <div style={{fontSize:12.5,lineHeight:1.55,color:'var(--text-mid)'}}>{s.b}</div>
      <div style={{display:'flex',gap:8,marginTop:14,alignItems:'center'}}><button onClick={onClose} style={v2.link}>Skip</button><span style={{flex:1}}></span>{step>0&&<button onClick={()=>setStep(step-1)} style={v2.chip}>Back</button>}<button onClick={()=>step<TOUR.length-1?setStep(step+1):onClose()} style={{...v2.chip,background:'var(--accent)',color:'var(--accent-active-text)',border:'none',fontWeight:600}}>{step<TOUR.length-1?'Next →':'Done'}</button></div>
    </div></div>;}
Object.assign(window,{Tour,TOUR});