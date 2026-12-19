// Local dictionary for the German reader. No notes or selected text leave the device.
(()=>{
  const root=$('body'), ui=window.FloatingUIDOM
  const defs=window.methodikReaderWords, groups=window.methodikReaderMarks
  if(!ui||!defs||!groups)return
  let mode='focus'
  try{
    mode=localStorage.getItem('methodik.lookupMode')||(localStorage.getItem('methodik.words')==='off'?'off':'focus')
  }catch{}
  if(!['focus','all','quiet','off'].includes(mode))mode='focus'
  const card=document.createElement('div')
  card.className='word-card';card.hidden=true
  card.setAttribute('role','dialog');card.setAttribute('aria-label','Wörterbuch')
  card.innerHTML='<button class="word-close" aria-label="Schließen">×</button><div class="word-copy" role="button" tabindex="0" aria-expanded="false" aria-description="Antippen für die vietnamesische Bedeutung"></div>'
  document.body.append(card)
  const copy=card.querySelector('.word-copy')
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
    copy.replaceChildren()
    const entries=el._entries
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
      for(const [a,str,ids,pair,type] of hits){
        const i=a+offset
        if(i<pos||text.slice(i,i+str.length)!==str)continue
        const el=document.createElement('span')
        el.className='word-hit word-'+type
        el._entries=ids.map(id=>{
          const [name,ex,vi]=defs[id]
          const kind=type==='S'?'Gesprächsfunktion':pair?'Zusammengehörige Teile':'Im Kontext'
          return {name,ex,vi,kind}
        })
        el.textContent=str
        el.dataset.word=el._entries[0].name
        if(pair)el.dataset.pair=pair
        el.setAttribute('role','button');el.setAttribute('aria-expanded','false')
        el.setAttribute('aria-haspopup','dialog');el.tabIndex=0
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
    for(const [value,label] of [['focus','Fachbegriffe'],['all','Alle Wörter'],['quiet','Lesemodus'],['off','Wörterbuch aus']]){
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
