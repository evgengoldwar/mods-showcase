'use strict';
const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q));
const icon=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
// The original files cover Russian and language-neutral scenes. Only translated captures have a second file.
const englishShots=new Set(`
map-grove map-rock map-detail map-orbit map-modes map-grove-cut map-biomes map-cave map-options map-help map-chunks
waila-power waila-assembler gt-basic waila-furnace chest-good waila-config waila-style waila-bars gt-rows waila-all gt-off gt-on
tweaks-crumble tweaks-loading tweaks-menu tweaks-packs
lag-menu lag-scan lag-report lag-fps lag-settings lag-logs
model-hint2 model-blast model-hatches model-layer model-fusion model-fusion-hatches model-assembly
info-hud info-editor info-line info-tags
order-status order-book order-clock order-history order-details
`.trim().split(/\s+/));
const shotPath=id=>(language==='en'&&englishShots.has(id)?'en/':'')+id+'.webp';
const pic=id=>'img/'+shotPath(id);
const previewSrc=id=>'previews/'+shotPath(id);
const clipSrc=id=>(language==='en'?'img/en/':'img/')+id+'.mp4';
const calm=matchMedia('(prefers-reduced-motion: reduce)');
// Use the same breakpoints for touch controls, frame fitting and the renderer.
const handheld=matchMedia('(pointer:coarse),(max-width:779px),(max-aspect-ratio:5/6),(max-height:520px)');
const upright=matchMedia('(max-aspect-ratio:7/6)');
const motion=()=>calm.matches?'instant':'smooth';
function animate(el,frames,duration=420,delay=0){
 if(!calm.matches)return el.animate(frames,{duration,delay,easing:'cubic-bezier(.15,.72,.24,1)',fill:'backwards'})
}

