import React from 'react';
export function ProgressBar({value=0,tone='green',height=4,style}){
  const c={green:'var(--green)',red:'var(--red)',amber:'var(--amber)',accent:'var(--accent)'}[tone];
  return <div role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} style={{height,background:'var(--border)',borderRadius:3,overflow:'hidden',...style}}><div style={{height:'100%',width:Math.max(0,Math.min(100,value))+'%',background:c,borderRadius:3,transition:'width .5s ease'}}></div></div>;
}
