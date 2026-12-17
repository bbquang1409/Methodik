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
$('nav').innerHTML=actions.slice(0,3).map(([id,k,t])=>link(id,ic(k)+t,id===view?'selected':'')).join('')+'<div class="label">Bộ sách DLL</div>'+books.map(b=>link(b.n+'-1',`<span class="num">${num(b.n)}</span>${titles[b.n]}`,cur?.n===b.n?'on':'')+(cur?.n===b.n?b.chap.map(c=>link(c.id,(state.done[c.id]?'✓ ':'')+(c.no==='PEP'?'PEP · Khảo sát':c.no+'. '+c.title),'sub '+(c===cur?'sel':''))).join(''):'')).join('');
$('tools').innerHTML=`<button onclick="go('about')">${ic('info')} Nguồn và thiết kế</button><small>Đã đọc ${Object.keys(state.done).length} / 50 phần</small><div class="progress"><div style="width:${2*Object.keys(state.done).length}%"></div></div>`;
const s=$('nav').querySelector('.sel');
  if(!s)$('nav').scrollTop=0;
  if(s)$('nav').scrollTop=Math.max(0,s.offsetTop-$('nav').offsetTop-170);
}
function bar(){
$('top').innerHTML=`<button class="mobile" aria-label="Mục lục" onclick="menu(true)">${ic('menu')}</button><span class="crumb"><b>Methodik</b>　/　${cur?'DLL '+num(cur.n)+' · '+(cur.ex?'Ch. '+cur.no:'PEP'):actions.find(a=>a[0]===view)?.[2]||'Tìm kiếm'}</span><button onclick="font(-1)" title="Giảm cỡ chữ">A−</button><button onclick="font(1)" title="Tăng cỡ chữ">A+</button>${cur?`<button title="Lưu chương" aria-label="Lưu chương" aria-pressed="${!!state.save[view]}" onclick="toggle('save')">${ic('mark',state.save[view])}</button>`:`<button class="icon" title="Đọc tiếp" onclick="go(state.last)">${ic('book')}</button>`}`;
$('thumb').innerHTML=`<button onclick="menu(true)">${ic('menu')} Mục lục</button><button onclick="menu(true);$('search').focus()">${ic('search')} Tìm</button><button onclick="go('saved')">${ic('mark')} Đã lưu</button>`}
function font(d){state.size=Math.max(16,Math.min(25,state.size+d));document.body.style.setProperty('--size',state.size+'px');persist()}
function toggle(k){if(state[k][view])delete state[k][view];else state[k][view]=true;persist();bar();nav();
  if($('done'))$('done').innerHTML=doneLabel()}
const doneLabel=()=>ic('check')+(state.done[view]?'Đã đọc xong':'Đánh dấu đã đọc');
