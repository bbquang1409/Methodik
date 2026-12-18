function render(){
obs?.disconnect();$('search').value='';view=location.hash.slice(1)||state.last;
if(!get(view)&&!actions.some(a=>a[0]===view))view='1-1';
cur=get(view);
  if(cur&&state.last!==view){state.last=view;state.section='top';state.at=Date.now()}
document.title='Methodik · '+(cur?cur.title:actions.find(a=>a[0]===view)[2]);
$('body').innerHTML=cur?chapter(cur):'<div class="list">'+other()+'</div>';window.methodikLookup?.();bar();nav();font(0);window.scrollTo(0,0);
if(cur?.ex){obs=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting)document.querySelectorAll('.rail a').forEach(a=>a.classList.toggle('current',a.hash==='#'+e.target.id))},{rootMargin:'-12% 0px -55%'});document.querySelectorAll('article section').forEach(s=>obs.observe(s))}
}
