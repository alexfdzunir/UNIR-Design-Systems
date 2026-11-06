// use_figma script that builds one QA board. Replace __CFG__ and __CARDS__ before pasting
// (build them with python and json.dumps(..., ensure_ascii=False)). Keep the whole script under 50 KB.
// CFG: {page:'<QA page id>', after:'<previous QA node id or null>', title, subtitle, scope,
//       prodUrl, notionUrl|null, tasks:'· line\n· line'|null, first:<number of the first card>}
// CARDS: [[title, change, context, 'Alta'|'Media'|'Baja'|..., type, figLabel, prodLabel, [fw,fh], [pw,ph]], ...]
// Returns the board id, the card ids and the [figmaRect, productionRect] ids per card, in order,
// ready for upload_assets nodeIds. Text style copies the previous board: Proeduca Sans, CAMBIO label.
const CFG=__CFG__;const D=__CARDS__;
const page=await figma.getNodeByIdAsync(CFG.page);await figma.setCurrentPageAsync(page);
const F='Proeduca Sans';await figma.loadFontAsync({family:F,style:'SemiBold'});await figma.loadFontAsync({family:F,style:'Regular'});
const rgb=h=>({r:parseInt(h.slice(1,3),16)/255,g:parseInt(h.slice(3,5),16)/255,b:parseInt(h.slice(5,7),16)/255});
const S=h=>[{type:'SOLID',color:rgb(h)}];
const T=(c,st,sz,col,p,fill=true)=>{const t=figma.createText();t.fontName={family:F,style:st};t.fontSize=sz;t.characters=c;t.fills=S(col);p.appendChild(t);if(fill){t.layoutSizingHorizontal='FILL';t.textAutoResize='HEIGHT'}return t};
const AL=(dir,name,p,gap,pad)=>{const f=figma.createAutoLayout(dir,{name,itemSpacing:gap});f.fills=[];if(pad){[f.paddingTop,f.paddingRight,f.paddingBottom,f.paddingLeft]=pad}if(p)p.appendChild(f);return f};
const root=figma.createAutoLayout('VERTICAL',{name:CFG.title,itemSpacing:60});page.appendChild(root);
root.paddingTop=root.paddingRight=root.paddingBottom=root.paddingLeft=56;root.fills=S('#F6F8FC');root.cornerRadius=40;
root.counterAxisSizingMode='FIXED';root.resize(1840,200);root.primaryAxisSizingMode='AUTO';
const prev=CFG.after&&await figma.getNodeByIdAsync(CFG.after);
if(prev){root.x=prev.x+prev.width+200;root.y=prev.y}else{const r=page.children.filter(n=>n!==root).reduce((m,n)=>Math.max(m,n.x+n.width),0);root.x=r+200;root.y=0}
const head=AL('VERTICAL','Cabecera',root,16);head.layoutSizingHorizontal='FILL';
T(CFG.title,'SemiBold',36,'#141A26',head);T(CFG.subtitle,'Regular',18,'#47546B',head);T(CFG.scope,'Regular',15,'#47546B',head);
const links=AL('HORIZONTAL','Enlaces QA',head,12);
const chip=(txt,url,dark)=>{const c=AL('HORIZONTAL','Enlace · '+txt,links,8,[10,16,10,16]);c.cornerRadius=8;c.fills=S(dark?'#17171A':'#FFFFFF');if(!dark){c.strokes=S('#17171A');c.strokeWeight=1}const t=T('↗  '+txt,'SemiBold',14,dark?'#FFFFFF':'#17171A',c,false);t.setRangeHyperlink(0,t.characters.length,{type:'URL',value:url})};
chip('Ver producción',CFG.prodUrl,true);if(CFG.notionUrl)chip('Abrir Notion',CFG.notionUrl,false);
const cnt={};D.forEach(d=>cnt[d[3]]=(cnt[d[3]]||0)+1);
T('Resumen: '+D.length+' incidencias · '+Object.entries(cnt).map(([k,v])=>v+' '+k.toLowerCase()).join(' · '),'SemiBold',15,'#141A26',head);
if(CFG.tasks){const tk=AL('VERTICAL','Tareas de diseño',root,10,[28,32,28,32]);tk.layoutSizingHorizontal='FILL';tk.fills=S('#FFF7E6');tk.cornerRadius=16;
T('PARA DISEÑO (no desarrollo)','SemiBold',13,'#B5651D',tk);T(CFG.tasks,'Regular',15,'#141A26',tk)}
const PC={Crítica:'#8F1D1D',Alta:'#C72E2E',Media:'#B5651D',Baja:'#47546B'};
const cards=[],ids=[];
D.forEach((d,i)=>{const n=String(i+CFG.first).padStart(2,'0');
const card=AL('VERTICAL',n+' · '+d[0],root,16,[28,32,28,32]);card.layoutSizingHorizontal='FILL';card.fills=S('#FFFFFF');card.cornerRadius=16;
const h=AL('VERTICAL','Cambio · '+n,card,8);h.layoutSizingHorizontal='FILL';
T('CAMBIO','SemiBold',13,'#C72E2E',h);T(n+' · '+d[0],'SemiBold',24,'#141A26',h);
T('Prioridad '+d[3]+' · '+d[4],'SemiBold',13,PC[d[3]]||'#47546B',h);T(d[1],'Regular',15,'#141A26',h);T(d[2],'Regular',15,'#47546B',h);
const row=AL('HORIZONTAL','Comparativa · '+n,card,24);row.layoutSizingHorizontal='FILL';const pair=[];
[[d[5],d[7]],[d[6],d[8]]].forEach(([lab,sz],j)=>{const col=AL('VERTICAL',j?'PRODUCCIÓN':'FIGMA',row,8);col.counterAxisSizingMode='FIXED';col.resize(820,100);col.primaryAxisSizingMode='AUTO';
T(lab,'SemiBold',13,'#47546B',col);const r=figma.createRectangle();r.name=(j?'Producción · ':'Figma · ')+n;r.resize(sz[0],sz[1]);r.cornerRadius=10;r.fills=S('#E8E9ED');col.appendChild(r);pair.push(r.id)});
cards.push(card.id);ids.push(pair)});
return {root:root.id,x:root.x,y:root.y,cards,ids}
