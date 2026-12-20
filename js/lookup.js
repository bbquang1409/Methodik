// Local dictionary for the German reader. No notes or selected text leave the device.
(()=>{
  const root=$('body'), ui=window.FloatingUIDOM
  let defs=window.methodikReaderWords, groups=window.methodikReaderMarks
  if(!ui||!defs||!groups)return
  // Extend the dictionary loaded by the reader without changing its source files.
  function enrich(w,m){
const rows=`überprüfbar|An konkreten Beobachtungen lässt sich feststellen, ob die Aussage stimmt.|có thể kiểm chứng bằng những gì quan sát được
verlässlich|Die Lernenden können fest damit rechnen, dass ihnen diese Zeit zur Verfügung steht.|học viên biết chắc mình sẽ có khoảng thời gian này để chuẩn bị
überschaubar|Die Unterschiede sind so begrenzt, dass man sie gut miteinander vergleichen kann.|chỉ chọn vài điểm khác nhau để học viên dễ đối chiếu
sämtlich|Hier ist wirklich jedes unbekannte Wort gemeint, ohne Ausnahme.|tất cả các từ chưa biết, không sót từ nào
unmittelbar|Die Rückmeldung folgt direkt auf den Versuch, solange die Form noch präsent ist.|phản hồi ngay khi học viên vừa thử dùng mẫu câu
verdeutlichen|Etwas an einem Beispiel oder durch eine Handlung leichter verständlich machen.|làm rõ bằng ví dụ hoặc hành động
berichtigen|Eine fehlerhafte Angabe durch die richtige ersetzen.|sửa lại thông tin cho đúng
signalisieren|Durch die Wortwahl indirekt zeigen, dass man mit einer Situation vertraut ist.|qua cách nói, cho thấy mình biết cách ứng xử trong tình huống đó
erleichtern|Dafür sorgen, dass jemand eine Aufgabe mit weniger Mühe bewältigt.|giúp học viên làm việc đó dễ hơn
eindeutig|So klar, dass nur eine Deutung möglich ist.|rõ ràng, không thể hiểu theo hai cách
vorgegeben|Schon vor der Bearbeitung festgelegt. Die Lernenden wählen diesen Teil nicht selbst.|đã được ấn định sẵn trong bài
nachvollziehbar|So dargestellt, dass andere den Gedankengang oder die einzelnen Schritte verstehen können.|người khác có thể theo dõi và hiểu được từng bước
beobachtbar|Was jemand tut oder sagt, lässt sich direkt sehen oder hören.|có thể nhận ra qua lời nói hoặc hành động cụ thể
zugänglich|So gestaltet, dass auch Lernende auf diesem Sprachniveau die Aufgabe verstehen und bearbeiten können.|vừa sức để học viên ở trình độ này hiểu và làm được
bewältigen|Eine kommunikative Situation mit den verfügbaren sprachlichen Mitteln erfolgreich meistern.|dùng vốn tiếng mình có để xử lý được tình huống giao tiếp
vorhersehbar|Man kann schon im Voraus damit rechnen, dass etwas geschehen wird.|có thể lường trước
gegebenenfalls|Nur dann, wenn die Situation es erfordert.|nếu cần, tùy tình huống
angemessen|So, wie es zum Ziel oder zur jeweiligen Situation passt.|phù hợp với mục tiêu hoặc tình huống cụ thể
vorgesehen|Hier geht es darum, wie man ein Testergebnis deuten möchte.|theo cách người ra đề dự định diễn giải kết quả
erforderlich|Ohne diese Hilfe gelingt die Aufgabe noch nicht.|mức hỗ trợ học viên còn cần để làm được bài`.split('\n').map(x=>x.split('|'))
let hard=new Set('gegenüberstellen zusammenwirken zurückstellen erschließen präzisieren ausbleiben eingrenzen auseinandergehen voraussetzen berücksichtigen herausgreifen ineinandergreifen heranziehen aufgreifen entnehmen vorwegnehmen gewichten beibehalten innehalten unterstellen preisgeben abwägen zurückgreifen abstimmen erfassen zuordnen einbeziehen abbilden ableiten begründen übertragen festhalten unterscheiden deuten einschätzen anknüpfen abweichen auswerten herausarbeiten anregen anpassen sich'.split(' ').filter(x=>x!=='sich'))
let n=0,h=0,f=0
for(let [s,a] of Object.values(m).flat()){
for(let hit of a){
let name=w[hit[2][0]][0]
if(hit[4]==='W'&&hard.has(name))hit[4]='H'
if(hit[4]==='W'&&/^(?:die |der |das )?(Angemessenheit|Verlässlichkeit|Begründbarkeit|Tragfähigkeit|Autonomieförderung|Behaviorismus|Informationsverarbeitung|Spracherwerb|Internationalismus|Hördurchgang|Kontrastakzent|Vokalqualität|Melodieverlauf|Registerangabe|Flexionsform|formelhafte Wendung|Informationslücke|Sprachmittlung|Förderbedarf|Handlungsorientierung|Kann-Beschreibung|Selbsteinschätzung|Binnendifferenzierung|Lerngelegenheit|Lehrphilosophie|Lernumgebung|Unterrichtsentwurf|Wertentscheidung|Lerngewohnheit|Paradoxie|Beobachtungsmodell|Aussageabsicht|Wortverbindung|Rollenverständnis|Lernfeld|Textwerkstatt|Unterrichtsreihe|Mikroprojekt|Lehraktivität|Gruppenbildung|Präsenzunterricht|Rollenverteilung|Gesprächsbeitrag|Verbstellung|trennbare Verb|Possessivartikel)$/.test(name))hit[4]='F'
}
for(let {0:t,index:i} of s.matchAll(/\p{L}+/gu)){
let x=t.toLowerCase(),k=rows.findIndex(([l])=>x===l||['e','en','em','es','er'].some(z=>l+z===x)||l.endsWith('en')&&l.slice(0,-2)+'t'===x)
if(x==='erleichtert')k=8
if(k<0)continue
let row=rows[k]
if(x==='unmittelbare')row=['unmittelbar','Gleich nach dem Vorbild sprechen die Lernenden das Gehörte nach.','nghe mẫu xong thì nhắc lại ngay']
if(k===2&&s.includes('Rahmen'))row=['überschaubar','Es gibt nur so viele Möglichkeiten, dass Kinder den Überblick behalten.','có vừa đủ lựa chọn để trẻ tự quyết mà không bị rối']
if(k===1&&x==='verlässliches')row=['verlässlich','Das gleiche Signal kündigt jedes Mal den Wechsel an.','tín hiệu được dùng nhất quán để trẻ biết sắp chuyển hoạt động']
if(k===13&&s.includes('Ergebnis'))row=['zugänglich','Die Gruppe kann das bisherige Ergebnis weiterhin einsehen.','cả nhóm vẫn xem lại được kết quả đã làm']
const prev=a.find(b=>b[0]<i+t.length&&b[0]+b[1].length>i)
if(prev){if(prev[0]===i&&prev[1]===t&&!prev[3]&&prev[4]!=='S')prev[4]='H';continue}
let id='H146_'+k+(row!==rows[k]?'b':'')
w[id]=row;a.push([i,t,[id],'','H']);n++
}
a.sort((b,c)=>b[0]-c[0])
let end=0
for(let [i,t,ids,p,b] of a){
if(i<end||s.slice(i,i+t.length)!==t||!ids.every(id=>w[id]?.length>=3))throw Error('Mốc từ cần kiểm tra · '+t)
end=i+t.length;h+=b==='H';f+=b==='F'
}
}
return {n,h,f}
}
  try{
    const [nextWords,nextMarks]=JSON.parse(JSON.stringify([defs,groups]))
    enrich(nextWords,nextMarks)
    defs=nextWords
    groups=nextMarks
  }catch(error){
    console.warn('Methodik: Basiswörterbuch aktiv.',error)
  }
  function contextLine(s,at){
    const pattern=/[^.!?]+(?:[.!?]+[“”»"]*|$)/gu
    for(const m of s.matchAll(pattern)){
      if(m.index<=at&&at<m.index+m[0].length)return m[0].trim()
    }
    return s
  }
  function syncTabs(w){
    const visible=mode==='all'||mode==='focus'&&w.classList.contains('word-F')||mode==='hard'&&w.classList.contains('word-H')
    w.tabIndex=visible&&!w.classList.contains('word-known')&&!w.classList.contains('word-repeat')?0:-1
  }
  let mode='focus'
  try{
    mode=localStorage.getItem('methodik.lookupMode')||(localStorage.getItem('methodik.words')==='off'?'off':'focus')
  }catch{}
  if(!['focus','hard','all','quiet','off'].includes(mode))mode='focus'
  const card=document.createElement('div')
  card.className='word-card';card.hidden=true
  card.setAttribute('role','dialog');card.setAttribute('aria-label','Wörterbuch')
  card.innerHTML='<button class="word-close" aria-label="Schließen">×</button><div class="word-copy" role="button" tabindex="0" aria-expanded="false" aria-description="Antippen für die vietnamesische Bedeutung"></div>'
  document.body.append(card)
  const copy=card.querySelector('.word-copy')
  const knownKey='methodik.known.v1'
  let known=new Set()
  try{
    const saved=JSON.parse(localStorage.getItem(knownKey)||'[]')
    if(Array.isArray(saved))known=new Set(saved.filter(x=>typeof x==='string'))
  }catch{}
  const learned=document.createElement('button')
  learned.type='button'
  learned.className='word-learned'
  const hint=document.createElement('small')
  hint.className='word-status'
  hint.setAttribute('role','status')
  card.append(learned,hint)
  function updateKnown(){
    for(const w of root.querySelectorAll('.word-hit')){w.classList.toggle('word-known',known.has(w.dataset.sense));syncTabs(w)}
    if(!current)return
    const yes=known.has(current.dataset.sense)
    learned.textContent=yes?'Wieder markieren':'Kenne ich schon'
    learned.setAttribute('aria-pressed',String(yes))
  }
  learned.onclick=()=>{
    if(!current)return
    const key=current.dataset.sense
    if(known.has(key))known.delete(key);else known.add(key)
    updateKnown()
    try{
      localStorage.setItem(knownKey,JSON.stringify([...known]))
      hint.textContent=known.has(key)?'Markierung entfernt. Das Wort bleibt antippbar.':'Markierung wieder aktiviert.'
    }catch{hint.textContent='Nur für diese Sitzung gespeichert.'}
  }
  let current,cleanup,leaveTimer,entered=false,serial=0,keyboard=false
  function close(restore=false){
    clearTimeout(leaveTimer);leaveTimer=null;serial++;cleanup?.();cleanup=null
    if(current){
      root.querySelectorAll('.word-related').forEach(w=>w.classList.remove('word-related'))
      current.setAttribute('aria-expanded','false')
      if(restore)current.focus({preventScroll:true})
    }
    card.hidden=true;current=null
  }
  function translate(on){
    copy.setAttribute('aria-expanded',String(on))
    copy.querySelectorAll('[lang=vi]').forEach(el=>el.hidden=!on)
  }
  function show(el,e){
    if(el===current){close();return}
    close()
    entered=false;current=el;keyboard=e.detail===0
    el.setAttribute('aria-expanded','true')
    if(el.dataset.pair)el.parentElement.querySelectorAll('.word-hit').forEach(w=>{
      if(w!==el&&w.dataset.pair===el.dataset.pair)w.classList.add('word-related')
    })
    copy.replaceChildren();hint.textContent="";updateKnown()
    const entries=el._entries
    for(const item of entries){
      const box=document.createElement('div')
      for(const [tag,txt,cls] of [['strong',item.name],['small',item.kind],['small','Bedeutung','sense-label'],['p',item.ex],['small',item.label,'sense-label'],['p',item.quote,'context-line'],['p',item.context,'context-line'],['p',item.vi,'vi']]){
        if(!txt)continue
        const line=document.createElement(tag);line.textContent=txt
        if(cls==='vi'){line.lang='vi';line.hidden=true}
        else if(cls)line.className=cls
        box.append(line)
      }
      copy.append(box)
    }
    translate(false);card.style.visibility='hidden';card.hidden=false;card.scrollTop=0
    let placement='bottom-start'
    const stamp=serial
    const update=async()=>{
      if(stamp!==serial)return
      const r=el.getBoundingClientRect(),top=$('top').getBoundingClientRect().bottom
      const bottom=$('thumb').offsetHeight
      if(!el.isConnected||r.bottom<=top||r.top>=innerHeight-bottom){close();return}
      const padding={top:top+6,bottom:bottom+6,left:10,right:10}
      const result=await ui.computePosition(el,card,{strategy:'fixed',placement,middleware:[
        ui.inline(),ui.offset(8),ui.flip({padding, fallbackPlacements:[placement==='bottom-start'?'top-start':'bottom-start']}),
        ui.shift({padding}),ui.size({padding,apply({availableHeight,availableWidth}){
          if(stamp!==serial)return
          card.style.maxHeight=Math.max(72,Math.floor(availableHeight))+'px'
          card.style.maxWidth=Math.max(130,Math.floor(availableWidth))+'px'
        }})
      ]})
      if(stamp!==serial)return
      placement=result.placement
      Object.assign(card.style,{left:result.x+'px',top:result.y+'px',visibility:'visible'})
    }
    cleanup=ui.autoUpdate(el,card,update)
    if(keyboard)update().then(()=>{if(stamp===serial)copy.focus({preventScroll:true})})
  }
  card.querySelector('.word-close').onclick=()=>close(keyboard)
  copy.onclick=()=>translate(true)
  copy.onkeydown=e=>{
    if(e.key==='Enter'||e.key===' '){e.preventDefault();translate(true)}
  }
  // Let the pointer travel from the word across the small gap to the card.
  function cancelLeave(){clearTimeout(leaveTimer);leaveTimer=null}
  function leave(e){
    if(!current||keyboard||e.pointerType!=='mouse'||leaveTimer!=null)return
    leaveTimer=setTimeout(()=>close(),140)
  }
  document.addEventListener('pointermove',e=>{
    if(!current||e.pointerType!=='mouse')return
    if(card.contains(e.target)){entered=true;return cancelLeave()}
    if(entered)return leave(e)
    if(current.contains(e.target))return cancelLeave()
    const a=current.getBoundingClientRect(),b=card.getBoundingClientRect()
    const y=b.top>=a.bottom?[a.bottom,b.top]:[b.bottom,a.top]
    if(e.clientY>=y[0]&&e.clientY<=y[1]&&e.clientX>=Math.min(a.left,b.left)&&e.clientX<=Math.max(a.right,b.right))return cancelLeave()
    leave(e)
  },true)
  document.documentElement.addEventListener('pointerleave',leave)
  card.addEventListener('pointerenter',cancelLeave)
  document.addEventListener('pointerdown',e=>{if(current&&!card.contains(e.target)&&!current.contains(e.target))close()},true)
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&current){e.preventDefault();close(true)}},true)
  document.addEventListener('focusin',e=>{if(current&&!card.contains(e.target)&&!current.contains(e.target))close()})
  root.addEventListener('click',e=>{
    const word=e.target.closest('.word-hit')
    if(word&&getSelection().isCollapsed)show(word,e)
  })
  root.addEventListener('keydown',e=>{
    if(e.target.matches('.word-hit')&&['Enter',' '].includes(e.key)){e.preventDefault();e.target.click()}
  })
  function mark(container,items,header=false){
    if(!container)return
    const walker=document.createTreeWalker(container,NodeFilter.SHOW_TEXT),nodes=[]
    while(walker.nextNode()){
      const n=walker.currentNode
      if(!n.parentElement.closest('button,textarea,summary,small,.key b,.example .over,.sref,.word-hit'))nodes.push(n)
    }
    for(const node of nodes){
      const text=node.data
      const match=items.find(([s])=>s===text.trim()||header&&text.includes('　/　'+s+'　·'))
      if(!match)continue
      const [s,hits]=match,offset=text.indexOf(s),frag=document.createDocumentFragment()
      let pos=0
      const first=new Map()
      for(const [a,str,ids,pair,type] of hits){
        const i=a+offset
        if(i<pos||text.slice(i,i+str.length)!==str)continue
        const el=document.createElement('span')
        if(!ids.length||!ids.every(id=>Array.isArray(defs[id])&&defs[id].length>=3))continue
        const [lemma,definition]=defs[ids[0]]
        const sense=lemma+' · '+definition
        const repeated=first.has(sense)&&(!pair||first.get(sense)!==pair)
        if(!first.has(sense))first.set(sense,pair)
        el.dataset.sense=sense
        el.className='word-hit word-'+type+(repeated?' word-repeat':'')+(known.has(sense)?' word-known':'')
        el._entries=ids.map(id=>{
          const [name,ex,vi]=defs[id]
          const kind=type==='S'?'Gesprächsfunktion':pair?'Zusammengehörige Teile':type==='H'?'Wortschatz im Kontext':type==='F'?'Fachbegriff · DLL':'Im Kontext'
          const key=name.replace(/^(der|die|das) /,'')
          const term=window.methodikTerms?.[name]||window.methodikTerms?.[key]
          const pilot=cur?.id==='4-1'
          const meaning=term?.[1]||ex
          const context=pilot&&term?.[2]||((term&&meaning!==ex)?ex:'')
          const quote=contextLine(s,a)
          return {name,ex:meaning,vi:pilot&&term?.[2]?term[0]:vi,kind,context,quote,label:/[.!?]/.test(s)?'Im Satz':'Im Abschnitt'}
        })
        el.textContent=str
        el.dataset.word=el._entries[0].name
        if(pair)el.dataset.pair=pair
        el.setAttribute('role','button');el.setAttribute('aria-expanded','false')
        el.setAttribute('aria-haspopup','dialog');syncTabs(el)
        frag.append(text.slice(pos,i),el);pos=i+str.length
      }
      if(pos){frag.append(text.slice(pos));node.replaceWith(frag)}
    }
  }
  function mount(){
    close()
    const article=root.querySelector('article')
    if(!de||!article||!cur||article.querySelector('.word-toggle'))return
    const control=document.createElement('select')
    control.className='word-toggle'
    control.setAttribute('aria-label','Wörterbuch und Markierungen')
    for(const [value,label] of [['focus','Fachbegriffe DLL'],['hard','Schwierige Wörter'],['all','Alle Wörter'],['quiet','Lesemodus'],['off','Wörterbuch aus']]){
      control.add(new Option(label,value))
    }
    control.value=mode
    const line=article.querySelector('.over'),header=document.createElement('span')
    header.append(...line.childNodes);line.append(header,control);line.classList.add('word-line')
    function paint(){
      root.dataset.lookup=mode
      if(mode==='off'){
        root.querySelectorAll('.word-hit').forEach(w=>w.replaceWith(w.textContent))
        root.normalize()
      }else if(!article.querySelector('.word-hit')){
        mark(root.querySelector('.mast'),groups[cur.n+'-b']||[])
        mark(article,groups[cur.id]||[],true)
      }
      if(mode!=='off')updateKnown()
    }
    control.onchange=()=>{
      close();mode=control.value;paint()
      try{localStorage.setItem('methodik.lookupMode',mode)}catch{}
    }
    paint()
  }
  window.methodikLookup=mount
  mount()
})()
