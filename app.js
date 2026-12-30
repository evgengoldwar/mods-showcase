'use strict';
const detail=$('#detail'),wall=$('#wall');
// Only the page and gallery rewind faster. The camera has its own timing.
const REWIND_RATE=2;
detail.style.setProperty('--rewind-rate',REWIND_RATE);
const repo=m=>'https://github.com/evgengoldwar/'+(m.repo||m.name);
const selected=()=>localizedMods()[mod];
let mod=-1,view='wall',moving=false,changedDuringFlight=false,rememberFrame;
function route(){
 const [slug,p='gallery',key]=location.hash.slice(1).split('/');
 const i=mods.findIndex(m=>m.id===slug);
 return {i,p:['gallery','overview','features','install','extra'].includes(p)?p:'gallery',key}
}
function address(place,key){
 return '#'+selected().id+(place==='gallery'&&!key?'':'/'+place)+(key?'/'+key:'')
}
function goToSection(name,smooth=true,update=true){
 const dest=document.getElementById(name);
 if(!dest||dest.hidden)return;
 if(update)history.replaceState(null,'',address(name));
 dest.scrollIntoView({block:'start',behavior:smooth?motion():'instant'});
 dest.setAttribute('tabindex','-1');dest.focus({preventScroll:true})
}
function intercept(link,go){
 link.onclick=e=>{if(e.ctrlKey||e.shiftKey||e.metaKey||e.altKey||e.button!==0)return;e.preventDefault();go()}
}
function render(i){
 mod=i;
 const m=selected(),r=releases[m.repo||m.name],p=portals[i];
 document.title=m.name+' · EvgenWarGold';
 detail.style.setProperty('--a',p.hue);
 gallery.build(m,i);
 $('#tagline').innerHTML=pixel(i)+'<span>'+m.label+' &nbsp;/&nbsp; 1.7.10</span>';
 $('#name').innerHTML=m.name.replace('MultiblockVisualizer','Multiblock<br>Visualizer');
 detail.style.setProperty('--head',Math.min(7.7,60/Math.min(m.name.length,i===4?10:16))+'vw');
 detail.style.setProperty('--cap',Math.min(138,1060/(i===4?10:m.name.length))+'px');
 $('#lead').textContent=m.intro;
 $('#req').textContent=m.install;
 $('#jar').href=r[1];$('#jar').textContent=t('jar')+' · '+r[0];
 $('#release').href=r[2];$('#repo').href=repo(m);
 $('#jump').href=address('overview');$('#install-jump').href=address('install');
 $$('.current').forEach(el=>el.textContent=m.name);
 $('#story-title').textContent=m.title;
 $('#disclosure').textContent=m.note||'';
 const chapters=$('#chapters');chapters.replaceChildren();
 m.chapters.forEach(([title,desc,frames],ch)=>{
  const box=document.createElement('div');box.className='topic';
  const h3=document.createElement('h3'),copy=document.createElement('p'),a=document.createElement('a');
  const k=gallery.frames.findIndex(f=>f.ch===ch&&f.fr===0),f=gallery.frames[k];
  h3.textContent=title;copy.textContent=desc;
  a.href=address('gallery',f.key);a.setAttribute('aria-label',t('screenshots')+' · '+title);
  const thumb=new Image();thumb.decoding='async';thumb.alt=f.caption;thumb.src=previewSrc(f.id);
  a.append(thumb);a.insertAdjacentHTML('beforeend',icon('expand'));
  intercept(a,()=>{gallery.seek(k,'instant');$('#stage').focus({preventScroll:true})});
  box.append(h3,a,copy);chapters.append(box)
 });
 setupExtra(m);
 $('#keys').replaceChildren();
 m.keys.forEach(([binding,desc])=>{
  const row=document.createElement('div'),key=document.createElement('dt'),description=document.createElement('dd');
  key.textContent=binding;description.textContent=desc;row.append(key,description);$('#keys').append(row)
 });
 $('#hint').textContent=i===6?t('aeHint'):t('keyHint')+([3,5].includes(i)?' '+t('binding'):'');
 const reference=document.createElement('a'),note=document.createElement('span');
 reference.href=repo(m)+'/tree/'+m.sha;reference.target='_blank';reference.rel='noopener';
 reference.textContent=t('review')+' · '+m.branch+' / '+m.sha.slice(0,8);note.textContent=t('disclaimer');
 $('#source').replaceChildren(reference,note);
 buildFeatures(m)
}
function buildFeatures(m){
 const groups=$('#groups'),button=$('#toggle-groups');
 groups.replaceChildren();
 const add=(parent,name,txt)=>{const a=document.createElement(name);if(txt)a.textContent=txt;parent.append(a);return a};
 const items=localizedFeatures()[m.id].map(([label,entries],index)=>{
   const block=add(groups,'details'),head=add(block,'summary');
   add(head,'span',label);
   add(head,'small',String(entries.length));
   const dl=add(block,'dl');
   entries.forEach(([key,text])=>{
     const row=add(dl,'div');add(row,'dt',key);add(row,'dd',text)
   });
   block.open=index===0;
   block.ontoggle=()=>{
     if(!block.isConnected)return;
     syncButton();
     if(block.open)animate(dl,[{opacity:.3,transform:'translateY(-7px)'},{opacity:1,transform:'none'}],280)
   };
   return block
 });
 function expanded(){return items.every(block=>block.open)}
 function syncButton(){button.textContent=t(expanded()?'collapse':'expand')}
 button.onclick=()=>{
  const open=!expanded();
  items.forEach(block=>block.open=open);
  syncButton()
 };
 syncButton()
}
function setupExtra(m){
 const el=$('#extra');el.hidden=!m.compare&&!m.examples;el.innerHTML='';
 if(m.compare){
  const [a,b,l,r,title]=m.compare;
  el.innerHTML='<div class="pair"><h2>'+title+'</h2><div class="compare-hint"><span>'+t('drag')+' <code>F8</code></span><button id="reset">'+t('center')+'</button></div><div class="split"><img loading="lazy" alt="'+r+'" src="'+pic(b)+'"><img loading="lazy" alt="'+l+'" src="'+pic(a)+'"><span class="badge">'+l+'</span><span class="badge b">'+r+'</span><span class="handle"></span><input aria-label="'+t('compare')+' · '+l+' / '+r+'" type="range" min="0" max="100" step="0.1" value="50"></div></div>';
  const input=$('.split input');const move=()=>{input.parentNode.style.setProperty('--pos',input.value+'%');input.setAttribute('aria-valuetext',l+' '+Math.round(input.value)+'%, '+r+' '+Math.round(100-input.value)+'%')};
  input.oninput=()=>{input.dataset.running='';move()};move();
  input.slide=function(to){
   const v=+input.value,begin=performance.now(),token=String(begin);input.dataset.running=token;
   function step(now){if(token!==input.dataset.running||!input.isConnected)return;let p=calm.matches?1:Math.min(1,Math.max(0,(now-begin)/470));input.value=v+(to-v)*p*p*(3-2*p);move();if(p<1)requestAnimationFrame(step)}
   requestAnimationFrame(step)
  };$('#reset').onclick=()=>input.slide(50);
 }else if(m.examples){
  el.innerHTML='<h2>'+t('templates')+'</h2><div class="examples"></div>';
  m.examples.forEach(s=>{const row=document.createElement('div');row.innerHTML='<code></code><button>'+t('copy')+'</button>';row.firstChild.textContent=s;
   const b=row.lastChild;b.onclick=async()=>{try{await navigator.clipboard.writeText(s);b.textContent=t('copied')}catch{const sel=getSelection(),range=document.createRange();range.selectNodeContents(row.firstChild);sel.removeAllRanges();sel.addRange(range);b.textContent=document.execCommand('copy')?t('copied'):'[ Ctrl + C ]'}setTimeout(()=>b.textContent=t('copy'),1800)};
   $('.examples').append(row)
  })
 }
}

