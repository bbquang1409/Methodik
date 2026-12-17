$('lens').innerHTML=ic('search');
$('search').oninput=function(){
  let q=flat(this.value.trim());
  if(!q){nav();return}let matches=all.filter(c=>flat(JSON.stringify(c)+' '+books[c.n-1].title+' '+titles[c.n]+' dll '+c.n).includes(q));$('nav').innerHTML='<div class="label">'+matches.length+' phần phù hợp</div>'+matches.map(c=>link(c.id,'DLL '+c.n+' · '+c.no+' — '+c.title)).join('')+(!matches.length?'<p>Thử từ ngắn hơn hoặc tên tiếng Đức.</p>':'')+index(q);$('nav').scrollTop=0};
