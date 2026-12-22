function Nav(){const {RfButton}=window.RuleframeDesignSystem_c98a07;
return <nav className="nav"><div className="wrap nav-in"><a className="logo" href="#top"><span className="logo-mark" aria-hidden="true"></span>Ruleframe</a>
<div className="nav-links">{['How it works','CRISP','Panels','The Loop','Playbooks','Autonomy','FAQ'].map(l=><a key={l} href="#spine">{l}</a>)}</div>
<div className="nav-cta"><RfButton variant="ghost" size="sm" href="#standing">What is not verified</RfButton><RfButton size="sm" href="#run">Run it</RfButton></div></div></nav>;}
window.Nav=Nav;