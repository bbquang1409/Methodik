let de = state.lang !== 'vi';
const tr = (german,vietnamese) => de ? german : vietnamese;
const viBooks = JSON.parse(JSON.stringify(books));
const viTitles = titles.slice(), viActions = actions.map(a=>a[2]);
const bilingual = new Map();
function applyLanguage(){
  document.documentElement.lang=tr('de','vi');
  const search=$('search'), close=document.querySelector('.brand button');
  search.placeholder=tr('In 10 Bänden suchen…','Tìm trong 10 cuốn…');
  search.setAttribute('aria-label',search.placeholder);
  close.title=tr('Schließen','Đóng');
  close.setAttribute('aria-label',close.title);
  actions.forEach((a,i)=>a[2]=tr(deActions[i],viActions[i]));
  books.forEach((book,i)=>{
    const g=deBooks[i],v=viBooks[i];
    book.sub=tr(g.sub,v.sub);
    titles[i+1]=tr(g.short,viTitles[i+1]);
    book.chap.forEach((c,j)=>{
      const gc=g.chap[j],vc=v.chap[j];
      if(!bilingual.has(c.id)) bilingual.set(c.id,flat([book.title,g.short,v.sub,g.sub,viTitles[i+1],'dll '+book.n,JSON.stringify(gc),JSON.stringify(vc)].join(' ')));
      Object.assign(c,tr(gc,vc));
    });
  });
}
function switchLang(){
  const body=$('body'), query=$('search').value;
  const blocks=()=>Array.from(body.querySelectorAll('h1,.mast p,article .over,h2,.key,h3,section small,section p,blockquote,li,summary,textarea,footer,.list p,.line,.links,.example details[open]'));
  const details=()=>Array.from(body.querySelectorAll('details'));
  const open=details().map(d=>d.open);
  const y=$('top').getBoundingClientRect().bottom+10;
  const before=blocks().map(e=>e.getBoundingClientRect());
  const index=before.findIndex(r=>r.height && r.bottom>y);
  const r=before[index], offset=r?y-r.top:0;
  const top=window.scrollY;
  de=!de;state.lang=de?'de':'vi';
  applyLanguage();
  render();
  details().forEach((d,i)=>d.open=!!open[i]);
  if(query){$('search').value=query;$('search').oninput()}
  const after=blocks()[index]?.getBoundingClientRect();
  if(top && after)window.scrollTo({top:window.scrollY+after.top-y+(offset>0?offset/r.height*after.height:offset),behavior:'instant'});
  $('lang').focus({preventScroll:true});
}
applyLanguage();
