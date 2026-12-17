let state={done:{},save:{},notes:{},size:18,last:'1-1'},local=true;try{Object.assign(state,JSON.parse(localStorage.getItem('methodik.reader1')||'{}'))}catch{local=false}
function persist(){try{localStorage.setItem('methodik.reader1',JSON.stringify(state))}catch{local=false}if($('notice')&&!local)$('notice').textContent='Trình duyệt đang chặn lưu. Ghi chú chỉ còn trong phiên này.'}