// Each pair is English first. Language is explicit and independent of browser locale.
const labels={
 home:['GTNH Mods · EvgenWarGold','Моды GTNH · EvgenWarGold'],
 meta:['Seven Minecraft 1.7.10 mods by EvgenWarGold. Explore GT New Horizons with 3D maps, GregTech overlays, AE2 tools and performance profiling.','Семь модов EvgenWarGold для Minecraft 1.7.10 и GT New Horizons. Карты мира, подсказки GregTech, инструменты для AE2 и диагностика лагов.'],
 wall:['Select a mod','Выбор мода'],team:['Team','Команда'],creator:['Lead developer','Главный разработчик'],
 helper:['Lead assistant & tester','Главный помощник и тестер'],support:['Community support','Помощь и поддержка'],
 language:['Language','Язык'],openMod:['Open a mod','Открыть мод'],touch:['[ Open mod ]','[ Открыть мод ]'],
 screenshots:['Screenshots','Скриншоты'],full:['View full screenshot','Посмотреть кадр целиком'],choose:['Choose a screenshot','Выбрать скриншот'],
 previousShot:['Previous screenshot','Предыдущий скриншот'],nextShot:['Next screenshot','Следующий скриншот'],
 back:['Back to mods','Вернуться к модам'],details:['Mod details','О моде'],clip:['Watch launch','Смотреть запуск'],close:['Close','Закрыть'],
 video:['GTNHTweaks launch sequence','Запуск игры с GTNHTweaks'],movie:['Video','Видео'],installJump:['Installation & download','Установка и скачивание'],
 reference:['Reference','Справочник'],features:['All features','Все возможности'],
 expand:['[ Expand all ]','[ Раскрыть всё ]'],collapse:['[ Collapse all ]','[ Свернуть всё ]'],
 quick:['Quick start','Быстрый старт'],installation:['Installation','Установка'],controls:['Controls','Управление'],
 step1:['Download the mod JAR for Minecraft 1.7.10.','Скачай игровой JAR для Minecraft 1.7.10.'],
 step2a:['Place it in the ','Положи файл в папку '],step2b:[' folder of your Forge profile. Keep only one version of the mod.',' своего профиля Forge. Оставь только одну версию мода.'],
 step3:['Restart the game and check the key bindings in Controls.','Перезапусти игру и проверь назначения клавиш в настройках управления.'],
 source:['Source code','Исходники'],release:['[ Release page ]','[ Страница релиза ]'],jar:['Download JAR','Скачать JAR'],review:['Reviewed source','Исходники обзора'],
 disclaimer:['These screenshots show development builds. The published release may have different features.','Кадры сняты на рабочей сборке. В опубликованном релизе функции могут отличаться.'],
 aeHint:['These buttons appear in the Crafting Status screen in Applied Energistics 2.','Кнопки находятся в окне статуса крафтов Applied Energistics 2.'],
 keyHint:['Default key bindings may differ in your modpack.','Привязки по умолчанию. Сборка может назначить другие клавиши.'],
 binding:['Check whether InfoHUD and LagFinder are both bound to L.','Проверь, не назначена ли L одновременно для InfoHUD и LagFinder.'],
 compare:['Compare','Сравнение'],drag:['Drag the divider or press','Перетащи разделитель или нажми'],center:['[ Center ]','[ По центру ]'],
 templates:['Editor templates','Шаблоны для редактора'],copy:['[ Copy ]','[ Копировать ]'],copied:['[ Copied ]','[ Скопировано ]'],
 prev:['[ Prev ]','[ Назад ]'],next:['[ Next ]','[ Далее ]'],fit:['Fit to screen','По размеру'],zoom:['Zoom in','Увеличить']
};
const hintsEN=[
 'A 3D world map, height slices and a minimap.',
 'Block contents, energy and progress on GregTech machines.',
 'Custom loading screens, menus, item models and water effects.',
 'Track down slow frames and server ticks with FPS and TPS graphs.',
 'GregTech multiblock previews, layer views and hatch positions.',
 'Build your own HUD with tags, notes and status effects.',
 'ME network order history and crafting times for each component.'
];
let language='en';
try{if(localStorage.getItem('wargold.language')==='ru')language='ru'}catch{}
const t=k=>labels[k][+(language==='ru')];
const modHint=i=>language==='ru'?portals[i].hint:hintsEN[i];
const localizedMods=()=>language==='ru'?mods:modsEN;
const localizedFeatures=()=>language==='ru'?features:featuresEN;
function applyLocale(code,withEffects=false){
 language=code;
 wallScene.refreshPictures();
 document.documentElement.lang=code;
 document.title=t('home');
 $('meta[name=description]').content=t('meta');
 $$('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));
 $$('[data-label]').forEach(el=>{
  const label=t(el.dataset.label);el.setAttribute('aria-label',label);
  if(el.tagName==='BUTTON')el.title=label
 });
 $$('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.lang===code));
 $$('#hotspots button').forEach((el,i)=>el.setAttribute('aria-label',mods[i].name+' · '+modHint(i)));
 if(withEffects){
  try{localStorage.setItem('wargold.language',code)}catch{}
  if(wallScene.selected>=0)wallScene.select(wallScene.selected,true);
  if(!calm.matches){
   $$('#crew small').forEach((el,i)=>{
    el.getAnimations().forEach(a=>a.cancel());
    animate(el,[{opacity:.08,translate:'-4px 0',clipPath:'inset(0 100% 0 0)',color:'#83ffda'},
      {opacity:1,translate:'2px 0',clipPath:'inset(0 24% 0 0)',textShadow:'-3px 0 #28ffd8',offset:.50},
      {opacity:1,translate:'0 0',clipPath:'inset(0 0 0 0)',textShadow:'0 0 transparent'}],440,i*55)
   });
   const rack=$('#top-rack');rack.classList.remove('switching');void rack.offsetWidth;rack.classList.add('switching')
  }
 }
}
function initLanguage(){
 function layout(){
  const root=document.documentElement;
  if(handheld.matches)root.dataset.mobile=upright.matches?'portrait':'landscape';
  else delete root.dataset.mobile
 }
 layout();
 handheld.addEventListener('change',layout);upright.addEventListener('change',layout);
 applyLocale(language);
 $$('[data-lang]').forEach(el=>el.onclick=()=>{
  if(el.dataset.lang!==language)applyLocale(el.dataset.lang,true)
 })
}
