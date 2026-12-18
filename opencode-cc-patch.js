const fs=require('fs');const [,, src,dst]=process.argv;
const buf=fs.readFileSync(src);
const key='return[(()=>{var ve=A("box"),xe=A("box"),Ne=A("box"),Fe=A("textarea")';
const start=buf.indexOf(key); if(start<0||buf.indexOf(key,start+1)>=0) throw 'prompt code not found (version changed?)';
const end=start+14000;
let region=buf.slice(start,end).toString('latin1');
function rep(a,b){const i=region.indexOf(a);if(i<0||region.indexOf(a,i+1)>=0)throw 'pattern mismatch: '+a;
  if(b.length>a.length)throw 'too long: '+b; region=region.slice(0,i)+b+' '.repeat(a.length-b.length)+region.slice(i+a.length);}
// agent/model satiri alt cizginin altina

rep('H(xe,"border",["left"])','H(xe,"border",["top"])');
rep('H(Ne,"paddingTop",1)','H(Ne,"paddingTop",0)');
rep('H(vt,"paddingTop",1)','H(vt,"paddingTop",0)');
// p(Ne,vt) -> p(ve,vt): vt artik dis kutuda
rep('p(Ne,vt),','p(ve,vt),');
rep('tt=lr(),nt={...Ka.customBorderChars,bottomLeft:"\\u2579"},Dt=he().width<44?1:2,bt=he().width<44?1:2,ut=sn(),',
    'tt="#888888",nt={...EE,horizontal:"\\u2500"},Dt=2,bt=0,ut="transparent",');
rep('mr=lr(),Ur={...EE,vertical:sn().a!==0?"\\u2579":" "},Kr=sn(),Yr=sn().a!==0?{...EE,horizontal:"\\u2580"}:{...EE,horizontal:" "};',
    'mr="#888888",Ur={...EE,vertical:"\\u2500"},Kr=mr,Yr={...EE,horizontal:"\\u2500"};');
rep('H(ve,"width","100%"),','H(ve,"marginX",-2),');
// calisma gostergesi: spinner kalkar, giris cizgisinin ustune opencode-cc-status.js satiri gelir
{const from=region.indexOf('H(tt,"marginLeft",1),l(tt,f(v,{get when(){return X.animations??');
const to=region.indexOf('l(Ye,f(_c,{get armed()',from);
if(from<0||to<0)throw 'spinner code not found';
const add='p(ve,((m)=>(Function("module",process.getBuiltinModule("fs").readFileSync(process.execPath.slice(0,-4)+"-status.js","utf8"))(m),m.exports))({})({A,H,p,box:Ne,foot:Pt,on:()=>be()==="running",list:()=>R.session.message.list(i.sessionID),theme:Ie})),';
const at=region.indexOf('p(ve,xe),');
if(at<0||at>from||add.length>to-from)throw 'status insert failed';
region=region.slice(0,at)+add+region.slice(at,from)+' '.repeat(to-from-add.length)+region.slice(to);}
buf.write(region,start,'latin1');
const patched=[start];

// cevap alti satiri: "* Baked for 3s - done 19:42"
{const head='(()=>{var T=A("box"),q=A("text"),V=A("span");return p(T,q),H(T,"paddingLeft",3),p(q,V),l(V,()=>Yc(i.message.agent))';
const tail=',T})()]}function _u(i){';
const a=buf.indexOf(head);if(a<0||buf.indexOf(head,a+1)>=0)throw 'footer code not found (version changed?)';
const z=buf.indexOf(tail,a);if(z<0||z-a>3000)throw 'footer end not found';
const len=z+',T})()'.length-a;
const code='(()=>{var T=A("box"),q=A("text");return p(T,q),H(T,"paddingLeft",1),l(q,()=>{var t=k(),n=D()?" \\u00B7 interrupted":"";if(!t)return n&&"\\u273B Interrupted";var d=i.message.id;return"\\u273B "+["Baked","Brewed","Cooked","Churned","Crunched","Saut\\u00E9ed","Worked"][d.charCodeAt(d.length-1)%7]+" for "+(t<6e4?Math.max(1,Math.round(t/1e3))+"s":Hb(t))+" \\u00B7 done "+new Date(i.message.time.completed).toTimeString().slice(0,5)+n}),g(()=>{H(T,"marginTop",i.message.retry||i.message.error&&!D()?1:0),H(q,"fg",y.text.muted)}),T})()';
if(code.length>len)throw 'footer too long';
buf.write(code+' '.repeat(len-code.length),a,'latin1');patched.push(a);}

