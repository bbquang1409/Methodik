(()=>{
  const ns='methodik-reader-v1', box=$('account'), panel=$('accountPanel')
  const web=location.protocol==='https:'||['localhost','127.0.0.1'].includes(location.hostname)
  let engine,backend,user=null,phase=web?'loading':'file',info='',previous,ready=false
  // Keep the account identifier out of published files. Firestore enforces UID isolation.
  const ownerDigest='02d5aabf1743084f2fd3dfaba37676b18b5c79a4839bbdd61e4a9c3864304676'
  const approve=document.createElement('button')
  approve.hidden=true
  approve.id='connectCloud'
  approve.style.cssText='color:white;background:#0959ae'
  $('login').after(approve)
  let resolveConsent
  function resetConsent(){
    resolveConsent?.(false)
    resolveConsent=null
    approve.hidden=true
  }
  const labels={
    consent:['Verbindung bestätigen','Xác nhận liên kết'],
    file:['Google-Anmeldung über die Website','Đăng nhập Google trên bản web'],
    local:['Nur auf diesem Gerät','Chỉ lưu trên máy này'], loading:['Google wird geladen…','Đang tải Google…'],
    signed:['Angemeldet','Đã đăng nhập'],pending:['Änderungen ausstehend','Đang chờ đồng bộ'],
    syncing:['Synchronisierung läuft…','Đang đồng bộ…'],synced:['Synchronisiert','Đã đồng bộ'],
    offline:['Offline · lokal gespeichert','Mất mạng · đã lưu cục bộ'],
    blocked:['Anderes Konto · kein Abgleich','Khác tài khoản · chưa đồng bộ'],
    error:['Nicht synchronisiert','Chưa đồng bộ']
  }
  function draw(){
    const label=local?tr(...labels[phase]):tr('Speicher blockiert','Không lưu được trên máy')
    box.textContent='☁  '+tr('Konto','Tài khoản')+' · '+(phase==='file'?'Google':label)
    $('cloudPhase').textContent=label+(info?' · '+info:'')
    $('cloudName').textContent=user?.email||'Google'
    $('cloudTitle').textContent=tr('Konto und Sicherung','Tài khoản và sao lưu')
    $('cloudHint').textContent=tr('Notizen, Lesezeichen, Lesestand, Sprache und Schriftgröße. Lokale Daten bleiben beim Abmelden erhalten.','Ghi chú, phần đã lưu, vị trí đọc, ngôn ngữ và cỡ chữ. Dữ liệu trên máy vẫn còn khi đăng xuất.')
    approve.textContent=tr('Lesedaten und Notizen zusammenführen','Gộp tiến độ và ghi chú')
    $('login').hidden=!web||!!user
    $('login').disabled=phase==='loading'||!local
    $('login').textContent=engine?tr('Mit Google anmelden','Đăng nhập bằng Google'):tr('Google erneut laden','Tải lại Google')
    $('logout').hidden=!user
    $('logout').textContent=tr('Abmelden','Đăng xuất')
    $('sync').hidden=!engine?.authorized
    $('sync').textContent=tr('Jetzt synchronisieren','Đồng bộ ngay')
    $('backup').textContent=tr('JSON exportieren','Xuất JSON')
    $('restore').textContent=tr('JSON einlesen','Nhập JSON')
    $('webReader').hidden=web
    $('webReader').textContent=tr('Website öffnen','Mở bản web')
  }
  function status(p,detail=''){phase=p;info=p==='synced'?new Date().toLocaleTimeString():detail;draw()}
  function failure(e){status('error',e.code||'Google / Firebase')}
  box.onclick=()=>{draw();panel.showModal()}
  const read=()=>ReaderSync.validate(state)
  function changed(){
    let current
    try{current=JSON.stringify(read())}catch{status('error','schema');return}
    if(previous!==current&&!ReaderSync.applying&&ready)engine?.changed()
    previous=current;draw()
  }
  window.addEventListener('reader-saved',changed)
  $('backup').onclick=()=>{
    const a=document.createElement('a')
    a.download='Methodik-'+new Date().toISOString().slice(0,10)+'.json'
    a.href=URL.createObjectURL(new Blob([JSON.stringify({schema:ns,data:state},null,2)],{type:'application/json'}))
    a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
  }
  $('restore').onclick=()=>$('jsonFile').click()
  $('jsonFile').onchange=async e=>{
    const f=e.target.files[0];e.target.value=''
    if(!f)return
    try{
      if(f.size>4000000)throw Error()
      const doc=JSON.parse(await f.text())
      if(doc.schema!==ns)throw Error()
      const next=ReaderSync.validate(doc.data)
      if(!confirm(tr('Aktuelle Daten ersetzen? Bei aktiver Synchronisierung wird die Änderung übertragen.','Thay dữ liệu hiện tại? Nếu đang bật đồng bộ, thay đổi sẽ được gửi lên đám mây.')))return
      next.at=Date.now();ReaderSync.apply(next);engine?.changed();panel.close()
    }catch{alert(tr('Sicherung konnte nicht geladen werden.','Không thể nhập bản sao lưu.'))}
  }
  async function init(){
    if(!web||engine)return
    status('loading')
    try{
      backend=await GoogleSync.firebase(readerFirebase,ns)
      engine=GoogleSync.connect({backend,namespace:ns,read,validate:ReaderSync.validate,merge:ReaderSync.merge,apply:ReaderSync.apply,status(p,msg){
        if(p==='local'){resetConsent();user=null}
        status(p,msg)
      },async allow(u){
        resetConsent()
        user=u
        if(!local||!u.emailVerified||!u.providerData.some(p=>p.providerId==='google.com'))return false
        const identity=readerOwner(u)
        if(!identity)return false
        const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(u.uid))
        if(user!==u||Array.from(new Uint8Array(hash),x=>x.toString(16).padStart(2,'0')).join('')!==ownerDigest)return false
        const pinned=localStorage.getItem(ns+'.uid')
        if(pinned&&pinned!==u.uid)return false
        if(!pinned){
          status('consent')
          approve.hidden=false
          if(!panel.open)panel.showModal()
          const consent=await new Promise(resolve=>{
            resolveConsent=resolve
            approve.onclick=()=>{approve.hidden=true;resolveConsent=null;resolve(true)}
          })
          if(!consent||user!==u)return false
          localStorage.setItem(ns+'.uid',u.uid)
        }
        return true
      }})
      draw()
    }catch(e){failure(e)}
  }
  $('login').onclick=()=>engine?engine.login().catch(failure):init()
  $('sync').onclick=()=>engine.sync()
  $('logout').onclick=()=>{resetConsent();engine.logout().catch(failure)}
  window.addEventListener('online',()=>{if(!engine)init()})
  ReaderSync.restore();changed();ready=true;init()
})()
