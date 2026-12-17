window.onhashchange=render;window.onkeydown=e=>{if(e.key==='Escape')menu(false);
  if(e.key==='/'&&!['INPUT','TEXTAREA'].includes(e.target.tagName)){e.preventDefault();
  if(innerWidth<=880)menu(true);$('search').focus()}};
window.onbeforeprint=()=>{$('paper').innerHTML=all.map(c=>content(c,true)).join('')};window.onafterprint=()=>{$('paper').innerHTML=''};render();