// kendi mesajin, arac bloklari ve arac ikonu (gorunum: opencode-cc-ui.js)
function edit(anchor,size,pairs){
  const at=buf.indexOf(anchor);if(at<0||buf.indexOf(anchor,at+1)>=0)throw 'code not found: '+anchor;
  let r=buf.slice(at,at+size).toString('latin1');const orig=r.length;let end=0;
  for(const [a,b] of pairs){const i=r.indexOf(a);if(i<0||r.indexOf(a,i+1)>=0)throw 'pattern mismatch: '+a;
    r=r.slice(0,i)+b+r.slice(i+a.length);end=i+b.length;}
  if(r.length>orig)throw 'too long: '+anchor;
  r=r.slice(0,end)+' '.repeat(orig-r.length)+r.slice(end);
  buf.write(r,at,'latin1');patched.push(at);}
const UI='(globalThis.__ccui??=((m)=>(Function("exports",process.getBuiltinModule("fs").readFileSync(process.execPath.slice(0,-4)+"-ui.js","utf8"))(m),m))({}))';

edit('function qu(i){let s=qa()',4500,[
  ['H(F,"border",["left"]),',''],
  ['H(z,"paddingTop",1),H(z,"paddingBottom",1),H(z,"paddingLeft",2),H(z,"paddingRight",2),H(z,"flexShrink",0),',
   'H(z,"flexShrink",0),'],
  ['l(z,f(v,{get when(){return m().length}','l(F,f(v,{get when(){return m().length}'],
  ["var W=A(\"box\");return H(W,\"flexDirection\",\"row\"),H(W,\"paddingTop\",1),H(W,\"gap\",1),H(W,\"flexWrap\",\"wrap\"),l(W,f(pe,{get each(){return m()},children:(ae)=>{let X=ae.mime===\"application/x-directory\"?\"dir\":\"file\";return(()=>{var me=A(\"text\"),J=A(\"span\"),fe=A(\"span\"),ie=N(\" \"),le=N(\" \");return p(me,J),p(me,fe),l(J,` ${X} `),p(fe,ie),p(fe,le),l(fe,()=>ae.name??(ae.source.type===\"uri\"?ae.source.uri:\"attachment\"),le),g((be)=>{var Ee=x.text.base,ye={bg:x.hue.accent[D()===\"light\"?300:200],fg:x.background.raised.base,bold:!0},Pe={bg:x.decrease(x.background.raised.base),fg:x.text.muted};return Ee!==be.e&&(be.e=H(me,\"fg\",Ee,be.e)),ye!==be.t&&(be.t=H(J,\"style\",ye,be.t)),Pe!==be.a&&(be.a=H(fe,\"style\",Pe,be.a)),be},{e:void 0,t:void 0,a:void 0}),me})()}})),W",
   'var W=A("box");return l(W,f(pe,{get each(){return m()},children:(ae,n)=>'+UI+'.file(ae,n,{A,H})})),W'],
  ['return ae!==W.e&&(W.e=H(F,"borderColor",ae,W.e)),X!==W.t&&(W.t=H(F,"customBorderChars",X,W.t)),me!==W.a&&(W.a=H(F,"backgroundColor",me,W.a)),J!==W.o&&(W.o=H(z,"backgroundColor",J,W.o)),W}',
   UI+'.user(z,{A,H,p,theme:x});return W}'],
]);
edit('function zr(i){let s=wH()',3200,[
  ['H(k,"border",["left"]),H(k,"flexShrink",0),H(k,"paddingTop",1),H(k,"paddingBottom",1),H(k,"paddingLeft",2),H(k,"paddingRight",2),H(k,"gap",1),',
   UI+'.block(k,{A,H,p,theme:s,part:i.part}),'],
  ['g((x)=>{var D=y()?s.decrease(a()):a(),I=Ka.customBorderChars,M=s.background.base;return D!==x.e&&(x.e=H(k,"backgroundColor",D,x.e)),I!==x.t&&(x.t=H(k,"customBorderChars",I,x.t)),M!==x.a&&(x.a=H(k,"borderColor",M,x.a)),x},{e:void 0,t:void 0,a:void 0}),',''],
]);
edit('function du(i){if(i.type==="reasoning")',220,[
  ['if(i.type==="reasoning")return"Thinking\\u2026";let s=h$(i.name),a=s==="shell"?"command":s==="execute"?"code":s;return`${i.state.status==="streaming"?"Preparing":"Running"} ${a}\\u2026`}',
   'return globalThis.__ccui?.label(i)??"Running\\u2026"}'],
]);
edit('function mu(i,s,a=!1){',1200,[
  ['label:Object.entries(u).filter(([,d])=>d>0).map(([d,y])=>`${y} ${d}${y===1?"":"s"}`).join(", "),',
   'label:globalThis.__ccui?.summary(u,i)??"",'],
]);
// markdown vurgu renkleri
edit('s(["markup.heading","markup.heading.2"',900,[
  ["s([\"markup.heading\",\"markup.heading.2\",\"markup.heading.3\",\"markup.heading.4\",\"markup.heading.5\",\"markup.heading.6\"],o.heading,{bold:!0}),s([\"markup.heading.1\"],o.heading,{bold:!0,underline:!0}),s([\"markup.bold\",\"markup.strong\"],o.strong,{bold:!0}),s([\"markup.italic\"],o.emphasis,{italic:!0}),s([\"markup.list\"],o.listItem),s([\"markup.quote\"],o.blockQuote,{italic:!0}),s([\"markup.raw\",\"markup.raw.block\"],o.code),s([\"markup.raw.inline\"],o.code,{background:a.background.base}),s([\"markup.link\",\"markup.link.url\",\"string.special\",\"string.special.url\"],o.link,{underline:!0}),s([\"markup.link.label\"],o.linkText,{underline:!0}),s([\"label\"],o.linkText)",
   "s([\"markup.heading\",\"markup.heading.2\",\"markup.heading.3\",\"markup.heading.4\",\"markup.heading.5\",\"markup.heading.6\"],a.text.base,{bold:!0}),s([\"markup.heading.1\"],a.text.base,{bold:!0,italic:!0,underline:!0}),s([\"markup.bold\",\"markup.strong\"],a.text.base,{bold:!0}),s([\"markup.italic\"],a.text.base,{italic:!0}),s([\"markup.list\"],a.text.base),s([\"markup.quote\"],a.text.base,{italic:!0}),s([\"markup.raw.block\"],a.text.base),s([\"markup.raw\",\"markup.raw.inline\"],\"#B1B9F9\"),s([\"markup.link\",\"markup.link.url\",\"string.special\",\"string.special.url\"],\"#3B78FF\"),s([\"markup.link.label\"],\"#3B78FF\"),s([\"label\"],o.linkText)"],
]);
// calisan arac: braille spinner yerine yanip sonen nokta
edit('function ks(e){let t=wH()',1100,[
  ['return l(h,(()=>{var u=Y(()=>!!e.children);return()=>u()?["\\u22EF ",Y(()=>e.children)]:"\\u22EF"})()),','return l(h,()=>["\\u22EF ",e.children]),'],
  ['H(c,"frames",AD),H(c,"interval",80)','H(c,"frames",["\\u25CF"," "]),H(c,"interval",500)'],
  ['[Y(()=>AD[i()])," ",','[Y(()=>i()<5?"\\u25CF":" ")," ",'],
]);
// cevap metninin basina nokta
edit('function cJ(e){let t=qa()',1300,[
  [',C=r.background.base',''],
  ['C!==d.h&&(d.h=H(c,"bg",C,d.h)),',''],
  ['H(u,"paddingLeft",3),H(u,"flexShrink",0),','H(u,"paddingLeft",3),H(u,"flexShrink",0),globalThis.__ccui?.dot(u,{A,H,p}),'],
]);
edit('function xx(e){return(()=>{var t=A("box");return H(t,"paddingLeft",3)',1600,[
  ['H(t,"paddingLeft",3)','g(()=>H(t,"paddingLeft",e.spinner?1:3))'],
  ['H(n,"width",2),l(n,()=>e.icon),',''],
  ['p(r,n),H(r,"flexDirection","row"),','H(r,"flexDirection","row"),'],
]);

