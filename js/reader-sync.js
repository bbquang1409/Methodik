const ReaderSync=(()=>{
  const ids=all.map(c=>c.id)
  function validate(x){
    function invalid(){throw Error('schema')}
    if(!x||!ids.includes(x.last)||!Number.isInteger(x.size)||x.size<16||x.size>25||
      !['de','vi'].includes(x.lang)||!Number.isSafeInteger(x.at)||x.at<0||
      !/^(top|eg|s\d{1,3})$/.test(x.section)||typeof x.section!=='string')invalid()
    const y={last:x.last,section:x.section,at:x.at,size:x.size,lang:x.lang}
    for(const k of ['notes','done','save']){
      const obj=x[k]
      if(!obj||Array.isArray(obj)||typeof obj!=='object')invalid()
      y[k]={}
      for(const [id,v] of Object.entries(obj)){
        if(!ids.includes(id)||(k==='notes'?typeof v!=='string':v!==true))invalid()
        if(v)y[k][id]=v
      }
    }
    return y
  }
  function merge(base,here,there){
    if(!there)return here
    const out={...there}
    for(const key of ['size','lang']){
      if(base?here[key]!==base[key]:here.at>there.at)out[key]=here[key]
    }
    if(here.at>there.at||(!base&&!there.at&&here.last!=='1-1'&&there.last==='1-1'))for(const k of ['last','section','at'])out[k]=here[k]
    for(const key of ['notes','done','save']){
      out[key]={}
      for(const id of ids){
        const a=base?.[key][id], b=here[key][id], c=there[key][id]
        let v=b===a?c:c===a||b===c?b:b||c
        if(key==='notes'&&b!==a&&c!==a&&b&&c&&b!==c){
          const sep='\n\n—— DE / VI · Parallelfassung · Bản song song ——\n\n'
          v=[...new Set([...c.split(sep),...b.split(sep)])].join(sep)
        }
        if(v)out[key][id]=v
      }
    }
    return out
  }
  function restore(){
    if(!cur||cur.id!==state.last||state.section==='top')return
    document.querySelector('article #'+state.section)?.scrollIntoView()
  }
  let applying=false,scrollTimer
  function apply(next){
    if(JSON.stringify(validate(state))===JSON.stringify(next))return
    const old=state, active=document.activeElement
    const editing=active?.matches('textarea'), start=active?.selectionStart,end=active?.selectionEnd
    const y=scrollY,query=$('search').value
    applying=true
    try{
      state=next;de=state.lang==='de';applyLanguage()
      if(editing||query){
        // Keep the active text area and its selection during background sync.
        if(cur && (editing||query)){
          state.last=cur.id;state.section=old.section;state.at=old.at
        }
      }
      if(cur&&cur.id!==state.last)history.replaceState(null,'','#'+state.last)
      render()
      if(query){$('search').value=query;$('search').oninput()}
      if(editing){
        const ta=document.querySelector('.note textarea')
        if(ta){ta.closest('details').open=true;ta.focus({preventScroll:true});ta.setSelectionRange(start,end)}
      }
      if(editing||old.last===state.last&&old.section===state.section)scrollTo(0,y)
      else restore()
      if(!local)throw Error('storage')
    }finally{applying=false}
  }
  function position(){
    clearTimeout(scrollTimer)
    if(applying||!cur||$('search').value||document.hidden)return
    const at=innerHeight*.42
    let section='top'
    for(const el of document.querySelectorAll('#body article section[id]')){
      if(el.getBoundingClientRect().top<=at)section=el.id
    }
    if(cur.id===state.last&&state.section!==section){state.section=section;state.at=Date.now();persist()}
  }
  addEventListener('scroll',()=>{clearTimeout(scrollTimer);scrollTimer=setTimeout(position,450)},{passive:true})
  addEventListener('pagehide',position)
  return {validate,merge,apply,restore,get applying(){return applying}}
})()
