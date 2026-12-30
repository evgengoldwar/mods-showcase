'use strict';
// Coordinates are in the original frames: focal X, focal Y, visible width.
// Apertures have independent contours so the tall HUD and wide graphs stay readable.
const portals=[
 {image:'map-grove',crop:[.398,.437,.61],hue:'#71ffda',hint:'Объёмная карта мира, срезы по высоте и миникарта.',wide:[.485,.494,.366,.418],
 contour:[[-.51,.19],[-.454,-.065],[-.366,-.17],[-.397,-.245],[-.255,-.39],[-.091,-.36],[.05,-.51],[.157,-.43],[.38,-.485],[.34,-.29],[.479,-.13],[.401,.062],[.482,.13],[.298,.327],[.17,.308],[.058,.48],[-.078,.39],[-.225,.507],[-.248,.366],[-.435,.36]]},
 {image:'waila-power',crop:[.50,.179,.31],hue:'#ffe39b',hint:'Содержимое блоков, энергия и прогресс машин GregTech.',wide:[.48,.142,.228,.237],
 contour:[[-.516,-.13],[-.38,-.37],[-.32,-.33],[-.18,-.49],[.01,-.405],[.315,-.467],[.396,-.254],[.5,-.172],[.432,.076],[.47,.294],[.259,.34],[.11,.48],[-.018,.397],[-.268,.459],[-.311,.36],[-.46,.305],[-.412,.053]]},
 {image:'tweaks-crumble',crop:[.514,.411,.657],hue:'#ffc484',hint:'Новая загрузка, меню, модели предметов и эффекты воды.',wide:[.172,.237,.267,.30],
 contour:[[-.49,-.13],[-.425,-.405],[-.308,-.36],[-.279,-.487],[-.066,-.364],[.126,-.44],[.219,-.29],[.443,-.205],[.417,-.073],[.55,.069],[.39,.18],[.309,.458],[.157,.36],[.122,.49],[-.09,.34],[-.262,.403],[-.302,.237],[-.453,.098]]},
 {image:'lag-report',crop:[.454,.42,.394],hue:'#b4f793',hint:'Замеры FPS и TPS с разбором медленных кадров и тиков.',wide:[.342,.839,.245,.238],
 contour:[[-.497,.12],[-.387,-.163],[-.366,-.37],[-.196,-.339],[-.059,-.511],[.14,-.393],[.22,-.452],[.389,-.361],[.482,-.17],[.394,-.032],[.488,.21],[.24,.354],[.208,.48],[.055,.397],[-.05,.47],[-.269,.302],[-.442,.367]]},
 {image:'model-fusion-hatches',crop:[.377,.514,.47],hue:'#bda9ff',hint:'Схемы мультиблоков GregTech, слои и места для люков.',wide:[.81,.199,.256,.32],
 contour:[[-.51,-.014],[-.345,-.197],[-.344,-.366],[-.221,-.345],[-.13,-.454],[.061,-.414],[.236,-.509],[.34,-.323],[.486,-.29],[.415,-.131],[.497,.051],[.384,.205],[.365,.394],[.106,.371],[-.038,.495],[-.151,.339],[-.291,.42],[-.342,.233],[-.47,.207]]},
 {image:'info-editor',crop:[.159,.303,.324],hue:'#85ddfc',hint:'Собственная панель из тегов, заметок и эффектов.',wide:[.144,.628,.209,.324],
 contour:[[-.491,-.25],[-.297,-.414],[-.165,-.388],[-.054,-.52],[.171,-.351],[.399,-.406],[.363,-.247],[.468,-.164],[.43,.07],[.512,.229],[.318,.311],[.245,.471],[.062,.428],[-.078,.361],[-.301,.472],[-.401,.203],[-.368,.083],[-.473,-.058]]},
 {image:'order-history',crop:[.493,.445,.367],hue:'#ff9c91',hint:'История заказов ME-сети и время крафта каждой детали.',wide:[.769,.767,.28,.282],
 contour:[[-.514,-.117],[-.388,-.271],[-.344,-.477],[-.129,-.383],[.039,-.452],[.217,-.317],[.34,-.402],[.371,-.239],[.528,.014],[.413,.094],[.345,.39],[.229,.359],[.09,.504],[-.101,.386],[-.268,.445],[-.373,.27],[-.498,.234],[-.416,.029]]}
];
const clamp=(t,min=0,max=1)=>Math.min(max,Math.max(min,t));
const lerp=(a,b,t)=>a+(b-a)*t;
const ease=(t,a=0,b=1)=>{t=clamp((t-a)/(b-a));return t*t*(3-2*t)};
const rng=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const TAU=Math.PI*2;
const seg=(a,b,t)=>({x:lerp(a.x,b.x,t),y:lerp(a.y,b.y,t)});
const radial=(a,s)=>({x:a.x*s,y:a.y*s});
function path(g,v,close=true){
 g.beginPath();g.moveTo(v[0].x,v[0].y);for(let i=1;i<v.length;i++)g.lineTo(v[i].x,v[i].y);if(close)g.closePath();
}
function poly(g,v,c){path(g,v);g.fillStyle=c;g.fill()}
function stroke(g,v,c,w=1){path(g,v,false);g.strokeStyle=c;g.lineWidth=w;g.stroke()}
function light(g,x,y,r,c,a=1){
 const f=g.createRadialGradient(x,y,0,x,y,r);f.addColorStop(0,c);f.addColorStop(1,c.slice(0,7)+'00');
 g.save();g.globalAlpha*=a;g.fillStyle=f;g.fillRect(x-r,y-r,2*r,2*r);g.restore()
}
const wallScene=(()=>{
 const surface=document.querySelector('#surface'),c=surface.getContext('2d',{alpha:true});
 const texture=document.createElement('canvas'),s=texture.getContext('2d');
 const wall=document.querySelector('#wall'),field=document.querySelector('#hotspots');
 const still=matchMedia('(prefers-reduced-motion: reduce)');
 const pictures=portals.map(()=>new Image());
 const sources=[];
 const cover=id=>handheld.matches?previewSrc(id):pic(id);
 let dirty=false,refreshFrame=0;
 // Merge image decodes in the same frame. Nothing repaints on an idle phone.
 function invalidate(){
   dirty=true;
   if(!visible||flight||!W||refreshFrame)return;
   refreshFrame=requestAnimationFrame(now=>{
     refreshFrame=0;
     if(visible&&!flight&&dirty)paint(now)
   })
 }
 function refreshPictures(){
   portals.forEach(({image},i)=>{
     const source=cover(image);
     if(sources[i]===source)return;
     sources[i]=source;
     // Keep the existing fracture filled until its replacement has loaded.
     const next=new Image();
     next.decoding='async';
     if(i===0)next.fetchPriority='high';
     next.onload=()=>{
       if(sources[i]!==source)return;
       pictures[i]=next;
       invalidate()
     };
     next.onerror=()=>{if(sources[i]===source)sources[i]=null};
     next.src=source
   })
 }
 let W,H,D,small,area,holes=[],sparks=[],threads=[],texts=[],active=0,flight=null,last=0,raf=0,visible=false;
 let mx=0,my=0,px=0,py=0,hold=0,mobile=false;
 const alphabet='010101XZF3A011A73B.++<>/=*$][{◊}#%▐';
 const letter=r=>alphabet[Math.floor(r()*alphabet.length)];
 // The etched substrate, the circuitry and chipped edges are baked once per viewport.
 function material(){
   const rand=rng(9812),unit=clamp(W/1400,.65,1.35);
   s.fillStyle='#05090b';s.fillRect(0,0,W,H);
   light(s,W*.45,H*.41,Math.max(W,H)*.65,'#10302d',.52);
   light(s,W*.84,H*.69,H*.65,'#092732',.63);
   light(s,W*.08,H*.4,H*.54,'#123336',.49);
   s.save();s.lineCap='butt';
   const n=Math.max(140,Math.ceil(W*H/3300));
   // Irregular traces etched into the same slab as the glass.
   for(let j=0;j<n;j++){
     let x=rand()*W,y=rand()*H,t=rand()*TAU;
     let v=[];for(let j=0;j<5;j++){let a=t+TAU*j/5,r=rand()*95*unit;v.push({x:x+r*Math.cos(a),y:y+r*Math.sin(a)})}
     poly(s,v,rand()>.5?'#5c9e9410':'#03101423');
   }
   for(let j=0;j<n*.28;j++){
     const x=rand()*W,y=rand()*H,k=rand()>.5?1:-1,l=rand()>.5?1:-1;
     const len=(45+rand()*218)*unit,dy=(22+rand()*85)*unit;
     let lines=1+Math.floor(rand()*4);
     for(let m=0;m<lines;m++){
       const y0=y+m*5*unit,dx=m*2.15*unit*k;
       const v=[{x:x-dx,y:y0},{x:x+k*len-dx,y:y0},{x:x+k*(len+dy)-dx,y:y0+dy*l},{x:x+k*(len*1.35+dy)-dx,y:y0+dy*l}];
       s.globalAlpha=.07+rand()*.16;stroke(s,v,'#529389',.79);
       s.beginPath();s.arc(v[0].x,y0,1.5,0,TAU);s.stroke();
       if(rand()>.74)threads.push({v,k:rand()*8,s:.04+rand()*.16});
     }
   }
   s.globalAlpha=1;
   let textSize=small?10:12;
   s.font=textSize+'px Departure,monospace';s.textAlign='center';
   for(let x=6;x<W;x+=textSize*.88){
     let start=rand()*H*.48-H*.28,weight=rand()**1.5;
     for(let n=0;n<3;n++){
       const height=5+~~(rand()*39);
       for(let j=0;j<height;j++){
         const y=start+j*(textSize+3);
         if(y<0||y>H||rand()<.13)continue;
         const alpha=(.068+weight*(.081+rand()*.30))*Math.pow((j+3)/(height+3),1.2);
         s.globalAlpha=alpha;s.fillStyle=rand()>.21?'#42dca3':'#88fff3';
         s.fillText(letter(rand),x,y);
         if(rand()<.018&&y>area.y)texts.push({x,y,k:rand()*44,s:rand()*.8+.28})
       }
       start+=(height+3+rand()*24)*(textSize+3);
     }
   }
   s.globalAlpha=1;
   for(let i=0;i<W*H/5900;i++){
     const x=rand()*W,y=rand()*H;
     if(i%7===0){stroke(s,[{x:x-3,y},{x:x+3,y}],'#79cdb755');stroke(s,[{x,y:y-3},{x,y:y+3}],'#79cdb755')}
     else {s.fillStyle='#78ffdf4a';s.fillRect(x,y,1.38,1.38)}
     if(rand()>.26)sparks.push({x,y,s:.15+rand()*.5,r:rand()*TAU,z:rand()})
   }
   // Monochrome micro-grain, no texture downloads.
   const grain=document.createElement('canvas');grain.width=grain.height=240;
   const gg=grain.getContext('2d'),im=gg.createImageData(240,240);
   for(let i=0;i<im.data.length;i+=4){let a=rand()>.5?0:245;im.data[i]=im.data[i+1]=im.data[i+2]=a;im.data[i+3]=a===0?rand()*60:rand()*8}
   gg.putImageData(im,0,0);s.fillStyle=s.createPattern(grain,'repeat');s.fillRect(0,0,W,H);
   let shade=s.createLinearGradient(0,0,0,H);
   shade.addColorStop(0,'#030607fa');shade.addColorStop(area.y/H,'#0205054a');shade.addColorStop(.55,'#0104040d');shade.addColorStop(.86,'#01040535');shade.addColorStop(1,'#030607f5');
   s.fillStyle=shade;s.fillRect(0,0,W,H);s.restore()
 }
 // Split a sharp, hand-drawn contour into smaller fresh fracture faces.
 function geometry(o,i){
   const rand=rng(9051+i*7137),a=portals[i].contour.map(([x,y])=>({x:x*o.w,y:y*o.h})),v=[];
   const u=Math.min(o.w,o.h*1.5),d=clamp(u*.071,8,35);
   o.u=u;o.d=d;
   for(let n=0;n<a.length;n++){
     let start=a[n],end=a[(n+1)%a.length],t=.21+rand()*.57;
     v.push(start,radial(seg(start,end,t),.91+rand()*.18));
     if(rand()<.69)v.push(radial(seg(start,end,t+(1-t)*.39),.966+rand()*.104))
   }
   o.outer=v;
   o.bevel=v.map(p=>radial(p,.947+rand()*.047));
   o.inner=v.map((p,j)=>{
     let z=.816+.078*rand(),x=p.x*z,y=p.y*(z-.044);
     return {x:x+(W*.50-o.x)/W*d*.56,y:y+(H*.52-o.y)/H*d*.6-d*.18}
   });
   o.clip=o.inner.map(p=>radial(p,1.016));o.cracks=[];o.shards=[];
   o.gate=v.map((p,j)=>radial(p,1.4+rand()*.57));
   if(!mobile)for(let j=0;j<v.length;j++){
     let k=(j+1)%v.length,p=o.inner[j],q=o.inner[k],r=o.gate[j],t=o.gate[k];
     let angle=Math.atan2(p.y,p.x);
     for(const tri of [[p,q,t],[p,t,r]]){
       let center={x:(tri[0].x+tri[1].x+tri[2].x)/3,y:(tri[0].y+tri[1].y+tri[2].y)/3};
       let speed=.39+rand()*.91;
       o.shards.push({tri,center,dx:Math.cos(angle)*u*speed,dy:Math.sin(angle)*u*speed,dz:u*(rand()*.93-.16),rx:rand()*5-2.5,ry:rand()*5-2.5,rz:rand()*3-1.5,delay:rand()*.135,thick:2+rand()*d*.33,tint:rand()})
     }
   }
   function split(start,angle,len,width,depth){
     let segs=depth===0?4:6+~~(rand()*5),v=[start],a=angle;
     for(let n=0;n<segs;n++){
       let step=(.5+rand())*len/segs,dir=a+(rand()-.5)*(n%2===0?.73:1.55);
       let q={x:v[n].x+Math.cos(dir)*step,y:v[n].y+Math.sin(dir)*step};
       v.push(q);if(depth>0&&n>0&&n<segs-2&&rand()>.71)split(q,dir+(rand()>.5?1:-1)*(.33+rand()*.7),len*(.15+rand()*.36),width*.53,depth-1);
       a+=(rand()-.5)*.24
     }
     o.cracks.push({v,width,bright:rand()>.6,energy:rand()})
   }
   for(let j=0;j<v.length;j++){
     if(j%2&&(mobile||rand()<.62))continue;
     let p=radial(v[j],.96),a=Math.atan2(p.y,p.x)+(rand()-.5);
     const large=rand()>.73,len=(large?.25+rand()*.41:.036+rand()*.16)*u;
     split(p,a,len,(large?.13+rand()*.14:.018+rand()*.075)*d,large?2:1);
   }
   if(mobile)return;
   o.dust=Array.from({length:44},()=>{let p=v[~~(rand()*v.length)],a=Math.atan2(p.y,p.x)+(rand()-.5)*1.5;return {p,dx:Math.cos(a)*u*(.29+rand()),dy:Math.sin(a)*u*(.29+rand()),k:rand(),size:rand()*d*.19+.35}})
 }
 function fractures(o,i){
   const rand=rng(120148+i*35);
   s.save();s.translate(o.x,o.y);s.lineJoin='round';
   const {outer,inner,bevel,d,u}=o;
   light(s,0,0,u*.82,'#021518',.65);
   light(s,0,0,u*.68,'#000000',.91);
   for(const f of o.cracks){
     const n=f.v.length;
     const edge=f.v.map((p,j)=>({x:p.x+.3,y:p.y+f.width*.65*(1-j/n)+.3}));
     stroke(s,edge,f.bright?'#60af9b77':'#649f9952',.7);
     if(mobile){
       stroke(s,f.v,'#010304',Math.max(.45,f.width*.52));
       continue
     }
     for(let j=0;j<n-1;j++){
       const width=f.width*Math.pow(1-j/(n-1),1.32);
       stroke(s,[f.v[j],f.v[j+1]],'#010304',Math.max(.43,width));
       if(width>1.56)stroke(s,[f.v[j],f.v[j+1]],'#183837',width*.31)
     }
   }
   // Broken glass lip, beveled rock, deep inner reveal. Each face has its own normal.
   const rings=[outer.map(p=>radial(p,1.01+rand()*.14)),outer,bevel,inner];
   for(let pass=0;pass<3;pass++){
     let vs=rings[pass],next=rings[pass+1];
     for(let j=0;j<vs.length;j++){
       let k=(j+1)%vs.length,p=vs[j],q=vs[k],r=next[k],t=next[j];
       let dir=Math.atan2(q.y-p.y,q.x-p.x),l=(1+Math.sin(dir-.8))*.5,b=rand();
       const tone=(v,a=1)=>'rgba('+Math.round(v*.69)+','+Math.round(v*1.12)+','+Math.round(v*1.09)+','+a+')';
       if(pass===0){
         poly(s,[p,q,r,t],tone(9+15*b,.62));poly(s,[p,q,t],tone(12+rand()*24,.65));
         if(rand()>.55)stroke(s,[p,t],tone(52,.67),.65);
         if(rand()>.37)stroke(s,[t,r],tone(75+l*79,.73),.9);
       }else if(pass===1){
         poly(s,[p,q,r,t],tone(15+l*50+b*29));poly(s,[p,t,r],tone(24+l*66*rand()));
         stroke(s,[p,q],tone(53+(l+b)*69,.94),.9+rand()*.75);
         stroke(s,[q,r],'#04090b',.65);
       }else{
         poly(s,[p,q,r,t],'#021013');
         s.save();
         const grad=s.createLinearGradient((p.x+q.x)/2,(p.y+q.y)/2,(r.x+t.x)/2+.05,(r.y+t.y)/2+.1);
         grad.addColorStop(0,tone(6+l*13+b*14));
         grad.addColorStop(.57,tone(8+l*26*b));grad.addColorStop(1,'#010405');
         poly(s,[p,q,r,t],grad);
         poly(s,[p,r,t],tone(2+rand()*42,.45));
         for(let line=0;line<(mobile?1:3);line++){
           let f=.12+rand()*.78;
           stroke(s,[seg(p,q,f),seg(t,r,f)],tone(55,.27),.55)
         }
         s.globalAlpha=.08+l*.13;poly(s,[p,t,r],portals[i].hue);s.restore();
         stroke(s,[p,q],tone(30+l*85,.76),.9);
         if(rand()>.72)stroke(s,[p,seg(p,q,.28+rand()*.71)],'#9ffff0b0',.95)
       }
     }
   }
   for(let j=0;j<o.outer.length*(mobile ? .65 : 1.45);j++){
     const a=outer[~~(rand()*outer.length)],c=radial(a,1+rand()**1.5*.54),l=(.025+Math.pow(rand(),3)*.65)*d;
     s.save();s.translate(c.x,c.y);s.rotate(rand()*TAU);
     const p={x:-l*.59,y:-l*.2},q={x:l*.5,y:-l*.36},r={x:l*.31,y:l*.56};
     if(!mobile){s.shadowColor='#000d';s.shadowOffsetY=3;s.shadowBlur=3}
     poly(s,[p,q,r],rand()>.5?'#273f40':'#101d20');s.shadowColor='transparent';
     stroke(s,[p,q],rand()>.73?'#76c9ba99':'#4a696b9a',.67);s.restore();
   }
   s.globalCompositeOperation='destination-out';poly(s,o.inner,'#000');s.restore();
 }
 // The map gets a wider opening. Other openings share three rows in portrait
 // or surround the map in two rows on a sideways screen.
 const rows=[
   [.50,.133,.74,.236],[.255,.373,.435,.169],[.745,.615,.448,.17],
   [.255,.855,.435,.167],[.745,.373,.435,.17],[.255,.615,.411,.177],[.745,.855,.435,.167]
 ];
 const columns=[
   [.50,.214,.355,.39],[.156,.22,.236,.34],[.844,.22,.24,.34],
   [.375,.717,.209,.346],[.625,.717,.212,.346],[.127,.717,.192,.346],[.873,.717,.207,.346]
 ];
 function rebuild(){
   const w=wall.clientWidth,h=wall.clientHeight;
   if(!w||!h||flight)return;
   const compact=handheld.matches,tall=compact&&upright.matches;
   const box={x:field.offsetLeft,y:field.offsetTop,w:field.clientWidth,h:field.clientHeight};
   const ratio=Math.min(devicePixelRatio||1,compact?1.5:1.85,Math.sqrt((compact?1.15e6:4e6)/(w*h)));
   if(W===w&&H===h&&D===ratio&&mobile===compact&&small===tall&&
      Object.keys(box).every(k=>box[k]===area[k])){
     if(dirty)paint(performance.now());
     return
   }
   const switched=W!==undefined&&mobile!==compact;
   W=w;H=h;D=ratio;area=box;mobile=compact;small=tall;
   if(mobile)mx=my=px=py=0;
   refreshPictures();
   texture.width=surface.width=Math.round(W*D);texture.height=surface.height=Math.round(H*D);
   s.setTransform(D,0,0,D,0,0);sparks=[];threads=[];texts=[];
   material();
   holes=portals.map((p,i)=>{
     let [x,y,w,h]=mobile?(small?rows:columns)[i]:p.wide;
     const o={x:area.x+area.w*x,y:area.y+area.h*y,w:area.w*w,h:area.h*h,heat:0};
     if(mobile){
       o.w=Math.min(o.w,o.h*(i===0 ? 2.45 : 2.18));
       o.h=Math.min(o.h,o.w*(i===5 ? .96 : .88))
     }else{o.w=Math.min(o.w,o.h*(i===5?1.77:2.48));o.h=Math.min(o.h,o.w*(i===5?1.1:.91))}
     geometry(o,i);fractures(o,i);return o
   });
   positionButtons();
   if(switched&&!flight)rest();
   paint(performance.now());
   if(!mobile&&!raf&&!still.matches)raf=requestAnimationFrame(loop)
 }
 function drift(t){
   for(const a of sparks){
     const ph=t*a.s+a.r,m=.53+.46*Math.cos(ph*2.6);
     const x=a.x+Math.sin(ph)*9+px*a.z*6,y=a.y-((ph*6)%48)+py*a.z*6;
     c.globalAlpha=m*.76;c.fillStyle='#8effdd';c.fillRect(x,y,.76+a.z,.76+a.z);
     if(a.z>.88)light(c,x,y,4,'#37f1c1',.47);
   }
   c.globalAlpha=1;
   c.font=(small?'10':'12')+'px Departure,monospace';
   c.fillStyle='#65edb6';c.textAlign='center';
   for(const a of texts){
     let ph=t*a.s+a.k;
     c.globalAlpha=Math.max(0,Math.sin(ph))**3*.44;
     if(c.globalAlpha>.02)c.fillText(alphabet[Math.floor(ph*2)%alphabet.length],a.x,a.y+Math.floor((ph%3)*1.9)*14)
   }
   c.globalAlpha=1;
   for(const a of threads){
     let p=(a.k+t*a.s)%1;if(p>.49)continue;
     let n=~~(p*6),v=seg(a.v[n],a.v[n+1],p*6-n);
     stroke(c,[v,seg(v,a.v[n+1],.25)],'#6adebd46',.8);c.fillStyle='#7bfcd7a1';c.fillRect(v.x,v.y,1.3,1.3);
   }
 }
 function crop(o,i){
   const p=portals[i].crop,im=pictures[i],ratio=im.naturalWidth/im.naturalHeight||16/9;
   let w=Math.max(o.w*.93/p[2],o.h*.98*ratio)*(1+.045*o.heat),h=w/ratio;
   let x=clamp(-w*p[0]+px*o.d*.35,o.w*.47-w,-o.w*.47),
       y=clamp(-h*p[1]+py*o.d*.32,o.h*.47-h,-o.h*.47);
   return {x,y,w,h}
 }
 function picture(g,i,b){
   const im=pictures[i];if(im.naturalWidth){g.drawImage(im,b.x,b.y,b.w,b.h)}else{
     g.fillStyle='#0a1f21';g.fillRect(b.x,b.y,b.w,b.h)
   }
 }
 function aperture(o,i){
   c.save();c.translate(o.x,o.y);path(c,o.clip);c.clip();const b=crop(o,i);
   picture(c,i,b);
   const v=c.createRadialGradient(0,0,o.u*.15,0,0,o.u*.59);
   v.addColorStop(0,'#00000000');v.addColorStop(1,'#00070b91');c.fillStyle=v;c.fillRect(-o.w,-o.h,2*o.w,2*o.h);
   c.globalAlpha=(1-o.heat)*.133;c.fillStyle='#001313';c.fillRect(-o.w,-o.h,2*o.w,2*o.h);c.globalAlpha=1;
   c.shadowColor='#000';c.shadowBlur=o.d*.83*D;c.shadowOffsetY=o.d*.39*D;
   c.strokeStyle='#00090bd9';path(c,o.inner);c.lineWidth=o.d*.38;c.stroke();
   c.shadowColor='transparent';c.restore()
 }
 function glow(o,i,l,t){
   if(l<.01)return;
   c.save();c.translate(o.x,o.y);
   for(let k=0;k<o.cracks.length;k++){
     const f=o.cracks[k];if(f.width<1.6||f.energy<.15)continue;
     const n=Math.max(2,Math.ceil(f.v.length*clamp(l*1.3)));
     c.globalAlpha=clamp(l)*(.17+.49*f.energy)*(.88+.12*Math.cos(t*2+k));
     c.shadowColor='#30ffd3';c.shadowBlur=5;stroke(c,f.v.slice(0,n),'#65f7cc',.89);
   }
   c.globalAlpha=l*.36;path(c,o.bevel);c.lineWidth=1.16;c.strokeStyle='#95ffdb';c.shadowBlur=6;c.shadowColor='#52f8cf';c.stroke();c.restore()
 }
 // Texture a projected triangle with the exact piece of the original wall.
 function mapTriangle(a,b,e,A,B,E,o){
   let u=b.x-a.x,v=b.y-a.y,r=e.x-a.x,t=e.y-a.y,det=u*t-r*v;
   if(Math.abs(det)<.01)return;
   let f=(B.x-A.x),j=(B.y-A.y),k=(E.x-A.x),m=(E.y-A.y);
   let q=(f*t-k*v)/det,h=(j*t-m*v)/det,n=(k*u-f*r)/det,l=(m*u-j*r)/det;
   c.save();path(c,[A,B,E]);c.clip();
   c.transform(q,h,n,l,A.x-q*(a.x+o.x)-n*(a.y+o.y),A.y-h*(a.x+o.x)-l*(a.y+o.y));
   const x=o.x+Math.min(a.x,b.x,e.x)-1,y=o.y+Math.min(a.y,b.y,e.y)-1;
   const w=o.x+Math.max(a.x,b.x,e.x)-x+1,h0=o.y+Math.max(a.y,b.y,e.y)-y+1;
   c.drawImage(texture,x*D,y*D,w*D,h0*D,x,y,w,h0);c.restore();
 }
 // True rotating triangular prisms: vary spin, thickness, depth, and launch time.
 function fragments(o,time){
   const pieces=[];
   for(const f of o.shards){
     const p=clamp((time-f.delay)/.83),k=p*p*.81+p*.19;
     const cos=Math.cos,sin=Math.sin,ax=f.rx*k,ay=f.ry*k,az=f.rz*k;
     const x0=f.center.x+f.dx*k,y0=f.center.y+f.dy*k+o.u*k*k*.26,z0=k*f.dz;
     function project(a,z){
       let x=a.x-f.center.x,y=a.y-f.center.y;
       let h=y*cos(ax)-z*sin(ax),d=y*sin(ax)+z*cos(ax);
       let w=x*cos(ay)+d*sin(ay),dep=d*cos(ay)-x*sin(ay)+z0;
       const sc=1/clamp(1-dep/(1.23*o.u),.3,2);
       return {x:(x0+w*cos(az)-h*sin(az))*sc,y:(y0+w*sin(az)+h*cos(az))*sc,z:dep};
     }
     let v=f.tri.map(a=>project(a,0)),back=f.tri.map(a=>project(a,-f.thick));
     pieces.push({v,back,f,z:z0,p});
   }
   pieces.sort((a,b)=>a.z-b.z);
   for(let {v,back,f,p} of pieces){
     const [a,b,d]=v;
     const front=(b.x-a.x)*(d.y-a.y)-(b.y-a.y)*(d.x-a.x);
     for(let j=0;j<3;j++){
       const k=(j+1)%3;
       poly(c,[back[j],back[k],v[k],v[j]],j===1?'#395d5b':'#0a1c1e');
     }
     const flip=((f.tri[1].x-f.tri[0].x)*(f.tri[2].y-f.tri[0].y)-(f.tri[1].y-f.tri[0].y)*(f.tri[2].x-f.tri[0].x))*front<0;
     if(flip)poly(c,v,'#0e2529');
     else{
       mapTriangle(...f.tri,...v,o);
       if(f.tint>.6)poly(c,v,'rgba(136,226,210,'+(.34*Math.sin(p*3.14))+')')
     }
     stroke(c,[a,b],f.tint>.61?'#aaffe383':'#0206089c',.85)
   }
   for(let q of o.dust){
     let p=clamp((time-q.k*.16)*1.32),x=q.p.x+q.dx*p,y=q.p.y+q.dy*p+o.u*p*p*.22;
     c.save();c.translate(x,y);c.rotate(p*q.k*15);let r=q.size;
     poly(c,[{x:-r,y:-r*.45},{x:r*1.5,y:0},{x:r*.7,y:r}],q.k>.72?'#9bffe3':'#365c59');c.restore()
   }
 }
 // Once the camera crosses the wall, track the screenshot in screen space.
 // The last frame coincides with the photo in the article, in both directions.
 function landing(p){
   const to=flight.target,end=ease(p,.59,1);
   const w=Math.max(W,H*16/9)*lerp(1.36,1.08,ease(p,.47,.68));
   return {x:lerp((W-w)*.5,to.x,end),y:lerp((H-w*9/16)*.5,to.y,end),
     w:lerp(w,to.width,end),h:lerp(w*9/16,to.height,end)};
 }
 function travel(o,i,p,t){
   glow(o,i,1-ease(p,.15,.44),t);
   if(p<.19){
     c.save();c.translate(o.x,o.y);const b=ease(p,.01,.17);
     for(let j=0;j<o.outer.length;j+=2){
       const a=o.outer[j],r=o.gate[j];
       c.globalAlpha=Math.sin(p/.19*Math.PI)*.82;c.shadowColor='#5affc6';c.shadowBlur=7;
       stroke(c,[a,seg(a,o.gate[(j+1)%o.gate.length],.37*b),seg(a,r,b)],'#c7fff2',1.25)
     }c.restore()
   }
   if(p<=.135)return;
   const f=clamp((p-.135)/.525),growth=ease(p,.15,.55);
   c.save();c.translate(o.x,o.y);
   path(c,o.gate.map(q=>radial(q,.999+growth*1.2)));c.clip();
   const b=crop(o,i),dest=landing(p),mix=ease(p,.148,.49);
   const mat=c.getTransform(),z=Math.hypot(mat.a,mat.b)/D,rot=Math.atan2(mat.b,mat.a)*(1-mix);
   const center=mat.transformPoint({x:b.x+b.w*.5,y:b.y+b.h*.5});
   const w=lerp(b.w*z,dest.w,mix),h=lerp(b.h*z,dest.h,mix);
   c.setTransform(D,0,0,D,0,0);
   c.fillStyle='#030808';c.fillRect(0,0,W,H);
   c.translate(lerp(center.x/D,dest.x+dest.w*.5,mix),lerp(center.y/D,dest.y+dest.h*.5,mix));
   c.rotate(rot);picture(c,i,{x:-w*.5,y:-h*.5,w,h});
   c.restore();
   if(p<.645){c.save();c.translate(o.x,o.y);c.globalAlpha=1-ease(p,.49,.645);fragments(o,f);c.restore()}
 }
 function paint(ts){
   dirty=false;
   const t=still.matches?0:ts/1000,p=flight?.p||0,i=flight?.i??-1,o=holes[i];
   c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);
   if(o&&p<.69){c.fillStyle='#040909';c.fillRect(0,0,W,H)}
   c.save();
   if(o){
     const focus=ease(p,.035,.61),zoom=ease(p,.115,.785);
     const angle=(o.x>W/2?-1:1)*.056*Math.sin(zoom*Math.PI);
     const quake=Math.sin(38*p)*Math.sin(83*p)*Math.sin(Math.PI*clamp(p/.33))*4;
     const a=Math.abs(Math.sin(angle)),b=Math.abs(Math.cos(angle)),q=Math.abs(quake);
     const vw=(W*b+H*a)*.5+q*1.4,vh=(H*b+W*a)*.5+q*1.4;
     const scale=Math.max(2*vw/W,2*vh/H,Math.pow(Math.max(4.5,W/o.w*1.25,H/o.h*1.42),zoom));
     const cx=clamp(lerp(W/2,o.x,focus),vw/scale,W-vw/scale);
     const cy=clamp(lerp(H/2,o.y,focus),vh/scale,H-vh/scale);
     c.translate(W/2+quake,H/2-quake*.62);c.rotate(angle);
     c.scale(scale,scale);c.translate(-cx,-cy);
   }
   if(p<.67){
     c.drawImage(texture,0,0,W,H);drift(t);
     for(let k=0;k<holes.length;k++){
       const h=holes[k];
       if(!o&&!mobile)h.heat=still.matches?+(active===k):lerp(h.heat,+(active===k),.175);
       aperture(h,k);if(h.heat>.01)glow(h,k,h.heat,t)
     }
     if(o)travel(o,i,p,t);
   }
   c.restore();
   if(o&&p>.50){
     const blend=ease(p,.50,.66),b=landing(p);
     c.save();c.globalAlpha=blend*(1-ease(p,.71,.99));
     if(p>.66){c.fillStyle='#040909';c.fillRect(0,0,W,H)}
     c.restore();c.save();c.globalAlpha=blend*(1-ease(p,.95,1));picture(c,i,b);c.restore()
   }
 }
 function loop(now){
   if(!visible||mobile){raf=0;return}
   if(flight){
     const f=flight;let u=clamp((now-f.start)/f.ms);
     f.p=f.reverse?1-u:u;paint(now);
     if(u>=1){
       flight=null;
       if(f.reverse&&(W!==wall.clientWidth||H!==wall.clientHeight))rebuild();
       f.done()
     }
   }else if(!still.matches&&!document.hidden&&now-last>34){
     last=now;px=lerp(px,mx,.09);py=lerp(py,my,.09);paint(now)
   }
   raf=visible&&(!still.matches||flight)?requestAnimationFrame(loop):0;
 }
 function positionButtons(){
   const buttons=field.children;
   if(!buttons.length)return;
   holes.forEach((o,i)=>{
     const b=buttons[i];
     if(mobile){
       const w=area.w*(small ? (i ? .48 : .82) : (i ? .245 : .40));
       const h=Math.min(o.h+25,area.h*(small ? (i ? .24 : .275) : .49));
       const left=clamp(o.x-area.x-w/2,0,area.w-w);
       const top=clamp(o.y-area.y-o.h/2,0,area.h-h);
       b.style.cssText='left:'+left+'px;top:'+top+'px;width:'+w+'px;height:'+h+'px;--hue:'+portals[i].hue;
       return
     }
     b.style.cssText='left:'+(o.x-area.x-o.w*.51)+'px;top:'+(o.y-area.y-o.h*.51)+'px;width:'+o.w*1.02+'px;height:'+o.h*1.02+'px';
     b.style.clipPath='polygon('+portals[i].contour.map(([x,y])=>(50+x*103)+'% '+(50+y*103)+'%').join(',')+')';
   });
   if(!mobile&&active>=0)positionHint(active);
 }
 // Try nearby positions first. Penalize overlap with other clickable windows,
 // keeping the path from the opening to the label as short as possible.
 function placeLabel(o,w,h,x0,y0,min,max){
   let best=Infinity,chosen;
   const check=(left,top)=>{
     const x=clamp(left,22,W-w-22),y=clamp(top,min,max);
     let cost=Math.hypot(x-x0,y-y0)*.24;
     for(const a of holes){
       const dx=Math.max(0,Math.min(x+w,a.x+a.w*.435)-Math.max(x,a.x-a.w*.435));
       const dy=Math.max(0,Math.min(y+h,a.y+a.h*.406)-Math.max(y,a.y-a.h*.406));
       cost+=dx*dy/(w*h)*(a===o?3200:780)
     }
     if(cost<best){best=cost;chosen={x,y}}
   };
   check(x0,y0);
   if(best>0)for(let k=-4;k<=4;k++){
     for(const dir of [-1,1]){
       check(o.x+dir*(o.w*.52+24)-(dir<0?w:0),o.y-h*.55+k*h*.4);
       check(o.x-w*.5+k*w*.26,o.y+dir*(o.h*.52+20)-(dir<0?h:0));
     }
   }
   return chosen
 }
 function positionHint(i){
   const o=holes[i];if(!o||!visible||flight)return;
   const hint=document.querySelector('#readout'),wire=document.querySelector('#trace');
   let w=hint.offsetWidth,h=hint.offsetHeight,x,y,anchor,l,r;
   const min=area.y+3,max=area.y+area.h-h;
   const side=o.x>W*.56?-1:1;
   w=hint.offsetWidth;h=hint.offsetHeight;
   x=side>0?o.x+o.w*.52+W*.025:o.x-o.w*.52-W*.025-w;
   x=clamp(x,22,W-w-22);y=clamp(o.y-h*.55+(i===0?0:i===4?8:-10),min,max);
   ({x,y}=placeLabel(o,w,h,x,y,min,max));
   const dx=x+w*.5-o.x,dy=y+h*.5-o.y;
   if(Math.abs(dx)>w*.5+o.w*.24){
     const dir=Math.sign(dx);
     r={x:o.x+dir*o.w*.226,y:o.y+clamp(.075+dy/o.h*.18,-.18,.18)*o.h};
     anchor={x:dir===1?x:x+w,y:dy< -h*.65?y+h-22:y+22};
     l={x:r.x+dir*Math.min(Math.abs(anchor.y-r.y),Math.abs(anchor.x-r.x)*.65),y:anchor.y}
   }else{
     const dir=Math.sign(dy);
     r={x:o.x+clamp(dx*.45,-o.w*.20,o.w*.20),y:o.y+dir*o.h*.205};
     anchor={x:clamp(r.x+Math.sign(dx)*24,x+18,x+w-18),y:dir>0?y:y+h};
     l={x:anchor.x,y:r.y+dir*Math.min(Math.abs(anchor.x-r.x),Math.abs(anchor.y-r.y)*.68)}
   }
   hint.style.left=x+'px';hint.style.top=y+'px';
   wire.querySelector('path').setAttribute('d','M'+r.x+' '+r.y+' L'+l.x+' '+l.y+' L'+anchor.x+' '+anchor.y);
   wire.querySelectorAll('circle').forEach(el=>{el.setAttribute('cx',r.x);el.setAttribute('cy',r.y)});
 }
 function select(i,force=false){
   if(flight||(!force&&active===i))return;
   active=mobile?-1:i;
   const hint=document.querySelector('#readout'),wire=document.querySelector('#trace');
   if(active<0){hint.classList.remove('on');wire.classList.remove('on');hint.setAttribute('aria-hidden','true');hint.tabIndex=-1;if(still.matches&&!mobile)paint(0);return}
   hint.setAttribute('aria-hidden','false');hint.tabIndex=0;
   hint.toggleAttribute('data-long',mods[i].name.length>16);
   hint.children[0].innerHTML=mods[i].name.replace('MultiblockVisualizer','Multiblock<wbr>Visualizer');
   hint.children[1].textContent=modHint(i);
   positionHint(i);wire.classList.add('on');hint.classList.add('on');
   if(!still.matches&&!document.body.classList.contains('immersed')){
     const p=wire.querySelector('path'),len=p.getTotalLength();p.style.strokeDasharray=len+'';
     p.animate([{strokeDashoffset:len},{strokeDashoffset:0}],{duration:225,easing:'ease-out'});
     hint.getAnimations().forEach(a=>a.cancel());
     hint.animate([{opacity:0,translate:'0 5px'},{opacity:1,translate:'0 0'}],{duration:210,delay:95,fill:'backwards'});
   }else paint(0)
 }
 function init(open){
   field.innerHTML=mods.map((m,i)=>'<button aria-keyshortcuts="'+(i+1)+'" type="button" aria-label="'+m.name+' · '+modHint(i)+'"><span>'+m.name.replace('MultiblockVisualizer','Multiblock<wbr>Visualizer')+'</span></button>').join('');
   function hover(i){if(!mobile){clearTimeout(hold);select(i)}}
   function reset(){clearTimeout(hold);hold=setTimeout(()=>{if(visible&&!flight&&!field.contains(document.activeElement))rest()},440)}
   [...field.children].forEach((b,i)=>{
     b.onpointermove=e=>{if(e.pointerType!=='touch')hover(i)};
     b.onpointerleave=e=>{if(!mobile&&e.pointerType!=='touch')reset()};
     b.onfocus=()=>{if(b.matches(':focus-visible'))hover(i)};
     b.onclick=()=>open(i);
     b.onkeydown=e=>{
       if(['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(e.key)){
         e.preventDefault();field.children[(i+(['ArrowRight','ArrowDown'].includes(e.key)?1:6))%7].focus()
       }
     }
   });
   const tip=document.querySelector('#readout');tip.onpointerenter=()=>clearTimeout(hold);tip.onpointerleave=e=>{if(!mobile&&e.pointerType!=='touch')reset()};tip.onclick=()=>open(active);
   wall.addEventListener('pointerdown',e=>{if(!e.target.closest('button,a')&&!flight)rest()});
   wall.addEventListener('pointermove',e=>{if(!mobile){mx=e.clientX/W*2-1;my=e.clientY/H*2-1}},{passive:true});
   const resize=new ResizeObserver(()=>{if(visible&&!flight&&wall.clientWidth>0)rebuild()});resize.observe(wall);resize.observe(field);
   still.addEventListener('change',()=>{if(visible&&!flight&&!mobile){paint(0);if(!raf)raf=requestAnimationFrame(loop)}})
 }
 function rest(force=false){
   clearTimeout(hold);select(mobile?-1:0,force)
 }
 function show(i=-1){
   wall.hidden=false;visible=true;active=i;rebuild();
   if(i<0)rest(true);else select(i,true);
   if(!mobile&&!raf&&!still.matches)raf=requestAnimationFrame(loop)
 }
 function hide(){visible=false;clearTimeout(hold);wall.hidden=true;cancelAnimationFrame(raf);raf=0}
 // Slice the *existing* rendered rim once. The browser then composites a
 // handful of small textured chips and the camera using transforms only.
 // The original surface stays untouched for the trip back.
 function chip(o,inner,outer){
   const points=inner.concat(outer.slice().reverse());
   const x=points.map(p=>p.x),y=points.map(p=>p.y);
   const left=Math.floor(Math.min(...x))-2,top=Math.floor(Math.min(...y))-2;
   const w=Math.ceil(Math.max(...x))-left+2,h=Math.ceil(Math.max(...y))-top+2;
   const tile=document.createElement('canvas'),g=tile.getContext('2d');
   tile.width=w;tile.height=h;
   tile.style.cssText='left:'+(o.x+left)+'px;top:'+(o.y+top)+'px';
   g.translate(-left,-top);g.save();path(g,points);g.clip();
   g.drawImage(texture,(o.x+left)*D,(o.y+top)*D,w*D,h*D,left,top,w,h);
   g.restore();
   stroke(g,inner,'#285451',3);
   stroke(g,inner,'#abffe7da',1.15);
   stroke(g,[inner[0],outer[0]],'#a1ffe082',.9);
   return tile
 }
 async function mobileFlight(i,reverse,target){
   const o=holes[i],b=crop(o,i),rand=rng(2591+i*3),slab=$('#slab');
   const shell=document.createElement('canvas'),photo=new Image(),animations=[];
   const timing={duration:reverse?950:1040,direction:reverse?'reverse':'normal',fill:'both'};
   const play=(el,frames)=>animations.push(el.animate(frames,timing));
   const translate=(x,y)=>'translate3d('+x+'px,'+y+'px,0)';
   const dx=W/2-o.x,dy=H/2-o.y,angle=dx>0?2.4:-2.4;
   const move=(focus,z,deg)=>translate(dx*focus,dy*focus)+' rotate('+deg+'deg) scale('+z+')';
   const curve='cubic-bezier(.27,.01,.57,1)';
   const approach=[
     {offset:0,transform:move(0,1,0),easing:'ease-in'},
     {offset:.14,transform:move(.024,1.05,0),easing:'ease-in'},
     {offset:.46,transform:move(.68,1.64,angle),easing:'ease-out'}
   ];
   flight={mobile:true};
   try{
     const gate=o.outer.map(p=>radial(p,1.13+rand()*.21));
     shell.width=surface.width;shell.height=surface.height;
     const g=shell.getContext('2d');
     g.drawImage(surface,0,0);g.setTransform(D,0,0,D,o.x*D,o.y*D);
     g.globalCompositeOperation='destination-out';poly(g,gate,'#000');
     g.globalCompositeOperation='source-over';stroke(g,gate.concat(gate[0]),portals[i].hue+'88',.7);
     shell.className='shell';slab.append(shell);
     surface.style.visibility='hidden';
     slab.style.transformOrigin=o.x+'px '+o.y+'px';
     // Match the exact crop in the opening, then land on the gallery's image.
     photo.className='passage';photo.alt='';photo.src=cover(portals[i].image);
     photo.style.cssText='left:'+(o.x+b.x)+'px;top:'+(o.y+b.y)+'px;width:'+b.w+'px;height:'+b.h+'px;transform-origin:'+(-b.x)+'px '+(-b.y)+'px';
     wall.insertBefore(photo,slab);
     const z=target.width/b.w;
     const end=translate(target.left-o.x-b.x*z,target.top-o.y-b.y*z)+' rotate(0deg) scale('+z+')';
     play(photo,[...approach.slice(0,2),{...approach[2],opacity:1,easing:'cubic-bezier(.16,.68,.2,1)'},
       {offset:.86,transform:end,opacity:1},{offset:1,transform:end,opacity:0}]);
     play(slab,[...approach,{offset:.61,transform:move(.94,2.52,angle*.55),opacity:1},
       {offset:.83,transform:move(1,4.2,0),opacity:0},{offset:1,transform:move(1,4.2,0),opacity:0}]);
     const inner=o.inner.concat(o.inner[0]),outer=gate.concat(gate[0]);
     for(let j=0;j<gate.length;j+=4){
       const rim=inner.slice(j,j+5),tile=chip(o,rim,outer.slice(j,j+5));
       slab.append(tile);
       const p=rim[Math.floor(rim.length/2)],d=.88+rand()*1.25,delay=.08+rand()*.14;
       const spin=' rotateX('+(rand()*250-125)+'deg) rotateY('+(rand()*260-130)+'deg) rotateZ('+(rand()*130-65)+'deg)';
       const out=translate(p.x*d,p.y*d)+' perspective(280px)'+spin+' scale('+(1+rand()*.72)+')';
       play(tile,[{offset:delay,transform:'none',opacity:1,easing:curve},
         {offset:.60,transform:out,opacity:.94},{offset:.71,transform:out,opacity:0}])
     }
     await Promise.all(animations.map(a=>a.finished))
   }catch(error){
     // Orientation changes and page suspension can cancel compositor layers.
     if(error.name!=='AbortError')console.warn('Fracture transition',error)
   }finally{
     animations.forEach(a=>a.cancel());photo.remove();slab.replaceChildren(surface);
     surface.style.visibility='';slab.style.transformOrigin='';flight=null;
     if(reverse)rebuild()
   }
 }
 function fly(i,reverse,target){
   if(still.matches)return Promise.resolve();
   if(mobile)return mobileFlight(i,reverse,target);
   return new Promise(done=>{
     flight={i,reverse,target,p:reverse?1:0,ms:reverse?950:1390,start:performance.now(),done};
     paint(flight.start);if(!raf)raf=requestAnimationFrame(loop)
   })
 }
 return {init,show,hide,fly,select,rest,refreshPictures,get selected(){return active}}
})();
