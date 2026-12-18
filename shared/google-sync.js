// No reader or DOM dependencies. Every app supplies its own codec and merge policy.
globalThis.GoogleSync = (() => {
  async function firebase(config, namespace) {
    if(!/^[a-z0-9-]+$/.test(namespace)) throw Error('namespace')
    const root='https://www.gstatic.com/firebasejs/13.5.1/firebase-'
    const [app,a,f]=await Promise.all(['app','auth','firestore'].map(k=>import(root+k+'.js')))
    const instance=app.initializeApp(config, namespace)
    const auth=a.getAuth(instance), db=f.getFirestore(instance)
    const provider=new a.GoogleAuthProvider()
    provider.setCustomParameters({prompt:'select_account'})
    return {
      onUser:fn=>a.onAuthStateChanged(auth,fn),
      login:()=>a.signInWithPopup(auth,provider),
      logout:()=>a.signOut(auth),
      exchange(uid,compute){
        const ref=f.doc(db,'users',uid,'apps',namespace)
        return f.runTransaction(db,async tx=>{
          const snap=await tx.get(ref)
          if(auth.currentUser?.uid!==uid) throw Error('session')
          const old=snap.exists()?snap.data():null
          if(old && (old.schema!==1 || typeof old.payload!=='string'))throw Error('schema')
          const next=compute(old?JSON.parse(old.payload):null)
          const payload=JSON.stringify(next)
          if(new TextEncoder().encode(payload).length>900000) throw Error('size')
          if(old?.payload!==payload)tx.set(ref,{schema:1,payload,updatedAt:f.serverTimestamp()})
          return next
        })
      }
    }
  }
  function connect({backend,namespace,allow,read,validate,merge,apply,status,storage=localStorage}){
    let uid=null,epoch=0,timer,busy=false,dirty=false,revision=0,closed=false
    function schedule(delay=1300){
      clearTimeout(timer)
      if(!uid||closed)return
      dirty=true
      if(!navigator.onLine){status('offline');return}
      status('pending')
      timer=setTimeout(sync,delay)
    }
    async function sync(){
      if(!uid||closed)return
      if(busy){dirty=true;return}
      clearTimeout(timer)
      if(!navigator.onLine){status('offline');return}
      busy=true;dirty=false
      const token=epoch,owner=uid,baseKey=namespace+'.base.'+owner
      try{
        status('syncing')
        const start=revision, snapshot=validate(read())
        const raw=storage.getItem(baseKey)
        const base=raw===null?null:validate(JSON.parse(raw))
        const result=await backend.exchange(owner,remote=>{
          if(token!==epoch)throw Error('session')
          return validate(merge(base,snapshot,remote===null?null:validate(remote)))
        })
        if(token!==epoch)return
        // Preserve keystrokes made while the server was committing.
        const next=start===revision?result:validate(merge(snapshot,validate(read()),result))
        apply(next)
        storage.setItem(baseKey,JSON.stringify(result))
        if(!dirty)status(navigator.onLine?'synced':'offline')
      }catch(err){if(token===epoch)status(navigator.onLine?'error':'offline',err.code||err.message)}
      finally{busy=false;if(dirty&&uid)schedule()}
    }
    const off=backend.onUser(async user=>{
      const token=++epoch
      clearTimeout(timer);uid=null;dirty=false
      if(!user){status('local');return}
      try{
        const ok=await allow(user)
        if(token!==epoch)return
        if(!ok){status('blocked');return}
        uid=user.uid
        status('signed')
        await sync()
      }catch(e){if(token===epoch)status('error',e.code||e.message)}
    })
    function wake(){if(!document.hidden&&uid)schedule(100)}
    function offline(){if(uid)status('offline')}
    window.addEventListener('online',wake)
    window.addEventListener('offline',offline)
    document.addEventListener('visibilitychange',wake)
    return {
      changed(){revision++;schedule()},
      sync,login:()=>backend.login(),
      logout(){epoch++;uid=null;clearTimeout(timer);return backend.logout()},
      get authorized(){return !!uid},
      close(){closed=true;epoch++;uid=null;clearTimeout(timer);off()
        window.removeEventListener('online',wake);window.removeEventListener('offline',offline)
        document.removeEventListener('visibilitychange',wake)}
    }
  }
  return {firebase,connect}
})()
