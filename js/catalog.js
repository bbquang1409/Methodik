const all=[];for(const b of books){b.chap.forEach((c,i)=>{c.id=b.n+'-'+(i+1);c.no=i+1;c.n=b.n;all.push(c)});let [p,q,a]=b.pep;let c={id:b.n+'-p',no:'PEP',n:b.n,p,title:'Praxiserkundungsprojekt',q,key:a,parts:[]};b.chap.push(c);all.push(c)}
const get=id=>all.find(x=>x.id==id);
let cur,view,obs;
