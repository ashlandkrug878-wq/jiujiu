'use strict';
// 品牌第五章 · 5.1 上岛指引。先接入本节，再由看板统一登记搜索与大图。
{
  const chapter = document.getElementById('brand-experience');
  if (chapter && !document.getElementById('brand-onboarding')) {
    const style = document.createElement('style');
    style.textContent = `#brand-onboarding{--sea:#285950;--leaf:#526b43;--sand:#f8f2e5;--rule:#ded9c9;background:#fffefa;color:#392f25;border:1px solid var(--rule);border-radius:16px;overflow:hidden;margin:18px 0 26px;scroll-margin-top:calc(var(--offset,0px) + 10px);font-size:15px;line-height:1.65}
#brand-onboarding *{box-sizing:border-box}
#brand-onboarding :is(h2,h3,p,figure){margin:0}
#brand-onboarding a{color:var(--sea);text-underline-offset:4px}
#brand-onboarding .ob-head{padding:clamp(16px,2.4vw,32px);background:var(--sand);display:flex;flex-wrap:wrap;align-items:center;gap:16px;justify-content:space-between}
#brand-onboarding .ob-copy{flex:1 1 450px}
#brand-onboarding .ob-over{font-size:13px;color:#73583c;font-weight:600;letter-spacing:.04em}
#brand-onboarding .ob-head h2{font-size:clamp(23px,2.4vw,31px);line-height:1.4;color:#354d32;margin:5px 0 8px}
#brand-onboarding .ob-links{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;font-size:14px;font-weight:600}
#brand-onboarding .ob-links a{display:inline-flex;align-items:center;min-height:40px}
#brand-onboarding .ob-main{padding:8px 17px;background:var(--leaf);color:#fff;border-radius:30px;text-decoration:none}
#brand-onboarding .ob-main:hover{background:#334e32}
#brand-onboarding .ob-group{padding:clamp(14px,2vw,26px);border-top:1px solid var(--rule)}
#brand-onboarding .ob-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px clamp(10px,1.6vw,24px)}
#brand-onboarding .ob-three{grid-template-columns:repeat(3,minmax(0,1fr))}
#brand-onboarding .ob-two{grid-template-columns:repeat(2,minmax(0,1fr));max-width:660px;margin:0 auto}
#brand-onboarding .ob-grid figure{min-width:0}
#brand-onboarding .ob-grid .picture{display:block}
#brand-onboarding .ob-grid img{display:block;width:100%;height:auto;border-radius:11px;border:1px solid #ded6c3;box-shadow:0 4px 10px #633f1910;transform:none}
#brand-onboarding .ob-grid a:hover img{outline:2px solid var(--leaf)}
#brand-onboarding figcaption{color:#685843;margin-top:12px;font-size:14px}
#brand-onboarding figcaption strong{display:block;color:#354d32;font-size:16px;margin-bottom:3px}
#brand-onboarding .ob-group h3,#brand-onboarding summary{font-size:18px;line-height:1.45;font-weight:650;color:#365433}
#brand-onboarding summary{cursor:pointer}
#brand-onboarding .ob-note{margin:8px 0 18px}
#brand-onboarding .ob-flow{border-left:3px solid #b9774b;background:#fcf7ec;padding:12px 16px;margin:22px 0}
#brand-onboarding .ob-materials{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(190px,100%),1fr));gap:20px 14px}
#brand-onboarding .ob-materials img{width:100%;height:135px;object-fit:contain;display:block;background:#faf6ee;border-radius:10px;padding:8px}
#brand-onboarding .ob-materials a{display:inline-block;margin-right:8px}
#brand-onboarding .ob-materials a:first-child{display:block;margin:0}
#brand-onboarding .ob-materials small{display:block}
#brand-onboarding .ob-times{display:grid;grid-template-columns:auto 1fr;gap:10px 16px;margin:20px 0 0;font-size:14px}
#brand-onboarding .ob-times dt{font-weight:650;color:#8d512e}
#brand-onboarding .ob-times dd{margin:0}
@media(max-width:880px){#brand-onboarding .ob-grid:not(.ob-three){grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:600px){#brand-onboarding .ob-grid.ob-three{grid-template-columns:1fr}#brand-onboarding .ob-three figure{max-width:310px;margin:auto}#brand-onboarding figcaption{font-size:13px}#brand-onboarding figcaption strong{font-size:14px}#brand-onboarding .ob-times{grid-template-columns:1fr;gap:6px}#brand-onboarding .ob-times dd{margin-bottom:8px}#brand-onboarding .ob-links{font-size:13px;gap:5px 10px}}
`;
    document.head.append(style);
    chapter.querySelector('.bm-jump')?.insertAdjacentHTML('afterbegin',
      '<a href="#brand-onboarding">5.1 上岛指引</a>');
    chapter.querySelector('.brand-heading').insertAdjacentHTML('afterend', `<section id="brand-onboarding" class="section" aria-labelledby="ob-heading"><div class="unit" data-style-gallery data-search="第五章 5.1 品牌体验系统 上岛指引 上岛引导 第一次上岛 动画 关键帧 权限 首页布局 时间线 码头 城市 地理位置">
<div class="ob-head"><div class="ob-copy"><p class="ob-over">V4 本地实装 · 合成档 · 390 × 844 竖屏 · 2 倍图</p><h2 id="ob-heading">5.1　上岛指引</h2><p>首次登岛先看「岛上的一天」，点「开启我的今天」选择首页布局，确认后进入自己的今天。</p></div><div class="ob-links"><a class="ob-main" href="品牌/上岛指引/index.html">看全部图与设计说明</a><a href="品牌/上岛指引/Jotbird-5.1.zip" download>下载离线包</a><a href="品牌/上岛指引/资源索引.json" download>资源索引</a><a href="品牌/上岛指引/README.md" download>说明文档</a></div></div>
<div class="ob-group"><div class="ob-grid "><figure><a class="picture" data-light href="品牌/上岛指引/UI/01-welcome.png"><img width="780" height="1688" loading="lazy" src="品牌/上岛指引/UI/01-welcome.png" alt="月牙湾来信"></a><figcaption><strong>1 · 月牙湾来信</strong>清晨转为日间，啾啾带着邀请信出现。老岛民可从这里恢复备份。</figcaption></figure>
<figure><a class="picture" data-light href="品牌/上岛指引/UI/02-journal.png"><img width="780" height="1688" loading="lazy" src="品牌/上岛指引/UI/02-journal.png" alt="随手记一句"></a><figcaption><strong>2 · 随手记一句</strong>原话留在日常，小林、海底捞和 198 元分别关联亲友、美食和记账。</figcaption></figure>
<figure><a class="picture" data-light href="品牌/上岛指引/UI/03-permissions.png"><img width="780" height="1688" loading="lazy" src="品牌/上岛指引/UI/03-permissions.png" alt="选择要连接的内容"></a><figcaption><strong>3 · 选择要连接的内容</strong>只提供手机相册与 Apple 日历。可单独开关，也可跳过授权。</figcaption></figure>
<figure><a class="picture" data-light href="品牌/上岛指引/UI/04-profile.png"><img width="780" height="1688" loading="lazy" src="品牌/上岛指引/UI/04-profile.png" alt="码头迎接新岛主"></a><figcaption><strong>4 · 码头迎接新岛主</strong>名字可留空。城市用于天气，点定位后可以修改，也可以手填或留空。</figcaption></figure>
</div></div><details class="ob-group"><summary>看书写动效、手填城市与首次首页 · 5 张</summary><p class="ob-note">四页由用户翻页。第二页演示无需输入，随时可点「下一步」。减少动态效果时直接展示结果。</p><div class="ob-grid ob-three"><figure><a class="picture" data-light href="品牌/上岛指引/UI/02-writing.png"><img width="780" height="1688" loading="lazy" src="品牌/上岛指引/UI/02-writing.png" alt="放大书写区"></a><figcaption><strong>放大书写区</strong>底部输入框放大，逐字写出示例，长句分行。</figcaption></figure>
<figure><a class="picture" data-light href="品牌/上岛指引/UI/02-sorting.png"><img width="780" height="1688" loading="lazy" src="品牌/上岛指引/UI/02-sorting.png" alt="一句话分三路"></a><figcaption><strong>一句话分三路</strong>输入框收回，原句保留。三条引线分别指向对应的岛民。</figcaption></figure>
<figure><a class="picture" data-light href="品牌/上岛指引/UI/04-city.png"><img width="780" height="1688" loading="lazy" src="品牌/上岛指引/UI/04-city.png" alt="手填城市"></a><figcaption><strong>手填城市</strong>定位未获允许时也能填城市。图中「小羽」与「苏州」为示例。</figcaption></figure>
</div><dl class="ob-times"><dt>0–2 秒</dt><dd>从今日手帐下方放大输入框，其他内容退到背景。</dd><dt>2–4.8 秒</dt><dd>逐字写出「和小林吃了海底捞，花了198元。」输入区随换行增高。</dd><dt>4.8–7.25 秒</dt><dd>发送后收回输入框，原句留在日常，分拣面板展开。</dd><dt>7.25–9.8 秒</dt><dd>小林、海底捞、198 元依次连到亲友、美食、记账。画面停在结果，可重播。</dd></dl><p class="ob-flow">开关只表示选择。点「继续」后再请求选中的权限。第四页只在点击定位时发起定位，保留城市名。设置中重看指引只走四页，随后回到本人今日。</p><h3>从示例到自己的今天</h3><p class="ob-note">示例按时间线展示，不含日记入口。选择「开启我的今天」后，先预览布局，再确定。</p><div class="ob-grid ob-two"><figure><a class="picture" data-light href="品牌/上岛指引/UI/05-sample.png"><img width="780" height="1688" loading="lazy" src="品牌/上岛指引/UI/05-sample.png" alt="示例 · 岛上的一天"></a><figcaption><strong>示例 · 岛上的一天</strong>首次登岛先看时间线。示例内容不会写进手帐。点「开启我的今天」进入布局设置。</figcaption></figure>
<figure><a class="picture" data-light href="品牌/上岛指引/UI/06-layout.png"><img width="780" height="1688" loading="lazy" src="品牌/上岛指引/UI/06-layout.png" alt="首页布局"></a><figcaption><strong>首页布局</strong>默认选中时间线。选一个首页样式或自定义，点「确定」进入自己的今天。</figcaption></figure>
</div></details><div class="ob-group ob-links"><a href="品牌/上岛指引/index.html#materials">15 份实装素材与原件</a><a href="品牌/上岛指引/资源索引.json">查看校验值</a><a href="#module-1">查看历史 UI 图谱</a></div></div></section>`);
    const entry = chapter.querySelector('.bm-tiles a[href="#module-1"]');
    if (entry) {
      entry.href = '#brand-onboarding';
      entry.dataset.search = '第一次上岛 引导页';
      entry.querySelector('img').src = 'board/live/ui/onboard-post-jj.webp';
      entry.querySelector('img').alt = '啾啾在码头招手';
      entry.querySelector('p').textContent = '回看 5.1 上岛指引与首次首页布局。';
    }
    const count = document.querySelector('.tabs a[href="#brand"] b');
    if (count?.textContent === '501') count.textContent = '521';
  }
}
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
