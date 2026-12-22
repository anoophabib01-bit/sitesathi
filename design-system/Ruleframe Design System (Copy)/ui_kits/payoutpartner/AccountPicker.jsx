function AccountPicker({onPick,onClose}){
  const {Pill}=window.RuleframeDesignSystem_c98a07;
  const [rows,setRows]=React.useState(PP.accounts);
  const vis=rows.filter(r=>r.stage!=='BREACHED'||r.idle);
  const th={textAlign:'left',fontSize:10,fontWeight:700,letterSpacing:'.08em',textTransform:'uppercase',color:'var(--text-dim)',padding:'8px 10px',borderBottom:'1px solid var(--border)'};
  const td={padding:'10px',borderBottom:'1px solid var(--border)',fontSize:13,verticalAlign:'middle'};
  const sel={background:'var(--surface2)',border:'1px solid var(--border)',borderRadius:'var(--radius-tile)',color:'var(--text)',fontFamily:'inherit',fontSize:12,padding:'4px 6px'};
  return <div style={{position:'absolute',inset:0,zIndex:50,background:'color-mix(in srgb,var(--bg) 80%,transparent)',display:'grid',placeItems:'center'}}>
    <div style={{width:820,maxWidth:'94%',background:'var(--surface)',border:'1px solid var(--border2)',borderRadius:'var(--radius-card)',boxShadow:'var(--shadow-3)',padding:'20px 22px'}}>
      <div style={{display:'flex',alignItems:'baseline',justifyContent:'space-between',marginBottom:14}}><H size={22}>Choose your account</H>{onClose&&<button onClick={onClose} aria-label="Close" style={{background:'none',border:'none',color:'var(--text-dim)',fontSize:18,cursor:'pointer'}}>×</button>}</div>
      <table style={{width:'100%',borderCollapse:'collapse',fontVariantNumeric:'tabular-nums'}}><thead><tr>{['Slot','Name','Size','Stage','Balance','Last traded',''].map(h=><th key={h} style={th}>{h}</th>)}</tr></thead>
      <tbody>{vis.map(r=>{const br=r.stage==='BREACHED';return <tr key={r.slot} style={{opacity:br?.75:1}}>
        <td style={{...td,fontFamily:'var(--font-mono)',color:'var(--text-dim)'}}>{r.slot}</td>
        <td style={td}>{r.name?<b style={{fontWeight:600}}>{r.name}</b>:<span style={{color:'var(--text-dim)',fontStyle:'italic'}}>empty</span>}</td>
        <td style={td}><select style={sel} defaultValue={r.size} disabled={br}><option>50K</option><option>100K</option><option>150K</option></select></td>
        <td style={td}>{br?<Pill tone="nogo" size="md">BREACHED</Pill>:<select style={sel} defaultValue={r.stage}><option>EVAL</option><option>FUNDED</option></select>}</td>
        <td style={{...td,fontFamily:'var(--font-mono)'}}>{r.balance?fmt(r.balance):'—'}</td>
        <td style={{...td,fontSize:12,color:'var(--text-mid)'}}>{r.last||'—'}{r.idle&&<div style={{fontSize:11,color:'var(--text-dim)'}}>· {r.idle}</div>}</td>
        <td style={{...td,textAlign:'right'}}><button onClick={()=>!br&&onPick(r)} style={{fontFamily:'inherit',fontSize:12,fontWeight:700,padding:'6px 12px',borderRadius:'var(--radius-btn)',border:'1px solid '+(r.cta==='Continue'?'var(--accent)':'var(--border)'),background:r.cta==='Continue'?'var(--accent)':'var(--surface2)',color:r.cta==='Continue'?'var(--accent-active-text)':'var(--text)',cursor:'pointer',whiteSpace:'nowrap'}} onDoubleClick={()=>br&&setRows(rows.map(x=>x.slot===r.slot?{...x,idle:null}:x))}>{r.cta}</button></td></tr>;})}</tbody></table>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:12,fontSize:12,color:'var(--text-dim)'}}><span>2 breached accounts hidden (moved to Cost)</span><button onClick={()=>setRows(PP.accounts)} style={{fontFamily:'inherit',fontSize:12,background:'none',border:'1px solid var(--border)',borderRadius:'var(--radius-btn)',color:'var(--text-mid)',padding:'5px 11px',cursor:'pointer'}}>Rebuild list</button></div>
    </div></div>;
}
window.AccountPicker=AccountPicker;