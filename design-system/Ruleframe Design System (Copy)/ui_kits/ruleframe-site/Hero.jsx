const FEED=[['19:04','ok',<>Kill zone <em>OPEN</em> — NY 09:30 ET → 19:00 IST</>,'session-windows'],['19:11','half',<>Playbook A engulf 15M — <em>rejected</em>, LL-LH structure</>,'signal-ledger'],['19:26','full',<>Filled 2 MNQ long @ 20418.25 — stop $300 / target $600</>,'position-events'],['19:31','warn',<>IN TRADE — peak <em>+1.4R</em>, given back 0.6R, thesis intact</>,'in-trade'],['19:38','stop',<>SIZE GUARD — read <em>5 lots</em> twice. Reducing 3.</>,'oversize-guard'],['19:39','ok',<>Broker accepted. Position <em>2</em>. Logged to ledger.</>,'order-gateway'],['19:52','half',<>THE LOOP — 4th oversize in 19 days, <em>$5,516</em> cumulative</>,'pattern-memory']];
function Hero(){const {RfButton,RfLabel}=window.RuleframeDesignSystem_c98a07;
const [n,setN]=React.useState(3);
React.useEffect(()=>{if(n>=FEED.length)return;const t=setTimeout(()=>setN(n+1),1400);return()=>clearTimeout(t);},[n]);
const over=n>=5&&n<6;
return <div className="hero" id="top"><div className="wrap"><div className="hero-grid">
<div><RfLabel boxed dot style={{marginBottom:26}}>CRISP · MNQ &amp; MGC · one trader</RfLabel>
<h1>A trading desk that <span className="quiet">argues back.</span></h1>
<p className="standfirst">It reads your live TradingView chart and your broker panel every few seconds, holds you to a rulebook where <b>no number exists without the day it changed and what that day cost</b>, and reduces the position when you go over your own cap.</p>
<ul className="checks">
<li><span className="tick"></span><span><b>Kill Zone</b> — trading is only in session, and the windows track the real London and New York opens through both DST shifts.</span></li>
<li><span className="tick"></span><span><b>Size Guard</b> — two confirming reads above your cap and it sends a reducing order. Never a flip, never a flatten.</span></li>
<li><span className="tick"></span><span><b>Forensics</b> — MAE/MFE per trade against archived bars, with coverage reported before any figure.</span></li></ul>
<div className="hero-actions"><RfButton href="#run">Set up your playbook</RfButton><RfButton variant="ghost" href="#spine">See how it works</RfButton></div>
<p className="hero-foot">Local only · one machine · no account, no signup, no cloud</p></div>
<div className="panel"><div className="panel-bar"><span className="dots"><i></i><i></i><i></i></span>Session · NY · CME_MINI:MNQ1!<span className="live"><b></b>Live</span></div>
<dl className="hud"><div><dt>Buffer</dt><dd className="num">$1,875</dd><span className="sub">to the floor</span></div><div><dt>Day</dt><dd className="num neg">−$84.20</dd><span className="sub">2 of 12 trades</span></div><div><dt>Size</dt><dd className={'num'+(over?' neg':'')}>{over?5:2}<span style={{color:'var(--rf-ink-3)'}}>/4</span></dd><span className="sub">{over?'over cap':'within cap'}</span></div><div><dt>Kill zone</dt><dd className="num pos">OPEN</dd><span className="sub">closes 21:00 IST</span></div></dl>
<div className="feed">{FEED.slice(0,n).map(([t,g,txt,m],i)=><div className="feed-row" key={i}><span className="t">{t}</span><span className={'g '+g}></span><span>{txt}</span><span className="m">{m}</span></div>)}</div>
{n>=FEED.length&&<div style={{padding:'10px 16px',borderTop:'1px solid var(--rf-rule-soft)'}}><a onClick={()=>setN(3)} style={{cursor:'pointer',fontFamily:'var(--font-rf-mono)',fontSize:'.6875rem',color:'var(--rf-ink-3)',letterSpacing:'.1em',textTransform:'uppercase'}}>↻ Replay session</a></div>}
</div></div></div></div>;}
window.Hero=Hero;