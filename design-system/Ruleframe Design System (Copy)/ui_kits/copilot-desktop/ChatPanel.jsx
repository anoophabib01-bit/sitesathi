function ChatPanel({messages,onSend,price}){
  const {Bubble,ChatInput,Pill,Button}=window.RuleframeDesignSystem_c98a07;
  const [v,setV]=React.useState('');const [debate,setDebate]=React.useState(true);
  const ref=React.useRef(null);
  React.useEffect(()=>{if(ref.current)ref.current.scrollTop=ref.current.scrollHeight;},[messages]);
  const send=t=>{const x=(t??v).trim();if(!x)return;onSend(x);setV('');};
  return <div style={{flex:1,minWidth:0,display:'flex',flexDirection:'column',background:'var(--bg)'}}>
    <div style={{display:'flex',alignItems:'center',gap:10,padding:'10px 16px',background:'var(--surface)',borderBottom:'1px solid var(--border)'}}>
      <span style={{fontSize:17,fontWeight:800}}>CME</span><span style={{color:'var(--border2)'}}>|</span>
      <span style={{fontFamily:'var(--font-mono)',fontSize:17,fontWeight:800}}>{price}</span><span style={{color:'var(--border2)'}}>|</span>
      <span style={{fontSize:11,color:'var(--text-dim)',border:'1px solid var(--border)',padding:'3px 8px',borderRadius:6}}>15M</span>
      <Pill tone="pending" size="lg">EVAL</Pill>
      <span style={{flex:1}}></span>
      <Button icon="↻">Refresh</Button><Button active={debate} icon="⚖" onClick={()=>setDebate(!debate)}>Debate</Button><Button variant="cyan" icon="⚡">Scalper</Button><Button variant="accent" icon="🎙">Voice</Button>
    </div>
    <div ref={ref} style={{flex:1,overflow:'auto',padding:'20px 24px',display:'flex',flexDirection:'column',gap:10}}>
      {messages.map((m,i)=><Bubble key={i} role={m.role} style={m.role==='system'?{maxWidth:600}:null}>{m.text}</Bubble>)}
    </div>
    <ChatInput value={v} onChange={setV} onSend={()=>send()} hints={['pre-session','analyze','4H bias','1H engulf','set alert','log trade']} onHint={h=>send(h)}/>
  </div>;
}
window.ChatPanel=ChatPanel;