// giris alti mod satiri
edit('function sa(i){let s=wH(),a=ot()',3200,[
  ['l(w,b),g((k)=>H(w,"fg",tn(i.highlight,i.agentAlpha),k))',UI+'.mode(w,b,i,{A,H,p,l,g,tn})'],
  ['f(v,{get when(){return Y(()=>i.mode==="normal")()&&y().auto},get children(){var b=A("text");return p(b,N("auto")),g((w)=>H(b,"fg",tn(s.text.muted,i.agentAlpha),w)),b}}),',''],
]);

// izin penceresi: Claude Code tarzi dikey, numarali liste
edit('function D2(e){let t=wH()',5000,[
  ['...e.escapeKey?[{id:"app.exit",','...globalThis.__ccui?.keys(n,i)??[],...e.escapeKey?[{id:"app.exit",'],
  ['{bind:"left,h",','{bind:"left,h,up,k",'],
  ['{bind:"right,l",','{bind:"right,l,down,j",'],
  ['H(B,"paddingLeft",1),H(B,"flexShrink",0),l(B,','H(B,"paddingLeft",0),H(B,"flexShrink",0),l(B,'],
  ['H(x,"border",["left"])','H(x,"border",["top"])'],
  ['get backgroundColor(){return t.background.raised.base},get borderColor(){return t.background.action.primary.focused},get customBorderChars(){return Ka.customBorderChars}}',
   'backgroundColor:"transparent",borderColor:"#B1B9F9",customBorderChars:{...Ka.customBorderChars,horizontal:"\\u2500"}}'],
  ['p(b,S),p(b,D)','globalThis.__ccui?.ask(b,D,{A,H,p}),p(b,S),p(b,D)'],
  ['H(b,"gap",1)','H(b,"gap",0)'],
  ['H(S,"flexDirection","row"),H(S,"gap",1),','H(S,"flexDirection","column"),'],
  ['l(q,()=>e.options[B])','l(q,()=>globalThis.__ccui?.option(B,e,s,n)??e.options[B])'],
  ['le=B===s.selected?t.background.action.primary.focused:t.background.action.primary.base,De=B===s.selected?t.text.action.primary.focused:t.text.action.primary.base;',
   'le="transparent",De=B===s.selected?"#B1B9F9":t.text.base;'],
  ['M=N("\\u21C6 ")','M=N("\\u2191\\u2193 ")'],
  ['M=a()?"column":"row",q=t.decrease(t.background.raised.base),K=a()?"flex-start":"space-between",re=a()?"flex-start":"center",',
   'M="column",q="transparent",K="flex-start",re=K,'],
]);
edit('function u9H(e){let t=Mr()',3200,[
  ['p(S,N("\\u25B3")),p(D,N("Permission required")),','p(D,N(globalThis.__ccui?.title(e.request.action)??"")),'],
  ['H(b,"gap",1),H(b,"flexShrink",0),p(','H(b,"gap",0),H(b,"flexShrink",0),p('],
  ['var L=u.text.feedback.warning.base,k=u.text.base;return L!==C.e&&(C.e=H(S,"fg",L,C.e)),','var k="#B1B9F9";return '],
]);
// alt bilgi satirindaki "shift+tab agents" / "ctrl+p commands" ipuclari
edit('f($e,{get when(){return Y(()=>!!e.showDetails)()&&w().shortcuts}',900,[
  ['f($e,{get when(){return Y(()=>!!e.showDetails)()&&w().shortcuts}','f($e,{get when(){return 0}'],
  ['f(v,{get when(){return Y(()=>!!e.showDetails)()&&w().shortcuts}','f(v,{get when(){return 0}'],
]);

