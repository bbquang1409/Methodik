$('lens').innerHTML=ic('search');
$('search').oninput=function(){
  let q=flat(this.value.trim());
  if(!q){nav();return}let matches=all.filter(c=>bilingual.get(c.id).includes(q));$('nav').innerHTML='<div class="label">'+matches.length+tr(' Treffer',' phần phù hợp')+'</div>'+matches.map(c=>link(c.id,'DLL '+c.n+' · '+c.no+' — '+c.title)).join('')+(!matches.length?tr('<p>Versuchen Sie ein kürzeres Stichwort.</p>','<p>Thử từ ngắn hơn hoặc tên tiếng Đức.</p>'):'')+index(q);$('nav').scrollTop=0};