function runFor(ms,draw){
 return new Promise(resolve=>{
  let start;
  function tick(now){
   if(start===undefined)start=now;
   const progress=calm.matches?1:clamp((now-start)/ms);
   draw(progress);
   if(progress===1)resolve();else requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
 })
}
function scrollInstant(y){window.scrollTo({top:y,behavior:'instant'})}
async function rewind(){
 const start=Math.max(0,window.scrollY);
 if(!calm.matches&&start>3){
  detail.classList.add('rewinding');
  gallery.position(start,'instant');const ready=gallery.prepareReverse();
  const landing=gallery.end;
  if(start>landing){
   const length=start-landing;
   await runFor(clamp(350+length/7,400,1070)/REWIND_RATE,p=>{
    const f=p*p*(2-p);scrollInstant(lerp(start,landing,f))
   })
  }
  const n=gallery.at;
  if(n>0){
   await Promise.race([ready,new Promise(resolve=>setTimeout(resolve,300/REWIND_RATE))]);
   // Follow elapsed time so a throttled tab cannot stretch the rewind.
   await runFor(clamp(n*67+112,310,1680)/REWIND_RATE,p=>{
    const step=Math.round(n*(1-p)*(.95+.05*(1-p)));
    if(step!==gallery.at)gallery.reverseTo(step)
   })
  }
  detail.classList.remove('rewinding')
 }
 gallery.seek(0,'instant',false);
 await gallery.ready(REWIND_RATE)
}
function finishHome(){
 document.title=t('home');detail.hidden=true;detail.inert=true;wall.inert=false;
 view='wall';moving=false;gallery.dispose()
}
function showPart(p,key){
 if(p==='gallery'){
  gallery.seek(gallery.frameFor(key),'instant',false);$('#stage').focus({preventScroll:true})
 }else{
  const section=$('#'+p);if(!section||section.hidden)return;
  gallery.seek(gallery.frames.length-1,'instant',false);
  goToSection(p,false,false)
 }
}
async function openMod(i,p='gallery',key,write=true){
 if(moving||i<0||i>=mods.length)return;
 moving=true;clearTimeout(rememberFrame);gallery.close();
 const fromWall=view==='wall';
 if(fromWall){
  wallScene.select(i);wall.inert=true;
  document.body.classList.add('immersed')
 }
 detail.inert=true;detail.hidden=false;scrollInstant(0);render(i);
 if(write)history.pushState(null,'',address(p,key));
 if(fromWall){
  await gallery.ready();
  await wallScene.fly(i,false,gallery.target());
  wallScene.hide();document.body.classList.remove('immersed')
 }else animate($('#stage'),[{opacity:.4,scale:1.04},{opacity:1,scale:1}],410);
 detail.inert=false;view='detail';moving=false;
 gallery.measure();showPart(p,key);syncRoute()
}
async function goHome(write=true){
 if(moving||view==='wall')return;
 moving=true;clearTimeout(rememberFrame);gallery.close();
 if(write)history.pushState(null,'',location.href.split('#')[0]);
 document.documentElement.classList.add('locked');
 detail.inert=true;
 await rewind();
 document.body.classList.add('immersed');
 wall.inert=true;wallScene.show(mod);
 await wallScene.fly(mod,true,gallery.target());
 finishHome();document.body.classList.remove('immersed');
 document.documentElement.classList.remove('locked');
 const b=$('#hotspots').children[mod];
 b.focus({preventScroll:true});
 if(matchMedia('(max-width:779px),(max-aspect-ratio:5/6),(pointer:coarse)').matches)wallScene.rest();
 if(b.getBoundingClientRect().bottom>innerHeight)b.scrollIntoView({behavior:'instant',block:'center'});
 syncRoute()
}
function syncRoute(){if(changedDuringFlight){changedDuringFlight=false;loadRoute()}}
function loadRoute(){
 if(moving){changedDuringFlight=true;return}
 clearTimeout(rememberFrame);gallery.close();
 const {i,p,key}=route();
 if(i<0){if(view==='detail')goHome(false);return}
 if(view==='wall'||i!==mod)openMod(i,p,key,false);
 else showPart(p,key)
}
addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||moving)return;
 if(view==='detail'&&gallery.keys(e))return;
 if(e.target.tagName==='INPUT'&&e.key!=='F8'){
  if(e.key==='Escape')goHome();
  return
 }
 if(/^[1-7]$/.test(e.key)&&!e.repeat){openMod(+e.key-1);return}
 if(view==='wall'){if(e.key==='Escape')wallScene.rest();return}
 if(e.key==='Escape'){goHome();return}
 if(e.key==='F8'&&$('.split input')){
  e.preventDefault();const range=$('.split input');
  range.parentElement.scrollIntoView({block:'center',behavior:motion()});
  range.slide(+range.value>=50?0:100)
 }
});
addEventListener('scroll',()=>{
 if(view!=='detail'||moving||gallery.lightbox)return;
 gallery.position();clearTimeout(rememberFrame);
 if(scrollY<=gallery.end+2)rememberFrame=setTimeout(gallery.savePosition,155)
},{passive:true});
addEventListener('popstate',loadRoute);
history.scrollRestoration='manual';
intercept($('#jump'),()=>goToSection('overview'));
intercept($('#install-jump'),()=>goToSection('install'));
$$('.home-control').forEach(button=>button.onclick=()=>goHome());
wallScene.init(i=>openMod(i));initLanguage();
const initial=route();
if(initial.i<0){
 finishHome();wallScene.show()
}else{
 wallScene.hide();detail.hidden=false;detail.inert=false;view='detail';render(initial.i);
 showPart(initial.p,initial.key);
 document.fonts.ready.then(()=>{
  if(!moving&&view==='detail'&&route().p===initial.p&&mod===initial.i)showPart(initial.p,initial.key)
 })
}
