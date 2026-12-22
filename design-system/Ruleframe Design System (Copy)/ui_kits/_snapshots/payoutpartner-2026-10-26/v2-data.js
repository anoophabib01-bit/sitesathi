// Extra sample data for v2 — mirrors sections of the original app (app/renderer/index.html).
Object.assign(window.PP,{
  instrument:{sym:'MNQ',price:20423.5,tf:'15M'},
  guards:[{id:'size',name:'Size guard',state:'armed',detail:'ARMED · cap 4 · flat'},{id:'stop',name:'Per-trade stop',state:'armed',detail:'ARMED · $300'},{id:'prot',name:'Protection',state:'armed',detail:'ARMED · G32'}],
  feedChecks:[['Chart bridge','ok','CDP 9222 attached'],['Broker panel','ok','positions table read 3s ago'],['Bar archive','ok','15M bars current']],
  lastExit:{verdict:'HIGHER than your last exit (20419.00)',score:'7/10 Strong · 5m',detail:'Now 20423.00 vs exit 20419.00 = +4.00 pts',money:'2c +$16 · 4c +$32 (MNQ $2/pt)',bias:'Matches your declared bias (long).'},
  dayPlan:{doneAt:300,satisfaction:'$180 of $300',evalChunk:'$368 / day · 7 days',stopsLeft:2,streakGate:2,payoutWatch:'—',size:2,brk:'—',sizeCap:4,trades:2,maxTrades:3},
  news:[
    {day:'Mon 26/10',items:[],past:true},
    {day:'Tue 27/10',items:[['CB Consumer Confidence','19:30','high']],today:true},
    {day:'Wed 28/10',items:[['ADP Employment','17:45','high'],['FOMC Statement','23:30','high']]},
    {day:'Thu 29/10',items:[['Advance GDP q/q','18:00','high'],['Unemployment Claims','18:00','high']]},
    {day:'Fri 30/10',items:[['Core PCE m/m','18:00','high']]}],
  ticket:{side:'Long',qty:2,entry:20418.25,stop:20402.25,target:20450.25,risk:64,reward:128,playbook:'A · 15M engulf at pre-marked zone'},
  playbooks:[['A','15M engulf at pre-marked zone',true,false],['B','London sweep + reclaim',true,true],['C','ADX long-only breakout',false,true],['D','NY open drive',false,true]],
  framework:[['HTF bias set (4H / 1H)',true],['Zone pre-marked',true],['Liquidity taken',false],['5M confirmation',false],['Risk inside cap',true]],
  monitors:[['Engulf 1H','on','14:00 bullish'],['Engulf 30M','on','—'],['Engulf 15M','on','19:15 bearish'],['Engulf 5M','off','—'],['FVG 30M','on','30124–30126 (2.0 pt)'],['SFP 30M','on','none since 13:30'],['Power of 3 monitor','off','Accumulation']],
  brief:{range:'Overnight range 20,371–20,448 (77 pt)',gap:'No gap vs prior close',moves:'MGC +0.6% at 06:10 IST, no follow-through',cross:'ES and NQ aligned; DXY flat',events:'CB Consumer Confidence 19:30 IST'},
  inTrade:{side:'Long',qty:2,entry:20418.25,peakR:1.4,givebackR:0.6,thesis:'Thesis intact: holding above the 15M zone',since:'19:26'},
  rules:[['Size cap','4 per entry','2/9/2026','After an 8-lot day: −$310'],['Trades per day','3','31/8/2026','Scalper rulebook pinned'],['Daily loss tiers','−$200 / −$300 / −$400','31/8/2026','Tighter scalper tiers'],['Max hold','900 s','31/8/2026',''],['Session windows','London 13:30–15:00 · NY 19:00–21:00 IST','22/9/2026','DST shift'],['Cooldown after loss','10 min','14/9/2026','Revenge re-entry ×4']],
  mind:[['Armed','Second loss → stop for the day. Every Wick day this month came after loss #2.'],['Note','I trade better with a 2-trade max.'],['Armed','No trade in the first 5 min of NY.']],
  ladder:[['Rung 1','2 MNQ','until +$500 cushion','2'],['Rung 2','3 MNQ','after +$500','—'],['Rung 3','4 MNQ','after payout #1','—']],
  roadmap:[['Stage 1 — One Clean Rep','Day 23 of 30','Process score ≥ 70 for 10 sessions','current'],['Stage 2 — Size the Winner, Not the Ego','locked','3 weeks with 0 size breaches','locked'],['Stage 3 — Funded Is a Different Sport','locked','Body or better 15 of 20 sessions','locked']],
  week:{key:'2026-W43',range:'19/10 — 25/10',verdict:'3 of 5 days broke a rule. The P&L is not the story; the process is.',kpis:[['Net','$370','green'],['Days','5',''],['Trades','12',''],['Biggest size','4',''],['Clean days','2/5','red'],['Held fire','0','']],commit:'Next week: stop after the second loss, every day.'},
  forensics:{coverage:'7 of 93 trades have MAE/MFE · 93 have entry + side · 7 have post-exit data',rows:[['24/10','10:42','LONG',2,60,'4m 10s',12,38],['24/10','11:15','LONG',2,120,'9m 02s',8,61],['23/10','19:08','SHORT',2,-40,'3m 33s',24,6],['23/10','19:31','LONG',1,40,'12m 40s',5,22]]},
  lifetime:{accounts:9,days:61,net:-340,best:'+$735 (Apex 1, 9/7/2026)'},
  hud:'LIVE · ✓ CLEAR — 2/3 trades · stop −$300 · ratchet −$300 · size 2/4 · vol 0/36 · score 88 · broker 2 = tracked 2'
});

