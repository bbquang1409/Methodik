const link=(id,label,cls='')=>`<a class="${cls}" href="#${id}" onclick="menu(false);
  if(view==='${id}'){event.preventDefault();render()}">${label}</a>`;
function ic(name, filled=false) {
  const path = 'assets/icons/' + name + (filled ? '-filled' : '') + '.svg';
  return '<img alt="" class="glyph" src="' + path + '">';
}
function menu(open){document.body.classList.toggle('open',open)}
function go(id){menu(false);
  if(location.hash==='#'+id)render();else location.hash=id}
function nav(){
$('nav').innerHTML=actions.slice(0,3).map(([id,k,t])=>link(id,ic(k)+t,id===view?'selected':'')).join('')+'<div class="label">'+tr('DLL-Bände','Bộ sách DLL')+'</div>'+books.map(b=>link(b.n+'-1',`<span class="num">${num(b.n)}</span>${titles[b.n]}`,cur?.n===b.n?'on':'')+(cur?.n===b.n?b.chap.map(c=>link(c.id,(state.done[c.id]?'✓ ':'')+(c.no==='PEP'?tr("PEP · Erkundung",'PEP · Khảo sát'):c.no+'. '+c.title),'sub '+(c===cur?'sel':''))).join(''):'')).join('');
$('tools').innerHTML=`<button onclick="go('about')">${ic('info')} ${tr("Quellen und Gestaltung","Nguồn và thiết kế")}</button><small>${tr("Gelesen · ","Đã đọc ")}${Object.keys(state.done).length} / 50${tr(" Abschnitte"," phần")}</small><div class="progress"><div style="width:${2*Object.keys(state.done).length}%"></div></div>`;
const s=$('nav').querySelector('.sel');
  if(!s)$('nav').scrollTop=0;
  if(s)$('nav').scrollTop=Math.max(0,s.offsetTop-$('nav').offsetTop-170);
}
function bar(){
$('top').innerHTML=`<button class="mobile" aria-label="${tr("Inhalt","Mục lục")}" onclick="menu(true)">${ic('menu')}</button><img class="mini-logo" src="assets/brand/methodik.webp?v=1.3.0" alt=""><span class="crumb"><b>Methodik</b>${versionLabel}<span class="trail">　/　${cur?'DLL '+num(cur.n)+' · '+(cur.ex?tr("Kap. ",'Ch. ')+cur.no:'PEP'):actions.find(a=>a[0]===view)?.[2]||tr("Suche",'Tìm kiếm')}</span></span>${updateControl()}<button id="lang" lang="${tr('vi','de')}" onclick="switchLang()">${tr('Tiếng Việt','Deutsch')}</button><button onclick="font(-1)" title="${tr("Schrift verkleinern","Giảm cỡ chữ")}">A−</button><button onclick="font(1)" title="${tr("Schrift vergrößern","Tăng cỡ chữ")}">A+</button>${cur?`<button title="${tr("Lesezeichen","Lưu chương")}" aria-label="${tr("Lesezeichen","Lưu chương")}" aria-pressed="${!!state.save[view]}" onclick="toggle('save')">${ic('mark',state.save[view])}</button>`:`<button class="icon" title="${tr("Weiterlesen","Đọc tiếp")}" onclick="go(state.last)">${ic('book')}</button>`}`;
$('thumb').innerHTML=`<button onclick="menu(true)">${ic('menu')} ${tr("Inhalt","Mục lục")}</button><button onclick="menu(true);$('search').focus()">${ic('search')}${tr(" Suche"," Tìm")}</button><button onclick="go('saved')">${ic('mark')} ${tr("Merkliste","Đã lưu")}</button>${updateControl()}`}
function font(d){state.size=Math.max(16,Math.min(25,state.size+d));document.body.style.setProperty('--size',state.size+'px');persist()}
function toggle(k){if(state[k][view])delete state[k][view];else state[k][view]=true;persist();bar();nav();
  if($('done'))$('done').innerHTML=doneLabel()}
const doneLabel=()=>ic('check')+(state.done[view]?tr("Gelesen",'Đã đọc xong'):tr("Als gelesen markieren",'Đánh dấu đã đọc'));
