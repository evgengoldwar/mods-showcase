'use strict';
// The scroll position drives the frames, slider, touch navigation and rewind.
const gallery=(()=>{
 const root=$('#gallery'),stage=$('#stage'),art=$('#photograph'),layers=$$('.image-layer');
 const input=$('#scrub'),rail=$('.rail'),ticks=$('#ticks'),caption=$('#caption'),group=$('#chapter-name');
 const player=$('#player'),video=$('#player video'),clip=$('#clip'),dialog=$('#viewer'),vp=$('#viewport');
 const pad=n=>String(n).padStart(2,'0');
 let shots=[],model=null,front=0,displayed=-1,current=-1,stride=0,travel=0,preview=0,seq=0,lastSwitch=0;
 let width=0,height=0,closing=false;
 // On a phone, keep the relevant part of a landscape capture large.
 // Tap anywhere on the frame to view its uncut original in the lightbox.
 const focal={
  'waila-power':[.50,.36],'waila-assembler':[.50,.38],'waila-furnace':[.50,.38],
  'gt-basic':[.50,.38],'chest-good':[.50,.40],
  'info-editor':[.19,.39],'info-hud':[.19,.395],
  'model-fusion-hatches':[.38,.46],'model-fusion':[.38,.49],'model-blast':[.38,.50],
  'model-layer':[.38,.51],'model-hatches':[.38,.51],'model-assembly':[.38,.58],
  'order-history':[.44,.59],'order-status':[.48,.61],'order-book':[.48,.61],'order-clock':[.48,.61],
  'lag-report':[.435,.48],'lag-fps':[.435,.49],
  'map-grove':[.398,0],'map-grove-cut':[.398,0],'map-rock':[.5,0],'map-detail':[.5,0],'map-orbit':[.5,0],
  'tweaks-crumble':[.508,0]
 };
 const cache=new Map(),previews=new Map();
 let previewLoad=null,settle=0;
 function thumbnail(id,priority='low'){
  if(previews.has(id))return previews.get(id);
  const img=new Image();img.decoding='async';img.fetchPriority=priority;
  img.src=previewSrc(id);previews.set(id,img);
  return img
 }
 function bufferPreviews(end=shots.length-1){
  if(previewLoad)return previewLoad;
  const ids=new Set(shots.slice(0,end+1).map(f=>f.id));
  previewLoad=Promise.all([...ids].map(id=>thumbnail(id).decode().catch(()=>{})));
  return previewLoad
 }
 function request(i){
  if(!shots[i])return null;
  const id=shots[i].id;
  if(!cache.has(id)){
   const img=new Image();img.decoding='async';img.fetchPriority=i===0?'high':'auto';img.src=pic(id);
   cache.set(id,img)
  }
  return cache.get(id)
 }
 function warm(index){
  clearTimeout(settle);
  if(handheld.matches){
   // Swiping through the small images must not queue a full-size download
   // for every frame we pass. Only upgrade the one the reader stops on.
   const stamp=seq,id=shots[index].id;
   for(const key of cache.keys())if(key!==id)cache.delete(key);
   if(document.body.classList.contains('immersed'))return;
   for(const n of [index-1,index+1])if(shots[n])thumbnail(shots[n].id);
   settle=setTimeout(()=>{
    if(stamp!==seq||!model)return;
    const image=request(index);
    image.decode().then(()=>{
     if(stamp===seq&&displayed===index)saw().src=image.src
    }).catch(()=>{})
   },180);
   return
  }
  const wanted=[0,1,-1,2],keep=new Set([shots[0].id]);
  for(const delta of wanted){
   const image=request(index+delta);
   if(image)keep.add(shots[index+delta].id)
  }
  for(const key of cache.keys())if(!keep.has(key))cache.delete(key)
 }
 function measure(){
  width=stage.clientWidth;height=stage.clientHeight;
  const controls=handheld.matches?$('#screen-actions'):$('#legend');
  if(clip.parentElement!==controls){
   if(handheld.matches)controls.insertBefore(clip,$('#jump'));else controls.append(clip)
  }
  input.setAttribute('aria-orientation',handheld.matches?'horizontal':'vertical');
  const unit=Math.round(clamp(window.innerHeight*.39,205,490));
  // Browser chrome can expand or collapse on a touch scroll. Keep each stop in place.
  if(!stride||Math.abs(unit-stride)>60)stride=unit;
  travel=stride*(shots.length-1)+Math.round(stride*.24);
  root.style.setProperty('--travel',travel+'px');
  layers.forEach(l=>{if(!l.hidden&&l.dataset.id)fit(l,l.dataset.id)})
 }
 // Downsample once to a tiny colour field. It scales behind uncut menus
 // without a full-screen blur pass or a second set of legible HUD labels.
 function backdrop(layer,id,full){
  const back=layer.firstElementChild;
  let tint=layer.querySelector('canvas');
  back.hidden=full||handheld.matches;
  if(tint)tint.hidden=full||!handheld.matches;
  if(full)return;
  if(!handheld.matches){back.src=previewSrc(id);return}
  if(!tint){
   tint=document.createElement('canvas');tint.width=16;tint.height=9;
   tint.className='tint';tint.setAttribute('aria-hidden','true');
   back.after(tint)
  }
  if(tint.dataset.shot===previewSrc(id))return;
  const image=thumbnail(id),url=previewSrc(id);
  const draw=()=>{
   if(tint.hidden||!image.naturalWidth||layer.dataset.id!==id||url!==previewSrc(id))return;
   const ctx=tint.getContext('2d');ctx.imageSmoothingQuality='medium';
   ctx.drawImage(image,0,0,tint.width,tint.height);tint.dataset.shot=url
  };
  if(image.naturalWidth)draw();else image.decode().then(draw).catch(()=>{})
 }
 function fit(layer,id){
  const img=layer.lastElementChild;
  const aspect=id==='base'?8704/6400:16/9,ratio=width/height;
  // HUD elements run right to the edge of many captures. Keep those edges in view.
  const scenery=/^map-(grove|rock|detail|orbit)|^tweaks-(crumble|rain|drop)/.test(id);
  const [focus,span]=focal[id]||[.5,1];
  const allowCrop=scenery||focal[id]?1.45:1.115;
  const full=ratio<aspect?aspect/ratio<=allowCrop||!span:ratio/aspect<=(scenery?1.38:1.075);
  const portrait=handheld.matches&&upright.matches;
  const room=Math.max(height*.46,height-255);
  const w=full?Math.max(width,aspect*height):Math.min(width/span,aspect*(portrait?room:height*(ratio>aspect?1:.82)));
  img.style.width=w+'px';img.style.height=(w/aspect)+'px';
  img.style.top=portrait&&!full?Math.round(height*.435)+'px':'50%';
  img.style.left=(w<=width?width/2:clamp(width/2+w*(.5-focus),width-w/2,w/2))+'px';
  backdrop(layer,id,full)
 }
 function stopClip(){
  if(player.hidden)return;
  video.pause();video.removeAttribute('src');video.load();player.hidden=true;
  Array.from(stage.children).forEach(s=>s.inert=false)
 }
 clip.onclick=()=>{
  const f=shots[current];if(!f?.video)return;
  player.hidden=false;video.poster=pic(f.id);video.src=clipSrc(f.video);video.setAttribute('aria-label',t('video'));
  Array.from(stage.children).forEach(s=>s.inert=s!==player);
  video.play().catch(()=>{});player.querySelector('button').focus({preventScroll:true})
 };
 player.querySelector('button').onclick=()=>{stopClip();clip.focus({preventScroll:true})};
 video.onended=()=>player.querySelector('button').click();
 function clearLayer(el){
  [el,el.lastElementChild].forEach(node=>node.getAnimations().forEach(a=>a.cancel()))
 }
 // Stepped glass edge rises from the bottom while the next screenshot settles.
 function mask(offset,direction){
  const profile=[0,0,-1,1,-1,-1,-3,-3,-2,-2,1,1,3,2,2,4,0,0,-2,-2,1,1,3,3,2,2,0];
  const points=['0% '+(direction>0?100:0)+'%'];
  for(let n=0;n<profile.length;n++){
   const y=offset+profile[n]*1.45+n*.55;
   const x=100*n/(profile.length-1);
   points.push(x+'% '+(direction>0?y:100-y)+'%');
   if(n<profile.length-1)points.push((100*(n+1)/(profile.length-1))+'% '+(direction>0?y:100-y)+'%')
  }
  points.push('100% '+(direction>0?100:0)+'%');
  return 'polygon('+points.join(',')+')'
 }
 function reveal(i,mode,source){
  const frame=shots[i],dir=i>displayed?1:-1,from=layers[front],to=layers[1-front];
  const now=performance.now(),fast=now-lastSwitch<165;
  const regular=(mode==='scroll'||mode==='swipe')&&!calm.matches&&displayed>=0;
  clearLayer(from);clearLayer(to);
  to.dataset.id=frame.id;to.hidden=false;to.style.zIndex=1;from.style.zIndex=0;
  const photo=to.lastElementChild;photo.src=source;photo.alt=frame.caption;
  fit(to,frame.id);
  if(regular&&handheld.matches){
   const shift=mode==='swipe'?(dir*12)+'%,0':'0,'+(dir*6)+'%';
   const sweep=to.animate([{opacity:.08,transform:'translate3d('+shift+',0) scale(1.025)'},{opacity:1,transform:'none'}],
    {duration:fast?155:315,easing:'cubic-bezier(.16,.71,.24,1)'});
   sweep.onfinish=()=>{if(layers[front]!==from)from.hidden=true}
  }else if(regular){
   const duration=fast?245:520;
   const sweep=to.animate([{clipPath:mask(106,dir)},{clipPath:mask(-23,dir)}],
     {duration,easing:'cubic-bezier(.27,.65,.14,1)'});
   photo.animate([{transform:'scale(1.075) translateY('+(dir*1.6)+'%)',filter:'brightness(1.25) saturate(.8)'},{transform:'none',filter:'none'}],
     {duration:duration+150,easing:'cubic-bezier(.18,.67,.22,1)'});
   sweep.onfinish=()=>{if(layers[front]!==from)from.hidden=true}
  }else if(mode==='reverse'&&!handheld.matches&&!calm.matches&&displayed>=0){
   const pulse=to.animate([{opacity:.68,transform:'translateY(-1.6%) scale(1.05)'},{opacity:1,transform:'none'}],{duration:52/REWIND_RATE,easing:'ease-out'});
   pulse.onfinish=()=>{if(layers[front]!==from)from.hidden=true}
  }else from.hidden=true;
  front=1-front;displayed=i;lastSwitch=now;
  group.textContent=model.chapters[frame.ch][0];caption.textContent=frame.caption;
  if(regular){
   const copy=$('#frame-copy');copy.getAnimations().forEach(a=>a.cancel());
   animate(copy,[{opacity:.08,translate:'0 '+(dir*15)+'px'},{opacity:1,translate:'0 0'}],310,45)
  }
  clip.hidden=!frame.video;
  art.setAttribute('aria-label',t('full')+' · '+frame.caption);
 }
 function show(i,mode='scroll'){
  i=clamp(i,0,shots.length-1);
  if(i===current&&mode!=='instant')return;
  const stamp=++seq;
  stopClip();current=i;const f=shots[i],preview=handheld.matches?thumbnail(f.id,'high'):previews.get(f.id);
  const small=mode==='reverse'&&i>0&&preview?.naturalWidth;
  const image=handheld.matches?(cache.get(f.id)||preview):(small?preview:request(i));
  $('#current-shot').textContent=pad(i+1);input.value=i;
  $('#step-back').disabled=i===0;$('#step-next').disabled=i===shots.length-1;
  input.setAttribute('aria-valuetext',(i+1)+' / '+shots.length+' · '+f.caption);
  rail.style.setProperty('--pos',(i/(shots.length-1)*100)+'%');
  Array.from(ticks.children).forEach((el,k)=>el.classList.toggle('past',k<=current));
  if(image.complete&&image.naturalWidth||mode==='instant')reveal(i,mode,image.src);
  else {
   const placeholder=preview?.complete&&preview.naturalWidth;
   if(placeholder)reveal(i,mode,preview.src);
   image.decode().then(()=>{
    if(stamp!==seq)return;
    if(placeholder)layers[front].lastElementChild.src=image.src;
    else reveal(i,mode,image.src)
   }).catch(()=>{if(stamp===seq&&!placeholder)reveal(i,mode,handheld.matches?pic(f.id):image.src)})
  }
  if(mode!=='reverse')warm(i)
 }
 function build(m,index){
  seq++;model=m;stage.dataset.project=m.id;current=displayed=-1;cache.clear();stride=0;
  clearTimeout(settle);previews.clear();previewLoad=null;
  layers.forEach(el=>{clearLayer(el);el.hidden=true;el.removeAttribute('data-id')});
  const list=[];
  model.chapters.forEach(([title,desc,frames],ch)=>frames.forEach(([id,caption,video],fr)=>{
   list.push({id,caption,video,ch,fr,key:list.some(a=>a.id===id)?id+'~'+(ch+1):id})
  }));
  // The fragment visible in the wall always matches the first full-screen frame.
  const hero=list.findIndex(f=>f.id===portals[index].image);
  if(hero>0)list.unshift(...list.splice(hero,1));
  shots=list;
  $('#reel-name').innerHTML=pixel(index)+'<span>'+m.name+'</span>';
  $('#shot-count').textContent=pad(shots.length);
  input.max=shots.length-1;
  rail.style.setProperty('--length',Math.min(460,Math.max(145,shots.length*23))+'px');
  ticks.innerHTML=shots.map((f,k)=>'<i'+(!k||shots[k-1].ch!==f.ch?' class="group"':'')+'></i>').join('');
  measure();if(!handheld.matches)bufferPreviews();show(0,'instant')
 }
 function position(y=window.scrollY,mode='scroll'){
  if(!shots.length)return;
  const i=clamp(Math.floor(y/stride+.59),0,shots.length-1);
  if(i!==current)show(i,mode);
  if(!player.hidden&&y>travel+10)stopClip();
 }
 function seek(i,mode='scroll',record=true){
  i=clamp(i,0,shots.length-1);scrollTo({top:i*stride,behavior:'instant'});show(i,mode);
  if(record)savePosition()
 }
 function savePosition(){
  if(!model||!shots[current]||current!==displayed||scrollY>travel+2)return;
  const fragment='#'+model.id+(current?'/gallery/'+shots[current].key:'');
  if(location.hash!==fragment)history.replaceState(null,'',fragment)
 }
 input.oninput=()=>seek(+input.value);
 $('#step-back').onclick=()=>seek(current-1,'swipe');
 $('#step-next').onclick=()=>seek(current+1,'swipe');
 input.onkeydown=e=>{
  const delta={ArrowDown:1,ArrowRight:1,ArrowLeft:-1,ArrowUp:-1,PageDown:1,PageUp:-1}[e.key];
  if(delta){e.preventDefault();seek(current+delta)}
 };
 function frameFor(key){return Math.max(0,shots.findIndex(f=>f.key===key))}
 function dispose(){
  stopClip();seq++;clearTimeout(settle);cache.clear();previews.clear();previewLoad=null;model=null;shots=[];
  layers.forEach(l=>{clearLayer(l);l.hidden=true;l.querySelectorAll('img').forEach(img=>img.removeAttribute('src'))})
 }
 const saw=()=>layers[front].lastElementChild;
 function target(){return saw().getBoundingClientRect()}
 function ready(rate=1){return Promise.race([saw().decode().catch(()=>{}),new Promise(r=>setTimeout(r,420/rate))])}
 function zoom(value,point){
  const z=typeof value==='boolean'?value:!vp.classList.contains('zoomed');
  const img=vp.firstElementChild;
  let x=.5,y=.5;
  if(z&&point?.focus){[x,y]=point.focus}
  else if(z&&point&&img?.naturalWidth){
   const box=vp.getBoundingClientRect();
   const scale=Math.min(box.width/img.naturalWidth,box.height/img.naturalHeight);
   x=clamp(.5+(point.clientX-box.x-box.width/2)/(scale*img.naturalWidth));
   y=clamp(.5+(point.clientY-box.y-box.height/2)/(scale*img.naturalHeight))
  }
  vp.classList.toggle('zoomed',z);$('#zoom').textContent=t(z?'fit':'zoom');
  if(z){vp.scrollLeft=vp.scrollWidth*x-vp.clientWidth/2;vp.scrollTop=vp.scrollHeight*y-vp.clientHeight/2}
 }
 function viewer(i,focus){
  if(!dialog.open){closing=false;dialog.showModal()}
  preview=(i+shots.length)%shots.length;
  const f=shots[preview];zoom(false);$('#view-title').textContent=f.caption;
  $('#page').textContent=(preview+1)+' / '+shots.length;
  const img=new Image();img.alt=f.caption;img.src=pic(f.id);img.draggable=false;img.onclick=e=>zoom(undefined,e);
  vp.replaceChildren(img);
  if(focus){
   const enlarge=()=>{if(dialog.open&&img===vp.firstElementChild)zoom(true,{focus})};
   if(img.naturalWidth)enlarge();else img.onload=enlarge
  }
  animate(img,[{opacity:.3,scale:'.985'},{opacity:1,scale:'1'}],250)
 }
 $('#enlarge').onclick=()=>viewer(current);
 art.onclick=e=>{
  const box=target();
  const fitted=handheld.matches&&upright.matches&&box.width<=width+1;
  const hit=e.detail&&e.clientY>=box.top&&e.clientY<=box.bottom;
  const focus=fitted&&hit?[(e.clientX-box.left)/box.width,(e.clientY-box.top)/box.height]:null;
  viewer(current,focus)
 };
 $('#prev').onclick=()=>viewer(preview-1);$('#next').onclick=()=>viewer(preview+1);
 $('#zoom').onclick=()=>zoom();dialog.querySelector('button').onclick=()=>dialog.close();
 // Native vertical scrolling and pinch zoom always have priority. A horizontal
 // gesture changes one frame and consumes just the click from that gesture.
 function swipe(el,step){
  let start=null,swiped=false;
  el.addEventListener('pointerdown',e=>{
   swiped=false;start=null;
   if(!e.isPrimary||e.button!==0||window.visualViewport?.scale>1.01||
      (el===art&&!handheld.matches)||el.classList.contains('zoomed'))return;
   start={x:e.clientX,y:e.clientY,id:e.pointerId};
   e.target.setPointerCapture?.(e.pointerId)
  });
  el.addEventListener('pointercancel',()=>start=null);
  el.addEventListener('pointerup',e=>{
   if(start?.id!==e.pointerId)return;
   const dx=e.clientX-start.x,dy=e.clientY-start.y;start=null;
   if(Math.abs(dx)<Math.max(34,Math.abs(dy)*1.5))return;
   swiped=true;step(dx<0?1:-1)
  });
  el.addEventListener('click',e=>{
   if(swiped&&e.detail){e.preventDefault();e.stopImmediatePropagation();swiped=false}
  },true)
 }
 swipe(art,d=>{
  if(current+d>=shots.length)$('#jump').click();
  else seek(current+d,'swipe')
 });
 swipe(vp,d=>viewer(preview+d));
 dialog.onclose=()=>{vp.replaceChildren();if(!closing&&model&&current!==preview)seek(preview,'instant')};
 function close(){if(dialog.open){closing=true;dialog.close()}stopClip()}
 function keys(e){
  if(dialog.open){
   if(e.key==='ArrowRight')viewer(preview+1);
   if(e.key==='ArrowLeft')viewer(preview-1);
   return true
  }
  if(!player.hidden){if(e.key==='Escape')player.querySelector('button').click();return true}
  if(e.target.tagName==='INPUT'||scrollY>travel+5)return false;
  const delta={ArrowRight:1,ArrowLeft:-1,ArrowUp:-1,ArrowDown:1,PageDown:1,PageUp:-1}[e.key];
  if(delta){
   e.preventDefault();
   if(current+delta>=shots.length)$('#jump').click();else seek(current+delta);
   return true
  }
  return false
 }
 const observer=new ResizeObserver(()=>{
  if(!model||!stage.clientWidth||!stage.clientHeight)return;
  if(stage.clientWidth===width&&stage.clientHeight===height)return;
  const scroll=window.scrollY,old=travel,step=stride;measure();
  if(step!==stride&&!document.body.classList.contains('immersed')){
   const y=scroll<=old?Math.round(scroll*stride/step):scroll+travel-old;
   window.scrollTo({top:y,behavior:'instant'})
  }
 });
 observer.observe(stage);
 return {build,seek,measure,position,ready,target,close,dispose,keys,frameFor,savePosition,
  get at(){return current},get frames(){return shots},get end(){return travel},get step(){return stride},
  get lightbox(){return dialog.open},get playing(){return !player.hidden},
  prepareReverse(){return bufferPreviews(current)},
  reverseTo(i){scrollTo({top:i*stride,behavior:'instant'});show(i,'reverse')}
 }
})();
