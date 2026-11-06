const FRAME='__FRAME__';const P=__PROD__;
const f=await figma.getNodeByIdAsync(FRAME);let pg=f;while(pg.type!=='PAGE')pg=pg.parent;await figma.setCurrentPageAsync(pg);
const fb=f.absoluteBoundingBox;const T=[];
const SEP=new RegExp('['+String.fromCharCode(8232,160)+']','g');const norm=s=>s.replace(SEP,' ').replace(/\s+/g,' ').trim().toLowerCase();
const hx=p=>{if(!p||p.type!=='SOLID')return p?p.type:'-';const c=p.color;return '#'+[c.r,c.g,c.b].map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('').toUpperCase()+(p.opacity!==undefined&&p.opacity<1?'@'+p.opacity.toFixed(2):'')};
const W={Thin:100,Light:300,Regular:400,Book:400,Medium:500,SemiBold:600,'Semi Bold':600,Bold:700,ExtraBold:800,Black:900};
const walk=n=>{if(n.visible===false)return;if(n.type==='TEXT'){const b=n.absoluteBoundingBox;if(!b)return;const seg=n.getStyledTextSegments(['fontName','fontSize','fills','lineHeight','letterSpacing','textCase'])[0];const st=seg.fontName.style;const lh=seg.lineHeight.unit==='PIXELS'?seg.lineHeight.value:seg.lineHeight.unit==='PERCENT'?+(seg.lineHeight.value*seg.fontSize/100).toFixed(1):'auto';const ls=seg.letterSpacing.unit==='PIXELS'?seg.letterSpacing.value:+(seg.letterSpacing.value*seg.fontSize/100).toFixed(2);
T.push({t:norm(n.characters),x:Math.round(b.x-fb.x),y:Math.round(b.y-fb.y),w:Math.round(b.width),ff:seg.fontName.family,fw:W[st.replace(/ ?Italic/,'')]||st,it:/Italic/.test(st),fs:seg.fontSize,lh,ls,c:hx(seg.fills[0]),tc:seg.textCase,used:0});return}
if('children'in n)for(const c of n.children)walk(c)};
for(const c of f.children)walk(c);
const out=[],miss=[];let prevDy=null;
for(const p of P){const k=norm(p[0]).slice(0,28);let best=null,bd=1e9;
for(const t of T){if(t.used)continue;const a=t.t.slice(0,28);if(!(a===k||t.t.startsWith(k)||(k.startsWith(a)&&a.length>=6)))continue;const d=Math.abs(t.y-p[2])+Math.abs(t.x-p[1]);if(d<bd){bd=d;best=t}}
if(!best){miss.push(p[0].slice(0,50)+' @y'+p[2]);continue}best.used=1;
const d=[];const dy=p[2]-best.y;
if(Math.abs(p[1]-best.x)>2)d.push('x '+best.x+'→'+p[1]);
if(prevDy!==null&&Math.abs(dy-prevDy)>3)d.push('Δy '+(dy-prevDy>0?'+':'')+(dy-prevDy));prevDy=dy;
if(Math.abs(p[3]-best.w)>4&&p[3]<best.w-4)d.push('w '+best.w+'→'+p[3]);
if(p[4]!==best.fs)d.push('fs '+best.fs+'→'+p[4]);
if(+p[5]!==best.fw)d.push('fw '+best.fw+'→'+p[5]);
if(best.lh!=='auto'&&p[6]!=='normal'&&Math.abs(p[6]-best.lh)>0.5)d.push('lh '+best.lh+'→'+p[6]);
const pls=p[7]==='normal'?0:parseFloat(p[7]);if(Math.abs(pls-best.ls)>0.2)d.push('ls '+best.ls+'→'+pls);
if(p[8].split('@')[0]!==best.c.split('@')[0])d.push('c '+best.c+'→'+p[8]);
if(best.it!==(p[9]==='italic'))d.push('italic '+best.it+'→'+p[9]);
if(d.length)out.push(p[0].slice(0,40)+' @y'+p[2]+' | '+d.join('; '))}
const extra=T.filter(t=>!t.used&&t.t.length>2).map(t=>t.t.slice(0,50)+' @y'+t.y);
const MM=f.children.filter(c=>c.visible!==false).map(c=>c.name.slice(0,24)+' y'+Math.round(c.y)+' h'+Math.round(c.height));
return {MM,frame:f.name,fH:Math.round(f.height),figTexts:T.length,diffs:out,prodOnly:miss,figmaOnly:extra}
