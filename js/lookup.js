// Local dictionary for the German reader. No notes or selected text leave the device.
(()=>{
  const root=$('body'), ui=window.FloatingUIDOM
  if(!ui||!window.methodikWords0||!window.methodikWords1)return
  const dict=new Map(), labels=['Nomen','Verb','Adjektiv / Adverb']
  function add(entry,forms){
    for(const f of forms.filter(Boolean)){
      const list=dict.get(f)||[]
      if(!list.includes(entry))list.push(entry)
      dict.set(f,list)
    }
  }
  for(const [name,aliases,ex,vi,type] of [...methodikWords0,...methodikWords1]){
    const base=name.replace(/^(der|die|das) /,'')
    const phrase=name.includes(' ')&&type!==0
    const forms=aliases.includes(' ' )&&['eine Entscheidung treffen','zur Verfügung stehen'].includes(name)?[aliases]:aliases.split(' ')
    const plural=['die Lernenden','die Lehrenden','die Jugendlichen'].includes(name)?'Plural':forms[0]?'Pl. '+forms[0]:''
    const kind=type===0?['Nomen',plural].filter(Boolean).join(' · '):phrase?'Wendung':type===2&&['anhand'].includes(name)?'Präposition':labels[type]
    add({name,kind,ex,vi},[base,...forms])
  }
  const articles='die die die das die die die die die die das die das die die die die die das der das die das die die die die die die das die die das'.split(' ')
  const singular={Lernstrategien:'Lernstrategie',Arbeitsformen:'Arbeitsform',Lernfelder:'Lernfeld',Lesestile:'Lesestil'}
  Object.keys(terms).forEach((word,i)=>{
    if(dict.has(word))return
    const base=singular[word]||word
    add({name:articles[i]+' '+base,kind:'DLL · Fachbegriff'+(base!==word?' · Pl. '+word:''),ex:deDefs[i],vi:defs[i]},[word,base,word.replace('-',' '),...(word==='Rückmeldung'?['Rückmeldungen']:[])])
  })
  const alternatives=Array.from(dict.keys()).filter(k=>k.includes(' ')).sort((a,b)=>b.length-a.length)
  const pattern=new RegExp('(?<![\\p{L}\\p{M}-])(?:'+alternatives.join('|')+'|[\\p{L}\\p{M}]+(?:-[\\p{L}\\p{M}]+)*)(?![\\p{L}\\p{M}-])','gu')
  const card=document.createElement('div')
  card.className='word-card';card.hidden=true
  card.setAttribute('role','dialog');card.setAttribute('aria-label','Wörterbuch')
  card.innerHTML='<button class="word-close" aria-label="Schließen">×</button><div class="word-copy" role="button" tabindex="0" aria-expanded="false" aria-description="Antippen für die vietnamesische Bedeutung"></div>'
  document.body.append(card)
  const copy=card.querySelector('.word-copy')
  let current,cleanup,leaveTimer,entered=false,serial=0,keyboard=false,enabled=true
  try{enabled=localStorage.getItem('methodik.words')!=='off'}catch{}
  function close(restore=false){
    clearTimeout(leaveTimer);leaveTimer=null;serial++;cleanup?.();cleanup=null
    if(current){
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
    copy.replaceChildren()
    const entries=dict.get(el.dataset.word)
    for(const item of entries){
      const box=document.createElement('div')
      for(const [tag,txt] of [['strong',item.name],['small',item.kind],['p',item.ex],['p',item.vi]]){
        const line=document.createElement(tag);line.textContent=txt
        if(txt===item.vi)line.lang='vi'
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
  function mark(container){
    const walker=document.createTreeWalker(container,NodeFilter.SHOW_TEXT)
    const nodes=[]
    while(walker.nextNode()){
      const n=walker.currentNode
      if(!n.parentElement.closest('a,button,textarea,input,summary,.over,.sref,small,.key b,.word-hit'))nodes.push(n)
    }
    for(const node of nodes){
      const text=node.data,frag=document.createDocumentFragment()
      let pos=0
      for(const match of text.matchAll(pattern)){
        const str=match[0],index=match.index
        let key=dict.has(str)?str:str.toLowerCase()
        if(!dict.has(key))continue
        if(key==='Stellen'&&/^\s+(Sie|wir)\b/.test(text.slice(index+str.length)))continue
        if(key==='Fragen'&&/^\s+Sie\b/.test(text.slice(index+str.length)))continue
        if(key==='einigen'&&!/sich\s+$/i.test(text.slice(0,index)))continue
        const span=document.createElement('span')
        span.className='word-hit';span.dataset.word=key;span.textContent=str
        span.setAttribute('role','button');span.setAttribute('aria-expanded','false')
        span.setAttribute('aria-haspopup','dialog');span.tabIndex=0
        frag.append(text.slice(pos,index),span)
        pos=index+str.length
      }
      if(pos){frag.append(text.slice(pos));node.replaceWith(frag)}
    }
  }
  function mount(){
    close()
    const article=root.querySelector('article')
    if(!de||!article||article.querySelector('.word-toggle'))return
    const control=document.createElement('button')
    control.className='word-toggle'
    control.title='Unterstrichene Wörter antippen, um die Erklärung zu lesen'
    const line=article.querySelector('.over')
    line.classList.add('word-line');line.append(control)
    function paint(){
      control.setAttribute('aria-pressed',String(enabled))
      control.textContent=enabled?'Aa  ·  Wörterbuch an':'Aa  ·  Wörterbuch aus'
      if(enabled)mark(article)
      else{
        article.querySelectorAll('.word-hit').forEach(w=>w.replaceWith(w.textContent))
        article.normalize()
      }
    }
    control.onclick=()=>{
      close();enabled=!enabled;paint()
      try{localStorage.setItem('methodik.words',enabled?'on':'off')}catch{}
    }
    paint()
  }
  window.methodikLookup=mount
  mount()
})()
