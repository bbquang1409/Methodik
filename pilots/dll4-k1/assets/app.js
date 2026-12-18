'use strict'
const $=x=>document.querySelector(x),main=$('main'),dlg=$('dialog'),key='Methodik.DLL4.K1.pilot.1',blocks=[...parta,...partb,...partc]
const esc=x=>x.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function shuffle(prev){
 let arr=[0,1,2]
 do {for(let i=2;i;i--){let j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}}while(prev&&prev.join()==arr.join())
 return arr
}
const fresh=old=>quiz.map((_,i)=>({order:shuffle(old?.[i]?.order),choice:null}))
let s={schema:key,vi:0,unit:0,done:Array(7).fill(false),notes:Array(8).fill(''),answers:fresh(),q:0}
const integer=(x,n)=>Number.isInteger(x)&&x>=0&&x<n
function validate(x){
 const arr=(a,n,f)=>Array.isArray(a)&&a.length===n&&a.every(f)
 if(!x||x.schema!==key||!integer(x.vi,2)||!integer(x.unit,7)||!integer(x.q,12)||!arr(x.notes,8,n=>typeof n==='string'&&n.length<=20000)||!arr(x.done,7,v=>typeof v==='boolean')||!arr(x.answers,12,a=>a&&arr(a.order,3,j=>integer(j,3))&&new Set(a.order).size===3&&(a.choice===null||integer(a.choice,3))))throw Error()
 return x
}
let warn=false,mode='home',timer,query='',opened=new Set()
try{let data=localStorage.getItem(key);if(data)s=validate(JSON.parse(data))}catch{warn=true}
const t=(a,b)=>s.vi?b:a,l=(a,i)=>a[i+s.vi],ref=p=>t('S. ','Tr. ')+p+' · PDF '+p.split('–').map(x=>Number(x)+1).join('–')
function toast(a){clearTimeout(timer);$('#msg').textContent=a;timer=setTimeout(()=>$('#msg').textContent='',3000)}
function save(){try{if(warn)throw Error();localStorage.setItem(key,JSON.stringify(s))}catch{warn=true;toast(t('Nicht gespeichert. Bitte JSON exportieren.','Chưa lưu được. Hãy xuất JSON.'))}}
const btn=(act,label,cls='')=>'<button class="'+cls+'" data-act="'+act+'">'+label+'</button>'
const tag=(text,p)=>'<div class="tag"><span>'+text+'</span><span>'+ref(p)+'</span></div>'
const mark=i=>s.done[i]?'✓ ':''
const toc=()=>route.map((r,i)=>btn('read'+i,mark(i)+(i?r[0]:'00')+' · '+l(r,2),mode==='read'&&i===s.unit?'active':'')).join('')
function note(i){return '<section id="note"><label for="memo">'+t('Meine Erfahrung','Ghi chú của tôi')+'</label><p>'+(i===7?t('Was würden Sie beim zweiten Versuch verändern?','Bạn sẽ thay đổi gì khi thử lần hai?'):l(route[i],8))+'</p><textarea id="memo" maxlength="20000">'+esc(s.notes[i])+'</textarea><small>'+t('DE und VI teilen diese Notiz. Lokal in diesem Browser.','Hai ngôn ngữ dùng chung ghi chú trên trình duyệt này.')+'</small></section>'}
function home(){return '<div class="hero" id="intro"><small>DLL 4　/　'+t('Kapitel 1','Chương 1')+'　·　'+ref('8–47')+'</small><h1>'+t('Aufgaben und Übungen im Fremd&shy;sprachen&shy;unterricht','Nhiệm vụ và bài luyện trong dạy ngoại ngữ')+'</h1><p>'+t('Warum gelingt die Übung, aber das Gespräch stockt? Untersuchen Sie eine Unterrichtsstunde vom Lernziel bis zum zweiten Versuch.','Vì sao làm đúng bài mà nói vẫn khựng? Hãy phân tích một tiết học từ lúc đặt mục tiêu đến lần thử lại.')+'</p>'+btn('read'+s.unit,(s.done.some(Boolean)||s.unit?t('Weiterlesen','Đọc tiếp'):t('Einstieg lesen','Bắt đầu đọc'))+' →')+'</div><section id="plan"><h2>'+t('Leseweg','Lộ trình đọc')+' · '+s.done.filter(Boolean).length+'/7</h2><progress value="'+s.done.filter(Boolean).length+'" max="7"></progress><p class="guide">'+t('Drei Sitzungen à ca. 30 Minuten. Zuerst Einstieg und 1.1, dann 1.2 mit Test, zuletzt der Praxistransfer.','Gợi ý ba buổi, mỗi buổi khoảng 30 phút. Đọc mở đầu và 1.1, tiếp theo 1.2 cùng bài kiểm tra, cuối cùng thực hành.')+'</p></section>'+route.map((r,i)=>'<div class="list" id="r'+i+'">'+btn('read'+i,'<small>'+(i?r[0]:t('Einstieg','Mở đầu'))+'　·　'+ref(r[1])+'</small><b>'+mark(i)+l(r,2)+'</b><span class="guide">'+l(r,6)+'</span>')+'</div>').join('')+'<section id="source"><h3>'+t('Zur Lektüre','Về bản đọc')+'</h3><p>'+t('Eigenständige deutschsprachige Zusammenfassung mit vietnamesischer Lesehilfe. Buchbeispiele sind nacherzählt. Bei Methodik-Beiträgen verweisen die Seiten auf die didaktische Grundlage. Seitenzählung dieser Ausgabe mit 186 PDF-Seiten.','Bản tổng hợp viết từ nguồn tiếng Đức, có phần tiếng Việt hỗ trợ. Ví dụ sách được kể lại. Với phần Methodik tự soạn, số trang chỉ cơ sở phương pháp. Bản đối chiếu có 186 trang PDF.')+'</p>DLL 4 · Aufgaben, Übungen, Interaktion<br>Methodik · Pilot 0.1</section>'}
function read(){
 let i=s.unit,r=route[i]
 return '<section id="lead">'+btn('contents',t('☰ Kapitelübersicht','☰ Mục lục'))+'<div style="height:16px"></div>'+tag(i?r[0]:t('Einstieg','Mở đầu'),r[1])+'<h1>'+l(r,2)+'</h1><h3>'+l(r,4)+'</h3>'+btn('think',t('Leitgedanke ↕','Ý dẫn đường ↕'))+'<p id="hint" hidden>'+l(r,6)+'</p></section>'+blocks.map(([u,p,k,...b],j)=>+u!==i?'':'<article id="b'+j+'" class="'+k.toLowerCase()+'">'+tag(({D:t('DLL 4 · sinngemäß','DLL 4 · Diễn giải'),B:t('Buchbeispiel · nacherzählt','Ví dụ sách · Kể lại'),M:t('Methodik · eigenes Beispiel','Methodik · Ví dụ tự soạn')})[k],p)+'<h3>'+l(b,0)+'</h3><p>'+l(b,2)+'</p></article>').join('')+note(i)+'<footer id="foot"><div class="row">'+btn('finish',s.done[i]?t('✓ Gelesen','✓ Đã đọc'):t('Als gelesen markieren','Đánh dấu đã đọc'),s.done[i]?'good':'')+(i?btn('test'+(i-1)*2,t('Zum Test','Làm thử')):'')+'</div><div class="row" style="margin-top:16px">'+btn(i?'read'+(i-1):'home','← '+t('Zurück','Trước'))+btn(i===6?'practice':'read'+(i+1),(i===6?t('Praxis','Áp dụng'):l(route[i+1],2))+' →','primary')+'</div></footer>'
}
function glossary(){return '<h1>'+t('Fachlexikon','Thuật ngữ')+'</h1><p>'+t('27 Kurzdefinitionen von Methodik. Die Seiten zeigen die Besprechung im Kapitel.','27 định nghĩa ngắn do Methodik soạn. Trang dẫn về nơi bàn khái niệm trong chương.')+'</p><input id="search" type="search" aria-label="Suche" placeholder="'+t('Begriff oder Notiz suchen','Tìm thuật ngữ hoặc ghi chú')+'" value="'+esc(query).replaceAll('"','&quot;')+'"><div id="results"></div>'}
function results(){
 const norm=x=>x.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('đ','d'),has=x=>norm(x).includes(norm(query.trim()))
 $('#results').innerHTML=(s.notes.map((n,i)=>n&&has(n)?'<div id="n'+i+'" class="list">'+btn('note'+i,'✎ '+(i===7?t('Praxis','Áp dụng'):l(route[i],2))+' · '+esc(n.slice(0,95)))+'</div>':'').join('')+terms.map(([u,p,k,d,v],i)=>has([k,d,v].join(' '))?'<article id="t'+i+'">'+tag(route[u][0],p)+'<h3>'+k+'</h3><p>'+d+'</p><details '+(opened.has(i)?'open':'')+' data-term="'+i+'"><summary>Tiếng Việt</summary>'+v+'</details>'+btn('read'+u,t('Nachlesen','Đọc mục')+' ↗')+'</article>':'').join(''))||t('Kein Treffer','Không có kết quả')
}
function test(){
 let a=s.answers[s.q],[u,p,de,vi,opts]=quiz[s.q],picked=a.choice!==null,score=s.answers.filter(x=>x.choice===0).length,count=s.answers.filter(x=>x.choice!==null).length
 return '<section id="quiz">'+tag('Methodik · '+t('Eigener Test','Tự soạn'),p)+'<small>'+t('Frage','Câu')+' '+(s.q+1)+'/12　·　'+count+' '+t('beantwortet','đã làm')+'　·　'+score+' '+t('richtig','đúng')+'</small><progress value="'+count+'" max="12"></progress><h2>'+t(de,vi)+'</h2><div class="list">'+a.order.map((j,k)=>btn('pick'+j,(picked?j===0?'✓ ':j===a.choice?'× ':'':'')+'ABC'[k]+'. '+l(opts[j],0),picked?j===0?'good':j===a.choice?'bad':'':'')).join('')+'</div></section>'+(picked?'<section id="feedback"><h3>'+t(a.choice?'Noch einmal nachdenken':'Richtig',a.choice?'Xem lại lập luận':'Chính xác')+'</h3>'+a.order.map((j,k)=>'<p><b>'+'ABC'[k]+' '+(j?'×':'✓')+'</b>　'+l(opts[j],2)+'</p>').join('')+btn('read'+u,route[u][0]+' · '+ref(p))+'</section>':'')+'<footer id="foot"><div class="row">'+(s.q?btn('test'+(s.q-1),'←'):'')+(s.q<11?btn('test'+(s.q+1),t('Weiter','Tiếp')+' →','primary'):count<12?btn('test'+s.answers.findIndex(x=>x.choice===null),t('Offene Frage','Câu chưa làm')):btn('practice',t('Praxis','Áp dụng'),'primary'))+btn('reset',t('Neuer Versuch','Làm lại'))+'</div></footer>'
}
function practice(){
 return '<div class="hero" id="intro"><small>Methodik · '+t('Eigener Unterrichtsentwurf','Giáo án tự soạn')+' · '+ref('40–47')+'</small><h1>'+t('Schichten tauschen','Đổi ca')+'</h1>A2 · Ausbildung · 30 min</div>'+praxis.map(([m,a,b,c,d],i)=>'<article id="p'+i+'"><small>0'+(i+1)+'　/　'+m+' min</small><h2>'+t(a,b)+'</h2><p>'+t(c,d)+'</p>'+(i===3?'<details name="role"><summary>A · Linh</summary>Du brauchst am Dienstag von 14 bis 18 Uhr frei. Bitte Ben, deine Schicht zu übernehmen. Mittwoch hast du Schule, Freitag kannst du ab 12 Uhr einspringen.</details><details name="role"><summary>B · Ben</summary>Dienstag kannst du ab 14 Uhr arbeiten. Du möchtest dafür Mittwoch von 8 bis 12 Uhr oder Freitag von 13 bis 17 Uhr frei haben. Frag zuerst nach Mittwoch.</details><details><summary>'+t('Möglicher Dialog','Hội thoại tham khảo')+'</summary>– Ben, kannst du Dienstag von zwei bis sechs für mich arbeiten?<br>– Ja, wenn du Mittwoch von acht bis zwölf übernimmst.<br>– Da habe ich Schule. Geht es auch am Freitag?<br>– Klar, von dreizehn bis siebzehn Uhr.<br>– Also du am Dienstag von 14 bis 18 Uhr und ich am Freitag von 13 bis 17 Uhr?<br>– Genau.</details>':i===5?'<details><summary>'+t('Lösung prüfen','Đối chiếu')+'</summary>11–13 Uhr · '+t('Die Stunde vor zehn reicht nicht aus.','Khoảng trước 10 giờ chỉ có một tiếng.')+'</details>':'')+'</article>').join('')+note(7)+btn('read6','← 1.2.3')
}
function render(){
 document.documentElement.lang=t('de','vi');$('#lang').textContent=t('Tiếng Việt','Deutsch')
 $('nav').innerHTML=['home','read','gloss','test','practice'].map((k,i)=>btn(k,t(['Start','Lesen','Lexikon','Test','Praxis'][i],['Tổng quan','Đọc','Từ điển','Quiz','Áp dụng'][i]),k===mode?'active':'')).join('')
 $('#toc').innerHTML=toc()
 main.innerHTML=(warn?'<p>'+t('Speicherproblem. Bitte exportieren.','Lỗi lưu. Hãy xuất JSON.')+'</p>':'')+({home,read,gloss:glossary,test,practice}[mode])()+'<footer id="backup"><small>Methodik · 0.1　/　'+t('Notizen, Lesestand und Test','Ghi chú, tiến độ và quiz')+'</small><div class="row">'+btn('export',t('JSON sichern','Xuất JSON'))+btn('import',t('JSON laden','Nhập JSON'))+'</div></footer>'
 if(mode==='gloss')results()
 if(mode==='test'&&s.answers[s.q].choice!==null)document.querySelectorAll('[data-act^=pick]').forEach(b=>b.disabled=true)
}
function flip(){
 const top=scrollY===0
 const mid=innerHeight/2, els=[...main.querySelectorAll('[id]')].filter(e=>e.id!=='results'&&e.getBoundingClientRect().height)
 const rect=e=>e.getBoundingClientRect(),distance=e=>Math.max(rect(e).top-mid,mid-rect(e).bottom,0)
 const el=els.sort((a,b)=>distance(a)-distance(b))[0],id=el?.id,ratio=el?(mid-rect(el).top)/rect(el).height:0
 const states=[...main.querySelectorAll('details')].map(e=>e.open),show=$('#hint')&&!$('#hint').hidden
 s.vi=1-s.vi;save();render()
 main.querySelectorAll('details').forEach((e,i)=>e.open=states[i])
 if(show)$('#hint').hidden=false
 if(top){scrollTo(0,0);return}
 if(id){const n=document.getElementById(id);if(n)scrollBy(0,rect(n).top+ratio*rect(n).height-mid)}
}
$('#lang').onclick=flip
function go(v){mode=v;save();render();scrollTo(0,0)}
document.addEventListener('click',e=>{
 let a=e.target.closest('[data-act]')?.dataset.act;if(!a)return
 if(dlg.open)dlg.close()
 const i=Number(a.match(/\d+$/)?.[0])
 if(a==='contents'||a==='read'&&mode==='read'){$('dialog div').innerHTML='<div class="list">'+toc()+'</div>';dlg.showModal();return}
 if(a.startsWith('read')){if(integer(i,7))s.unit=i;go('read')}
 else if(a.startsWith('test')){if(integer(i,12))s.q=i;go('test')}
 else if(a==='think')$('#hint').hidden=!$('#hint').hidden
 else if(a==='finish'){s.done[s.unit]=!s.done[s.unit];e.target.textContent=s.done[s.unit]?t('✓ Gelesen','✓ Đã đọc'):t('Als gelesen markieren','Đánh dấu đã đọc');e.target.className=s.done[s.unit]?'good':'';$('#toc').innerHTML=toc();save()}
 else if(a.startsWith('note')){if(i<7)s.unit=i;go(i===7?'practice':'read');$('#note').scrollIntoView()}
 else if(a.startsWith('pick')){if(s.answers[s.q].choice!==null)return;s.answers[s.q].choice=i;save();render();$('#feedback').scrollIntoView({block:'nearest'})}
 else if(a==='reset'){if(confirm(t('Alle zwölf Antworten zurücksetzen?','Làm lại cả 12 câu?'))){s.answers=fresh(s.answers);s.q=0;go('test')}}
 else if(a==='export'){
 let link=document.createElement('a');link.download='Methodik-DLL4-K1-'+Date.now()+'.json';link.href=URL.createObjectURL(new Blob([JSON.stringify(s,null,2)],{type:'application/json'}));link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
 }
 else if(a==='import')$('#upload').click()
 else go(a)
})
main.oninput=e=>{if(e.target.id==='memo'){s.notes[mode==='practice'?7:s.unit]=e.target.value;save()}else if(e.target.id==='search'){query=e.target.value;results()}}
main.addEventListener('toggle',e=>{if(e.target.isConnected&&e.target.dataset.term){let n=+e.target.dataset.term;e.target.open?opened.add(n):opened.delete(n)}},true)
$('#upload').onchange=async e=>{
 let f=e.target.files[0];if(!f)return;e.target.value=''
 try{if(f.size>1200000)throw Error();let data=validate(JSON.parse(await f.text()))
 if(confirm(t('Lokale Notizen, Lesestand und Antworten durch diese Sicherung ersetzen?','Thay toàn bộ ghi chú, tiến độ và đáp án hiện có bằng bản sao này?'))){s=data;warn=false;go('home')}}
 catch{toast(t('Ungültige Datei. Nichts geändert.','Tệp không hợp lệ. Dữ liệu vẫn giữ nguyên.'))}
}
render()
