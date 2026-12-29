'use strict';
const all=(s,root=document)=>Array.from(root.querySelectorAll(s));
const one=s=>document.querySelector(s);
const articles=all('article'), search=one('.search input'), gaps=one('#gaps'), menu=one('#menu');
let tab='houses', width='390', state='全部';
const text=s=>(s||'').toLowerCase().trim();
const brandCopy=one('#brand-copy .unit');
const brandPanels=all('#brand [data-brand-panel]');
const brandNav=all('[data-brand-nav]');
let activeBrand=brandPanels[0];
const brandDocs=all('#brand .section').filter(section=>section.querySelector('.bc-sheet'));
const units=all('.unit');
const terms=new Map(units.map(el=>[el,text([el.dataset.search,el.closest('[data-owner]')?.dataset.owner,el.closest('.section')?.querySelector('h2,h3')?.textContent,el.closest('.block')?.querySelector('h4')?.textContent].join(' '))]));
// Index each brand document separately, including notes inside collapsed sections.
for(const panel of brandPanels){
  const label=panel.dataset.brandPanel;
  for(const unit of all('.unit',panel)){
    terms.set(unit,terms.get(unit)+' '+text('品牌 '+label+' '+label.replace(/\s/g,'')+' '+unit.textContent));
  }
}
const brandNotes=brandDocs.map(section=>{
  const unit=section.querySelector('.unit'), details=unit.querySelector('details');
  return {unit,details,notes:text(details.textContent)};
});
const opened=new Set();
function drawer(on){menu.setAttribute('aria-expanded',String(on));one('#directory').classList.toggle('open',on)}
function matches(s,words){return words.every(w=>s.includes(w))}
function filter(auto=false){
  const words=text(search.value).split(/\s+/).filter(Boolean);
  const counts={};
  one('#brand-actions')?.dispatchEvent(new Event('apply-search'));
  for(const el of units){
    const area=el.closest('article')?.id;
    const separate=area==='reserve'||area==='review';
    let hit=(!separate||tab===area) && matches(terms.get(el),words);
    if(el.classList.contains('scene')){
      let visible=false;
      for(const shot of all('.shot',el)){
        const within=matches(terms.get(el)+' '+text(shot.dataset.search),words);
        shot.hidden=!within || (width!=='both' && shot.dataset.width!==width) || (state!=='全部' && !shot.dataset.state.split(' ').includes(state));
        visible = visible || !shot.hidden;
      }
      hit=visible;
    }
    el.hidden=!hit;
  }
  for(const {unit,details,notes} of brandNotes){
    const showNotes=!unit.hidden && words.some(w=>notes.includes(w));
    if(showNotes && !details.open){opened.add(details);details.open=true}
    if(!showNotes && opened.delete(details))details.open=false;
  }
  for(const house of all('.house')){
    house.hidden=(gaps.checked && house.dataset.gap==='0') || !house.querySelector('.unit:not([hidden])');
  }
  for(const node of all('.block,.reserve,.archive'))node.hidden=!node.querySelector('.unit:not([hidden])');
  for(const d of all('.archive')){
    if(words.length && !d.hidden && !d.open){opened.add(d);d.open=true}
    if(!words.length && opened.delete(d))d.open=false;
  }
  for(const node of all('.section').reverse()){
    node.hidden=!all('.unit:not([hidden])',node).some(el=>!el.closest('.house[hidden]'));
  }
  for(const a of articles)counts[a.id]=all('.unit:not([hidden])',a).filter(el=>!el.closest('.house[hidden]')).length;
  if(auto && !['reserve','review'].includes(tab) && words.length && !counts[tab]){
    const target=articles.find(a=>!['reserve','review'].includes(a.id)&&counts[a.id]);
    if(target){tab=target.id;history.replaceState(null,'','#'+tab)}
  }
  for(const a of articles)a.hidden=a.id!==tab;
  // Search the whole brand collection; otherwise show just the selected chapter.
  for(const panel of brandPanels){
    panel.hidden=words.length?!panel.querySelector('.unit:not([hidden])'):panel!==activeBrand;
    for(const jump of all('.bm-jump',panel))jump.hidden=!!words.length;
    for(const note of all(':scope > .brand-priority',panel))note.hidden=!!words.length;
  }
  for(const a of brandNav){
    const selected=a.hash==='#'+activeBrand.id;
    if(selected&&!words.length)a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  }
  for(const a of all('.tabs a'))a.setAttribute('aria-current',String(a.hash==='#'+tab));
  for(const nav of all('[data-dir]')){
    nav.hidden=nav.dataset.dir!==tab;
    if(nav.dataset.dir==='brand')continue;
    for(const a of all('a',nav))a.hidden=!!document.getElementById(a.hash.slice(1))?.hidden;
  }
  for(const b of all('[data-v]'))b.setAttribute('aria-pressed',String(b.dataset.v===width));
  for(const b of all('[data-s]'))b.setAttribute('aria-pressed',String(b.dataset.s===state));
  one('#atlas').classList.toggle('compare',width==='both');
  one('#empty').hidden=counts[tab]>0;
  one('#status').textContent=words.length?'当前标签匹配 '+counts[tab]+' 项':'';
}
function navigate(){
  if(location.hash==='#public-0')history.replaceState(null,'','#brand');
  const target=document.getElementById(location.hash.slice(1));
  const lastTab=tab;
  tab=target?.closest('article')?.id || 'houses';
  if(tab!==lastTab&&[lastTab,tab].some(x=>x==='reserve'||x==='review'))search.value='';
  search.placeholder=tab==='reserve'?'只查备用素材':tab==='review'?'只查待核':'搜索品牌、建筑、岛民或页面';
  if(tab==='atlas'&&target.id!=='atlas'&&target.hidden)state='全部';
  if(tab==='brand')activeBrand=target?.closest('[data-brand-panel]')||brandPanels[0];
  if(tab==='brand'||target?.classList.contains('art')){
    search.value='';
    if(target.closest('.house')?.dataset.gap==='0')gaps.checked=false;
  }
  drawer(false);filter();
  for(let d=target?.closest('details');d;d=d.parentElement?.closest('details'))d.open=true;
  if(target && !target.matches('article,[data-brand-panel]'))target.scrollIntoView();
  else window.scrollTo(0,0);
}
window.addEventListener('hashchange',navigate);
all('#directory a,.tabs a,#brand a[href^="#"]').forEach(a=>a.addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  drawer(false);
  if(a.closest('#brand')){
    search.value='';
    const dest=document.getElementById(a.hash.slice(1));
    if(dest?.closest('#houses'))gaps.checked=false;
    if(dest?.closest('#atlas') && dest.hidden)state='全部';
  }
  if(a.hash===location.hash){event.preventDefault();navigate()}
}));
search.addEventListener('input',()=>{filter(true);window.scrollTo(0,0)});
gaps.addEventListener('change',()=>filter());
menu.onclick=()=>drawer(menu.getAttribute('aria-expanded')!=='true');
one('#reset').onclick=()=>{search.value='';gaps.checked=false;state='全部';filter()};
for(const b of all('[data-v],[data-s]'))b.onclick=()=>{
  if(b.dataset.v)width=b.dataset.v;else state=b.dataset.s;
  filter();
};
const viewer=one('#viewer'),large=one('#large');
let gallery=[],index=0;
function display(){
  const a=gallery[index];
  viewer.dataset.tone=a.dataset.tone||'';
  viewer.dataset.micro=a.dataset.micro||'';
  large.src=a.getAttribute('href');
  large.style.backgroundColor=a.dataset.set==='actions'?'#FDF9F0':'';
  const title=a.dataset.styleTitle || (a.closest('#brand-heights')?'岛民相对身高 · C 版':'') || (a.classList.contains('ja-large')?(a.closest('.ja-story')?.querySelector('h3')?.textContent||'')+a.textContent:'') || a.querySelector('img')?.alt || a.closest('.art')?.querySelector('h5')?.textContent || '初见卡';
  large.alt=title;one('#caption').textContent=a.dataset.set==='actions'?title+' · '+a.closest('figure').querySelector('p').textContent:title+' · '+large.getAttribute('src').split('/').pop().split('?')[0];
  one('#counter').textContent=(index+1)+' / '+gallery.length;
  viewer.classList.remove('zoomed');one('#zoom').setAttribute('aria-pressed','false');
}
function step(delta){index=(index+delta+gallery.length)%gallery.length;display()}
document.addEventListener('click',async ev=>{
  const a=ev.target.closest('a[data-light]');
  if(a && !ev.metaKey && !ev.ctrlKey){
    ev.preventDefault();
    const local=a.closest('[data-style-gallery]') || (a.dataset.set==='actions' ? a.closest('#ja-tiles') : a.closest('[data-set]') ? a.closest('#ac-gallery') : (a.closest('table') || a.closest('article')));
    const links=a.classList.contains('ja-large') ? [a] : all(a.dataset.set ? 'a[data-set="'+a.dataset.set+'"]' : (local.matches('table')?'a[data-light]':'a.picture:not([data-set])'),local).filter(el=>el.checkVisibility ? el.checkVisibility() : el.getClientRects().length>0);
    gallery=[...new Map([...links,a].map(el=>[el.getAttribute('href'),el])).values()];
    index=gallery.findIndex(el=>el.getAttribute('href')===a.getAttribute('href'));
    display();viewer.showModal();return;
  }
  const copyButton=ev.target.closest('#brand [data-copy-id]');
  if(copyButton){
    const key=copyButton.dataset.copyId;
    if(copyButton.dataset.label == null)copyButton.dataset.label = copyButton.textContent;
    const nodes=key==='core'?all('[data-core]',brandCopy):[document.getElementById(key)];
    const value=nodes.map(el=>el.textContent).join('\n');
    let ok=false;
    try{
      await navigator.clipboard.writeText(value);
      ok=true;
    }catch{
      const field=document.createElement('textarea');
      field.value=value;
      field.style.cssText='position:fixed;left:-9999px;top:0';
      document.body.append(field);
      field.select();
      try{ok=document.execCommand('copy')}catch{}
      field.remove();
      copyButton.focus({preventScroll:true});
    }
    if(!ok){
      if(nodes.length===1){
        const range=document.createRange();
        range.selectNodeContents(nodes[0]);
        const selection=getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
      one('#status').textContent='复制未完成，请手动复制。';
    }else one('#status').textContent=key==='core'?'已复制 8 条核心文案':'已复制文案';
    copyButton.textContent=ok?'已复制':'请手动复制';
    clearTimeout(copyButton.restoreLabel);
    copyButton.restoreLabel=setTimeout(()=>{copyButton.textContent=copyButton.dataset.label},1600);
    return;
  }
  const btn=ev.target.closest('.copy');
  if(btn){
    const p=btn.parentNode.querySelector('p');
    try{await navigator.clipboard.writeText(p.textContent)}
    catch{
      const range=document.createRange();range.selectNodeContents(p);const sel=getSelection();sel.removeAllRanges();sel.addRange(range);
      if(!document.execCommand('copy')){btn.textContent='已选中文案，可复制';return}
      sel.removeAllRanges();
    }
    btn.textContent='已复制';setTimeout(()=>btn.textContent='复制初见信',1500);
  }
});
one('#close').onclick=()=>viewer.close();
one('#prev').onclick=()=>step(-1);one('#next').onclick=()=>step(1);
one('#zoom').onclick=()=>one('#zoom').setAttribute('aria-pressed',String(viewer.classList.toggle('zoomed')));
document.addEventListener('keydown',ev=>{
  if(viewer.open && ['ArrowLeft','ArrowRight'].includes(ev.key)){ev.preventDefault();step(ev.key==='ArrowLeft'?-1:1)}
  if(ev.key==='Escape')drawer(false);
});
const sizeMast=()=>document.documentElement.style.setProperty('--mast',one('.mast').offsetHeight+'px');
sizeMast();
new ResizeObserver(sizeMast).observe(one('.mast'));
navigate();

new ResizeObserver(([entry])=>{if(entry.target.offsetHeight)document.documentElement.style.setProperty('--filters',entry.target.offsetHeight+'px')}).observe(one('.filters'));

// The card and portrait reviews each have their own sequence in the lightbox.
const cardFaces=one('#ac-faces');
if(cardFaces){
  const bg=one('#ac-bg'),size=one('#ac-size'),round=one('#ac-round');
  function updateFaces(){
    const custom = size.value!=='auto';
    cardFaces.classList.toggle('compact',custom);
    cardFaces.classList.toggle('round',round.checked);
    if(custom)cardFaces.style.setProperty('--face',size.value+'px');
    else cardFaces.style.removeProperty('--face');
    const tones={paper:'#F7F0E2',white:'#fff',forest:'#1F5044',alpha:'repeating-conic-gradient(#e3e0da 0% 25%, #fff 25% 50%) 50%/16px 16px'};
    cardFaces.style.setProperty('--face-bg',tones[bg.value]);
  }
  for(const field of [bg,size,round])field.addEventListener('change',updateFaces);
  updateFaces();
}

// 3.3.2 · 用同一份单图浏览岛民和同一格位
function startActions(){
 const root=one('#brand-actions');
 if(!root)return;
 const q=s=>root.querySelector(s), qa=s=>all(s,root);
 const modes=qa('button[data-mode]'), names=qa('button[data-person]'), slots=qa('button[data-slot]'), stories=qa('.ja-story[data-for]'), hints=qa('.ja-hints'), tiles=qa('.ja-item');
 let mode='people', resident='01', key='E1';
 const show=(el,on)=>el.classList.toggle('ja-away',!on);
 const pressed=(button,on)=>button.setAttribute('aria-pressed',String(on));
 function view(){
   const find=!!text(search.value), viaPerson=!find&&mode==='people', viaSlot=!find&&mode==='slots';
   show(q('.ja-switch'),!find);
   show(q('.ja-people'),viaPerson);
   show(q('.ja-slots'),viaSlot);
   show(q('.ja-collection'),mode!=='rules'||find);
   const flight=q('#actions-flight');
   show(flight,find||(viaPerson&&resident==='01'));
   flight.classList.toggle('jf-search',find);
   show(q('.jf-note'),!find);
   show(q('.ja-rules'),mode==='rules'||find);
   for(const b of modes)pressed(b,b.dataset.mode===mode);
   for(const b of names)pressed(b,b.dataset.person===resident);
   for(const b of slots)pressed(b,b.dataset.slot===key);
   for(const r of stories)show(r,viaPerson&&r.dataset.for===resident);
   for(const r of hints)show(r,viaPerson&&r.dataset.for===resident);
   for(const fig of tiles){
     const visible=find||(viaPerson&&fig.dataset.number===resident)||(viaSlot&&fig.dataset.act===key);
     show(fig,visible);
     if(visible){
       const title=fig.querySelector('.ja-label');
       title.textContent=viaPerson?fig.dataset.title:fig.dataset.name+' · '+fig.dataset.title;
     }
   }
   const st=q('.ja-same');
   show(st,viaSlot);if(viaSlot)st.querySelector('h3').textContent=key+'　'+slots.find(s=>s.dataset.slot===key).innerText.replace(key,'').trim();
   const mini=q('.ja-current');
   mini.textContent=viaPerson?names.find(x=>x.dataset.person===resident).dataset.name+(resident==='01'?' · 十三格':' · 十二格'):viaSlot?'全岛对照 · '+key:find?'搜索结果':'绘制与使用规范';
 }
 function update(m,n,k,link=true){
   mode=m;resident=n;key=k;view();
   if(link&&!text(search.value)){
     const target=mode==='people'?'actions-'+resident:mode==='slots'?'actions-'+key:'actions-guide';
     if(location.hash!=='#'+target)history.replaceState(null,'','#'+target);
   }
 }
 for(const b of modes)b.onclick=()=>update(b.dataset.mode,resident,key);
 for(const b of names)b.onclick=()=>update('people',b.dataset.person,key);
 for(const b of slots)b.onclick=()=>update('slots',resident,b.dataset.slot);
 function follow(){
  const hash=location.hash.slice(1);
  const d=document.getElementById(hash);
  if(!d||!root.contains(d))return;
  if(hash==='actions-guide')update('rules',resident,key,false);
  else if(d.dataset.person)update('people',d.dataset.person,key,false);
  else if(d.dataset.slot)update('slots',resident,d.dataset.slot,false);
  else if(d.classList.contains('ja-item'))update('people',d.dataset.number,d.dataset.act.startsWith('F')?'E1':d.dataset.act,false);
  else if(hash==='brand-actions'||hash==='actions-flight')update('people','01',key,false);
  if(hash==='actions-flight')d.scrollIntoView({block:'center'});
  else if(d.classList.contains('ja-item'))d.scrollIntoView({block:'center'});
  else if(hash.startsWith('actions-')||hash==='brand-actions')root.scrollIntoView();
 }
 root.addEventListener('click',ev=>{
  const a=ev.target.closest('a[href^="#"]');
  if(a&&location.hash===a.hash)follow();
 });
 window.addEventListener('hashchange',follow);
 root.addEventListener('apply-search',view);
 view();follow();
}
startActions();

// 3.3.3 · 两位岛民共享一条脚底线，站高由同一张比例图决定。
function startHeights(){
 const root=one('#brand-heights');
 if(!root)return;
 const picks=all('.jh-picks select',root), figures=all('.jh-illustration a',root);
 function compare(){
   const [a,b]=picks.map(p=>p.selectedOptions[0]);
   if(a.value===b.value){
     picks[1].selectedIndex=a.index===0?1:0;
     return compare();
   }
   for(const [i,el] of picks.entries()){
     const opt=el.selectedOptions[0],other=picks[1-i].value;
     for(const o of el.options)o.disabled=o.value===other;
     const link=figures[i],pic=link.querySelector('img');
     link.href='#character-card-'+opt.value;
     link.setAttribute('aria-label','打开'+opt.dataset.name+'的标准图卡');
     pic.style.left=-100*(opt.index%4)+'%';
     pic.style.top=-100*Math.floor(opt.index/4)+'%';
   }
   const [hi,lo]=+a.dataset.height>+b.dataset.height?[a,b]:[b,a];
   const delta=+hi.dataset.height- +lo.dataset.height,rate=100*delta/+lo.dataset.height;
   const rounded=Number(rate.toFixed(1));
   const prefix=Math.abs(rate-rounded)<0.00001?'':'约 ';
   root.querySelector('.jh-diff').textContent=delta===0?'两位岛民一样高':hi.dataset.name+'比'+lo.dataset.name+'高'+prefix+rounded+'%';
 }
 for(const p of picks)p.addEventListener('change',compare);
 compare();
}
startHeights();

const springPanel=one('#theme-spring');
const springButtons=all('[data-spring-sky]',springPanel);
springButtons.forEach((b,i)=>b.addEventListener('click',()=>{
  springButtons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  springPanel.querySelector('.th-sky').src=b.dataset.springSky;
  springPanel.querySelector('.th-street strong').textContent=['早上好','中午好','下午好','晚上好','夜深了'][i]+'，岛主';
  springPanel.querySelector('.th-street').classList.toggle('th-night',i>=3);
}));
