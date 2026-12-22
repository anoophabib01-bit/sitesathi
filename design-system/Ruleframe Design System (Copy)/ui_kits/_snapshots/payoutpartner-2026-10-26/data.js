// Sample numbers only (brief: never real IDs or balances). Dates D/M/YYYY, times IST.
window.PP={
  accounts:[
    {slot:1,name:'Lucid A',size:'50K',stage:'EVAL',balance:50420,last:'24/10/2026',cta:'Trade this'},
    {slot:2,name:'Lucid B',size:'100K',stage:'FUNDED',balance:101180,last:'23/10/2026',cta:'Continue'},
    {slot:3,name:null,size:'50K',stage:'EVAL',balance:null,last:null,cta:'Trade this'},
    {slot:4,name:'Apex C',size:'50K',stage:'BREACHED',balance:47960,last:'14/10/2026',idle:'12 days',cta:'Start fresh'},
    {slot:5,name:null,size:'50K',stage:'EVAL',balance:null,last:null,cta:'Trade this'}
  ],
  terms:{'50K':{target:53000,dayCap:1111,start:50000},'100K':{target:106000,dayCap:2200,start:100000}},
  // one row per trading day — fields mirror gr_history.json (pnl, peak, giveback, maxSize, over, disc, revenge, n)
  days:[
    {d:'1/10/2026',dow:'Th',pnl:120,peak:150,trough:-40,giveback:30,maxSize:2,over:0,disc:88,revenge:0,n:2},
    {d:'2/10/2026',dow:'Fr',pnl:-80,peak:60,trough:-120,giveback:140,maxSize:4,over:0,disc:72,revenge:1,n:3},
    {d:'5/10/2026',dow:'Mo',pnl:240,peak:240,trough:-10,giveback:0,maxSize:2,over:0,disc:92,revenge:0,n:2},
    {d:'6/10/2026',dow:'Tu',pnl:-310,peak:420,trough:-330,giveback:730,maxSize:8,over:2,disc:31,revenge:4,n:11},
    {d:'7/10/2026',dow:'We',pnl:60,peak:90,trough:-30,giveback:30,maxSize:2,over:0,disc:81,revenge:0,n:2},
    {d:'8/10/2026',dow:'Th',pnl:0,peak:40,trough:-40,giveback:40,maxSize:2,over:0,disc:70,revenge:0,n:2},
    {d:'9/10/2026',dow:'Fr',pnl:180,peak:200,trough:-20,giveback:20,maxSize:4,over:0,disc:86,revenge:0,n:3},
    {d:'12/10/2026',dow:'Mo',pnl:-120,peak:30,trough:-140,giveback:150,maxSize:2,over:0,disc:64,revenge:1,n:4},
    {d:'13/10/2026',dow:'Tu',pnl:210,peak:260,trough:-15,giveback:50,maxSize:4,over:0,disc:84,revenge:0,n:2},
    {d:'14/10/2026',dow:'We',pnl:95,peak:95,trough:0,giveback:0,maxSize:2,over:0,disc:90,revenge:0,n:1},
    {d:'15/10/2026',dow:'Th',pnl:-60,peak:110,trough:-90,giveback:170,maxSize:4,over:0,disc:66,revenge:1,n:4},
    {d:'16/10/2026',dow:'Fr',pnl:140,peak:180,trough:-25,giveback:40,maxSize:2,over:0,disc:82,revenge:0,n:2},
    {d:'19/10/2026',dow:'Mo',pnl:-80,peak:20,trough:-110,giveback:100,maxSize:2,over:0,disc:70,revenge:0,n:3},
    {d:'20/10/2026',dow:'Tu',pnl:150,peak:170,trough:-30,giveback:20,maxSize:2,over:0,disc:87,revenge:0,n:2},
    {d:'21/10/2026',dow:'We',pnl:240,peak:240,trough:-20,giveback:0,maxSize:2,over:0,disc:91,revenge:0,n:2},
    {d:'22/10/2026',dow:'Th',pnl:-40,peak:80,trough:-60,giveback:120,maxSize:4,over:0,disc:74,revenge:0,n:3},
    {d:'23/10/2026',dow:'Fr',pnl:-80,peak:40,trough:-100,giveback:120,maxSize:2,over:0,disc:71,revenge:1,n:3},
    {d:'24/10/2026',dow:'Sa',pnl:180,peak:210,trough:-20,giveback:30,maxSize:2,over:0,disc:89,revenge:0,n:2}
  ],
  trades:[
    {t:'10:42',side:'Long',qty:2,sym:'MNQ',pnl:60,h5:110,h2:-40,eod:210},
    {t:'11:15',side:'Long',qty:2,sym:'MNQ',pnl:120,h5:95,h2:180,eod:150},
    {t:'19:08',side:'Short',qty:2,sym:'MNQ',pnl:-40,h5:-70,h2:30,eod:-120},
    {t:'19:31',side:'Long',qty:1,sym:'MGC',pnl:40,h5:65,h2:140,eod:90}
  ],
  // funded_by: 'own' (hangs from root = you) or account id that paid out
  cost:[
    {d:'2/7/2026',firm:'Apex',acct:'Apex 1',id:'apex1',size:'50K',fee:167,status:'blown',funded_by:'own'},
    {d:'11/7/2026',firm:'Apex',acct:'Apex 2',id:'apex2',size:'50K',fee:167,status:'blown',funded_by:'own'},
    {d:'3/8/2026',firm:'Topstep',acct:'TS 1',id:'ts1',size:'50K',fee:165,status:'blown',funded_by:'own'},
    {d:'20/8/2026',firm:'Lucid',acct:'Lucid B',id:'lucidb',size:'100K',fee:240,status:'funded',funded_by:'own'},
    {d:'14/9/2026',firm:'Apex',acct:'Apex C',id:'apexc',size:'50K',fee:167,status:'blown',funded_by:'own'},
    {d:'2/10/2026',firm:'Lucid',acct:'Lucid A',id:'lucida',size:'50K',fee:150,status:'active',funded_by:'lucidb'},
    {d:'—',firm:'Resets ×3',acct:'—',id:'resets',size:'—',fee:184,status:'—',funded_by:'own'}
  ],
  payouts:[{d:'30/9/2026',from:'Lucid B',amount:900}],
  split:{recover:50,next:30,you:20},
  gate:{bodyStreak:4,need:10,cooldown:0},
  family:{
    elders:[
      {id:'apex1',name:'Apex 1',size:'50K',breached:'9/7/2026',best:{pnl:735,peak:760,trough:-20},lesson:'Sized to 18 against a cap of 4 after being +$735.'},
      {id:'apex2',name:'Apex 2',size:'50K',breached:'1/8/2026',best:{pnl:310,peak:340,trough:-30},lesson:'Moved the stop twice on one trade.'},
      {id:'ts1',name:'TS 1',size:'50K',breached:'28/8/2026',best:{pnl:280,peak:280,trough:-10},lesson:'Traded both sides of a news candle.'},
      {id:'apexc',name:'Apex C',size:'50K',breached:'14/10/2026',best:{pnl:260,peak:290,trough:-20},lesson:'Four revenge re-entries after the first stop.'}
    ],
    maru:{id:'lucidb',name:'Lucid B',size:'100K',stage:'FUNDED',since:'20/8/2026',best:{pnl:240,peak:240,trough:0},payouts:1},
    children:[{id:'lucida',name:'Lucid A',size:'50K',stage:'EVAL',paidBy:'Payout #1 · Next pot',best:{pnl:240,peak:240,trough:-10}}]
  },
  partners:['Firm A · 50K eval','Firm B · 50K eval','Firm C · reset deal','Data / platform','Firm D · 25K eval']
};