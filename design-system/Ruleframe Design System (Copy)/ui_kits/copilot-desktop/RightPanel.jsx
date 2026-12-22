function Eyebrow({children}){return <div style={{fontSize:11,fontWeight:700,letterSpacing:1.1,textTransform:'uppercase',color:'var(--text-dim)',marginBottom:10}}>{children}</div>;}
function ChecklistTab(){
  const {Card,ChoiceChip,Pill,Button,Verdict}=window.RuleframeDesignSystem_c98a07;
  const [b,setB]=React.useState({gym:'High',sleep:'OK',nap:'Yes'});const [sess,setSess]=React.useState('None');const [done,setDone]=React.useState(false);
  const grp=(k,opts)=>opts.map(([l,tone,ic])=><ChoiceChip key={l} tone={tone} icon={ic} selected={b[k]===l} onClick={()=>setB({...b,[k]:l})}>{l}</ChoiceChip>);
  const sub={fontSize:9,textTransform:'uppercase',letterSpacing:'.08em',color:'var(--text-dim)',marginBottom:4};
  return <div style={{display:'flex',flexDirection:'column',gap:12}}>
    <Verdict tone="caution" icon="🔁"><b>Loop focus (from yesterday's checker):</b> <span style={{fontWeight:400}}>ONE direction today. Pick the bias, trade it, and if you are wrong — you are done, not flipped. · streak 0/5</span></Verdict>
    <div style={{display:'flex',alignItems:'center',gap:8}}><span style={{fontSize:11,color:'var(--text-mid)'}}><b style={{color:'var(--text)'}}>{done?'5/5':'0/0'}</b> confirmed</span><Pill tone={done?'go':'nogo'} size="md">{done?'GO':'NO-GO'}</Pill><Pill tone="pending" size="md">🔥 Day 2</Pill><span style={{flex:1}}></span><Button size="sm" variant="light" onClick={()=>setDone(true)}>✓ PRE-TRADE DONE</Button><Button size="sm">Skip today</Button></div>
    <Card title="Body check" radius={12}>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:10}}>
        <div><div style={sub}>Gym today</div><div style={{display:'flex',gap:4,flexWrap:'wrap'}}>{grp('gym',[['High','go','⚡'],['Low','caution'],['Rest','neutral']])}</div></div>
        <div><div style={sub}>Sleep</div><div style={{display:'flex',gap:4,flexWrap:'wrap'}}>{grp('sleep',[['Good','go'],['OK','caution'],['Poor','stop']])}</div></div>
        <div><div style={sub}>Nap before NY</div><div style={{display:'flex',gap:4}}>{grp('nap',[['Yes','go','✓'],['No','neutral','✗']])}</div></div>
      </div></Card>
    <Card title="Trading session" radius={12}><div style={{display:'flex',gap:6,flexWrap:'wrap'}}>
      <ChoiceChip size="md" tone="london" selected={sess==='London'} onClick={()=>setSess('London')}>London 1:30–3:00 PM IST</ChoiceChip>
      <ChoiceChip size="md" tone="ny" selected={sess==='NY'} onClick={()=>setSess('NY')}>New York 7:00–9:00 PM IST</ChoiceChip>
      <ChoiceChip size="md" tone="neutral" selected={sess==='None'} onClick={()=>setSess('None')}>— None</ChoiceChip></div></Card>
    <Card title="Today's plan" radius={12}><div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
      {[['Daily bias','Conflicted — wait'],['Max trades','5'],['Key levels','e.g. PDH 21450, PDL 21210'],['First news event','e.g. CPI 8:30 AM ET']].map(([l,p])=><label key={l}><div style={sub}>{l}</div><input placeholder={p} style={{width:'100%',boxSizing:'border-box',background:'var(--surface2)',border:'1px solid var(--border)',borderRadius:6,padding:'7px 9px',color:'var(--text)',fontFamily:'inherit',fontSize:12}}/></label>)}</div></Card>
  </div>;
}
function WeekTab(){
  const {Card,KpiTile,DayTile,Verdict}=window.RuleframeDesignSystem_c98a07;
  return <div style={{display:'flex',flexDirection:'column',gap:10}}>
    <div style={{display:'flex',alignItems:'center',gap:10}}><button style={{width:26,height:26,borderRadius:6,border:'1px solid var(--border)',background:'var(--surface2)',color:'var(--text)',cursor:'pointer'}}>‹</button><div style={{flex:1,textAlign:'center'}}><div style={{fontSize:15,fontWeight:700,letterSpacing:'.04em'}}>2026-W40</div><div style={{fontSize:10,color:'var(--text-dim)'}}>28/09 — 04/10 <span style={{marginLeft:6,padding:'1px 6px',borderRadius:4,background:'var(--amber-dim)',color:'var(--amber)'}}>In progress</span></div></div><button style={{width:26,height:26,borderRadius:6,border:'1px solid var(--border)',background:'var(--surface2)',color:'var(--text-dim)',cursor:'pointer'}}>›</button></div>
    <Verdict tone="caution">2 of 2 days broke rules. The P&L is not the story; the process is.</Verdict>
    <div style={{display:'grid',gridTemplateColumns:'repeat(6,1fr)',gap:6}}><KpiTile label="Net" value="$326" tone="green"/><KpiTile label="Trading days" value="2"/><KpiTile label="Trades" value="11"/><KpiTile label="Biggest size" value="5" tone="red"/><KpiTile label="Clean days" value="0/2" tone="red"/><KpiTile label="Held fire" value="0"/></div>
    <Card title="The account — bigger picture" radius={12}><div style={{height:22,background:'var(--surface3)',borderRadius:4,marginBottom:6}}></div><div style={{fontSize:10,color:'var(--text-mid)',marginBottom:10}}>■ Week used $4 (0%) of $1,240 total allowance</div><div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:8}}><KpiTile align="left" label="Drawdown allowance" value="$1,240" sub="The entire life of this account."/><KpiTile align="left" label="Profit target" value="$1,240" sub="This week moved it 6.7%."/><KpiTile align="left" label="Min trading days" value="3" sub="Traded 2 this week."/></div></Card>
    <Card title="The week, day by day" radius={12}><div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:4}}>
      <DayTile dow="Mon" date="28/09" pnl="$84" meta="8t · max 5" breaches="7 breaches" check="GO" result="green"/>
      <DayTile dow="Tue" date="29/09" pnl="$326" meta="3t · max 2" breaches="2 breaches" check="GO" result="green"/>
      {['Wed 30/09','Thu 01/10','Fri 02/10','Sat 03/10','Sun 04/10'].map(d=>{const [a,b]=d.split(' ');return <DayTile key={a} dow={a} date={b} result="future"/>;})}</div></Card>
    <Card title="Money × process" radius={12}><div style={{fontSize:10,color:'var(--text-dim)',lineHeight:1.5,marginBottom:10}}>A day is only repeatable if it made money <i>and</i> kept the rules. Splitting them is the point.</div><div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:6}}>
      {[['Earned it','0','Green, rules intact. Copy these.','var(--green)',.45],['Got away with it','2','Green, rules broken. Luck, not edge.','var(--amber)',1],['Cost of doing business','0','Red, rules intact.','var(--text-mid)',.45],['Self-inflicted','0','Red, rules broken.','var(--red)',.45]].map(([t,n,s,c,o])=><div key={t} style={{padding:'9px 10px',borderRadius:6,border:'1px solid '+(o===1?c:'var(--border)'),background:o===1?'var(--amber-dim)':'var(--surface2)',opacity:o}}><div style={{fontSize:10,fontWeight:700,textTransform:'uppercase',letterSpacing:'.05em',color:c}}>{t}</div><div style={{fontSize:22,fontWeight:700,color:c,lineHeight:1.1}}>{n}</div><div style={{fontSize:9,color:'var(--text-dim)',marginTop:4}}>{s}</div></div>)}</div></Card>
  </div>;
}
function ForensicsTab(){
  const {Card,ProgressBar,Segmented}=window.RuleframeDesignSystem_c98a07;
  const [f,setF]=React.useState('all');
  const rows=[['2026-09-21','12:59','LONG',1,'$4','50h 16m'],['2026-09-21','13:53','LONG',4,'$4','31h 40m'],['2026-09-21','14:02','LONG',4,'$84','5h 50m'],['2026-09-21','14:52','LONG',4,'$326','107h 46m'],['2026-09-21','19:22','LONG',2,'$84','13h 20m'],['2026-09-21','19:24','LONG',2,'−$84','3h 3m'],['2026-09-22','11:43','SHORT',1,'$4','160h 33m'],['2026-09-22','12:44','SHORT',4,'−$84','161h 6m'],['2026-09-22','13:59','SHORT',2,'$84','71h 23m']];
  const th={textAlign:'left',padding:'7px 8px',fontSize:11,fontWeight:700,color:'var(--text)',borderBottom:'1px solid var(--border)'};
  return <div style={{display:'flex',flexDirection:'column',gap:12}}>
    <Card radius={12} style={{borderColor:'var(--amber)'}}><div style={{fontSize:13,fontWeight:700,marginBottom:8}}>Measurement coverage</div><ProgressBar value={8}/><div style={{fontSize:12,lineHeight:1.55,marginTop:8}}>7 of 93 trades have MAE/MFE · 93 have entry price + side · 7 have post-exit data · 2 carry a playbook</div><div style={{fontSize:12,lineHeight:1.55,color:'var(--text-mid)',marginTop:6}}>Averages below use only those rows; the rest are excluded, never counted as zero.</div></Card>
    <div style={{fontSize:13,fontWeight:700}}>Every trade</div>
    <Segmented size="sm" tone="light" options={[{value:'all',label:'All (93)'},{value:'m',label:'Measured (7)'},{value:'n',label:'Not yet measured (86)'}]} value={f} onChange={setF} style={{alignSelf:'flex-start'}}/>
    <table style={{width:'100%',borderCollapse:'collapse',fontSize:12,fontFamily:'var(--font-ui)',fontVariantNumeric:'tabular-nums'}}><thead><tr style={{background:'var(--surface)'}}>{['Day','In','Side','Size','P&L','Hold','MAE'].map(h=><th key={h} style={{...th,textAlign:['Size','P&L','Hold'].includes(h)?'right':'left'}}>{h}</th>)}</tr></thead>
    <tbody>{rows.map((r,i)=><tr key={i} style={{borderBottom:'1px solid var(--border)'}}>{r.map((c,j)=><td key={j} style={{padding:'7px 8px',textAlign:j>=3?'right':'left',color:j===4?(String(c).startsWith('−')?'var(--red)':'var(--green)'):'var(--text)'}}>{c}</td>)}<td style={{padding:'7px 8px',color:'var(--text-dim)'}}>—</td></tr>)}</tbody></table>
  </div>;
}
function RightPanel({tab,setTab}){
  const {Tabs}=window.RuleframeDesignSystem_c98a07;
  const tabs=['Analysis','Checklist','Journal','Brief','Forensics','Week','Insights','Alignment','Ladder','Rules','Roadmap','Lifetime','Cost'];
  const live={Checklist:ChecklistTab,Week:WeekTab,Forensics:ForensicsTab}[tab];
  return <div style={{width:480,flex:'none',background:'var(--panel)',borderLeft:'1px solid var(--border)',display:'flex',flexDirection:'column'}}>
    <div style={{padding:'10px 12px',borderBottom:'1px solid var(--border)'}}><Tabs tabs={tabs} value={tab} onChange={setTab}/></div>
    <div style={{flex:1,overflow:'auto',padding:14}}>{live?React.createElement(live):<div style={{fontSize:12,color:'var(--text-dim)',padding:'40px 10px',textAlign:'center',lineHeight:1.6}}>The {tab} panel is not recreated in this kit.<br/>Try Checklist, Forensics or Week.</div>}</div>
  </div>;
}
window.RightPanel=RightPanel;