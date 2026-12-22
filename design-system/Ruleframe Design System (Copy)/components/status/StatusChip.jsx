import React from 'react';
const st={armed:'var(--green)',ok:'var(--green)',alarm:'var(--amber)',warn:'var(--amber)',blind:'var(--red)',failed:'var(--red)',off:'var(--text-dim)',idle:'var(--text-dim)'};
export function StatusChip({state='idle',pulse,children,style,...rest}){
  const c=st[state]||st.idle;const bad=state==='blind'||state==='failed';const p=pulse??bad;
  return <span role="status" style={{display:'inline-flex',alignItems:'center',gap:6,padding:'var(--pad-chip)',borderRadius:'var(--radius-chip)',fontSize:'var(--fs-caption)',fontWeight:600,letterSpacing:'.02em',whiteSpace:'nowrap',background:'var(--surface)',color:c,border:'1px '+(state==='off'?'dashed':'solid')+' '+(state==='off'||state==='idle'?'var(--border)':'color-mix(in srgb,'+c+' '+(bad?55:45)+'%,transparent)'),animation:p?'rf-pulse var(--pulse-guard) ease-in-out infinite':'none',...style}} {...rest}>
    <span aria-hidden="true" style={{width:7,height:7,borderRadius:'50%',background:'currentColor',flex:'none'}}></span>{children}</span>;
}