Object.assign(window.PP,{
  // instruments the user watches/trades (futures for beta; forex coming soon)
  instruments:[
    {sym:'MNQ',name:'Micro Nasdaq-100',group:'futures',tick:0.25,pv:2,watch:true},
    {sym:'MES',name:'Micro S&P 500',group:'futures',tick:0.25,pv:1.25,watch:true},
    {sym:'MGC',name:'Micro Gold',group:'futures',tick:0.1,pv:10,watch:true},
    {sym:'NQ',name:'E-mini Nasdaq-100',group:'futures',tick:0.25,pv:20,watch:false},
    {sym:'ES',name:'E-mini S&P 500',group:'futures',tick:0.25,pv:50,watch:false},
    {sym:'GC',name:'Gold',group:'futures',tick:0.1,pv:100,watch:false}
  ],
  activeInstrument:'MNQ',
  assetClass:'futures', // 'forex' is coming soon
  // prop-firm directory — handy reference inside Rules
  firms:[
    {name:'Apex',type:'futures',model:'1-step · EOD trailing DD',sizes:'25K–300K',payout:'90% first $25k',note:'Trailing threshold freezes once you reach starting balance + drawdown.'},
    {name:'Topstep',type:'futures',model:'1-step Combine · EOD trailing',sizes:'50K–150K',payout:'100% first $10k',note:'Consistency rule: no single day > 50% of total profit.'},
    {name:'Tradeify',type:'futures',model:'Instant / 1-step · EOD',sizes:'25K–100K',payout:'90%',note:'Static and trailing versions.'},
    {name:'Breakout',type:'futures',model:'1-step · intraday DD',sizes:'25K–100K',payout:'90%',note:'No daily loss limit on some plans.'},
    {name:'FTMO',type:'forex',model:'2-step Challenge+Verification',sizes:'$10K–$200K',payout:'80–90%',note:'Forex/CFD. Max daily loss 5%, max loss 10%.'},
    {name:'The Funded Trader',type:'forex',model:'1 / 2-step · scaling',sizes:'$25K–$400K',payout:'80–90%',note:'Forex/CFD. Weekend holding varies by plan.'},
    {name:'MyForexFunds-style',type:'forex',model:'Rapid / Evaluation',sizes:'$10K–$300K',payout:'up to 90%',note:'Forex/CFD. Coming to the app later.'}
  ],
  // prop-firm basics every new trader should know
  basics:[
    ['Evaluation','A paid test. Hit a profit target without breaching the drawdown or daily-loss limits, and you get a funded account.'],
    ['Drawdown','The floor your balance may never touch. EOD trailing drawdown moves up with your end-of-day balance until it locks at start+buffer; intraday trails live.'],
    ['Daily loss limit','A separate wall that ends your day (not the account) if you lose too much in one session.'],
    ['Profit target','The number that clears the eval, fixed by firm and account size.'],
    ['Payout','Your share of profit on a funded account. Often 80–90%, with a first-withdrawal minimum and a consistency rule.'],
    ['Consistency rule','Many firms void a payout if one day is too large a share of total profit. Steady beats spiky.'],
    ['Reset','Paying to restart a failed eval instead of buying a new one.']
  ],
  // what Jessi can answer about the industry (beyond the running account)
  faq:[
    ['what is an evaluation','An evaluation is a paid test from a prop firm. You trade their rules to a profit target without breaching drawdown; pass and you get a funded account. It is the first box in your loop — spend less time here and recover its cost.'],
    ['what is trailing drawdown','End-of-day trailing drawdown moves your floor up with each day\'s closing balance until it locks at your starting balance plus the buffer. Intraday trailing moves live with your peak. It is the wall that kills the account — I keep the cushion to it in front of you all day.'],
    ['daily loss limit','A separate wall from the drawdown. It pauses your day when you lose too much in one session but does not fail the account. On this app it is the day stop in your left panel.'],
    ['consistency rule','Many firms void a payout if a single day is more than ~30–50% of your total profit. It rewards steady days — which is also what Maru rewards.'],
    ['which firm','I stay neutral on firms and never pick one for a commission. The Rules tab lists the common futures and forex firms with their models; partner offers, if any, live only on the labelled Partners shelf.'],
    ['forex','Forex/CFD prop firms (FTMO, The Funded Trader and similar) work on percentage drawdown instead of a dollar trailing threshold. Support is coming to the app — the Accounts tab already lets you see where it will live.'],
    ['payout','A payout is your share of funded profit, usually 80–90%, with a first-withdrawal minimum. Recovery % up top is payouts received against fees spent; at 100% the next account is free.']
  ]
});