// hep auto mod (--auto gibi): izinler sorulmadan onaylanir, deny kurallari yine gecerli
edit('return{get mode(){return e.auto?"autoaccept":t.data.session.permissions}}',71,[
  ['e.auto?"autoaccept":t.data.session.permissions','"autoaccept"'],
]);

// sag panel: "spent" altina bakiye / toplam (opencode-cc-ui.js)
edit('function ud(e){let t=e.context.theme',1630,[
  ['(()=>{var h=Y(()=>!!m().coldStart);return()=>h()?"cold start \\xB7 0% cached":'+'\x60\x24{m().cacheHitPercent}% cached\x60})()','()=>m().coldStart?"cold start \\xB7 0% cached":m().cacheHitPercent+"% cached"'],
  ['g((D)=>H(d,"fg",t.text.muted,D)),d})(),f(v','H(d,"fg",t.text.muted),d})(),f(v'],
  ['g((D)=>H(d,"fg",t.text.muted,D)),d}}),f(v','H(d,"fg",t.text.muted),d}}),f(v'],
  ['g((h)=>H(m,"fg",t.text.muted,h)),m})(),f(v','H(m,"fg",t.text.muted),m})(),f(v'],
  ['g((h)=>H(m,"fg",t.text.muted,h)),m}})]','H(m,"fg",t.text.muted),m}})]'],
  ['g((m)=>H(u,"fg",t.text.base,m)),s}})','H(u,"fg",t.text.base),(L=>(p(s,L),queueMicrotask(()=>globalThis.__ccui?.balance(L,r,H,t))))(A("text")),s}})'],
]);

// bytecode'u devre disi birak ki yamali kaynak calissin
const trailer=buf.lastIndexOf('\n---- Bun! ----\n');const o=trailer-32;
const count=Number(buf.readBigUInt64LE(o)),mo=buf.readUInt32LE(o+8),ml=buf.readUInt32LE(o+12),base=o-count;
if(ml%52)throw 'bun module table layout changed';
for(const at of patched){let done=0;
for(let i=0;i<ml/52;i++){const m=base+mo+i*52,co=base+buf.readUInt32LE(m+8),cl=buf.readUInt32LE(m+12);
  if(at>=co&&at<co+cl){buf.writeUInt32LE(0,m+28);buf.writeUInt32LE(0,m+36);done++;}}
if(done!==1)throw 'module not found';}
fs.writeFileSync(dst,buf);console.log('bytecode disabled');
