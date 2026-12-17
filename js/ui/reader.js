function mast(b){
  return `<div class="mast"><div class="over">DLL ${num(b.n)}　 /　 Deutsch Lehren Lernen</div><h1 lang="de">${b.title}</h1>
  <p>${b.sub}</p><img class="art" alt="" src="assets/covers/dll-${num(b.n)}.svg"></div>`}
function content(c,print=false){
  let b=books[c.n-1];return `<article><div class="over">${print?'DLL '+c.n+' · ':''}${c.ex?'Chương '+c.no:'PEP'}　/　${c.title}　·　tr. ${c.p}</div>
  <h2>${c.q}</h2>
  <div class="key"><b>${c.ex?'Điểm cần nhớ':'Đề tài tự soạn · Cách khảo sát'}</b>${c.key}</div>${c.parts.map(([p,h,t],i)=>`<section id="s${i}"><small>Trang ${p}</small>
  <h3>${h}</h3>
  <p>${t}</p>
  </section>`).join('')}
${c.ex?`<section class="example" id="eg"><div class="over">Ví dụ tự soạn</div>
  <blockquote lang="de">${c.ex[0]}</blockquote>
  <p>${c.ex[1]}</p><div class="sref">Tự kiểm tra</div>
  <h3>${c.ex[2]}</h3>
  <details ${print?'open':''}><summary>Đối chiếu cách lập luận</summary>${c.ex[3]}</details>
  </section>`:`<section>
  <h3>Từ câu hỏi đến một quan sát có thể kiểm lại</h3>
  <p>Chương PEP ở trang ${c.p} khép lại phần học về ${titles[c.n].toLowerCase()}. Đề tài bên trên là một cách vận dụng chủ đề ấy. Có thể bắt đầu với hai đoạn hội thoại, hai bài làm hoặc hai phiên bản giáo án sẵn có.</p>
  <h3>Ghi chép theo bốn bước</h3><ol><li>Ghi câu hỏi và dự đoán trước khi xem dữ liệu.</li><li>Chọn hai trường hợp có thể so sánh. Ghi điểm khác nhau về người học, nhiệm vụ và mức trợ giúp.</li><li>Chép một dấu vết phù hợp và một dấu vết khiến bạn phân vân. Tách điều quan sát được khỏi cách giải thích.</li><li>Viết kết luận giới hạn trong mẫu vừa xem và một thay đổi nhỏ để thử tiếp.</li></ol>
  <blockquote lang="de">Mir ist aufgefallen, dass … Eine andere Erklärung wäre … Beim nächsten Mal möchte ich …</blockquote><p class="muted">Với ví dụ giả định, kết quả là dự đoán để kiểm tra sau. Khi dùng bài thật, bỏ tên và chi tiết nhận dạng trong ghi chú.</p>
  </section>`}</article>`}
function chapter(c){
  let b=books[c.n-1],i=all.indexOf(c);
return mast(b)+`<div class="columns"><div>${content(c)}<details class="note" ${state.notes[c.id]?'open':''}><summary>Ghi chú của tôi</summary>
  <textarea rows="5" aria-label="Ghi chú" placeholder="${c.ex?'Điều đáng nhớ, trang cần đọc lại…':'Dự đoán / Quan sát / Cách giải thích khác / Lần thử tiếp…'}" oninput="state.notes[view]=this.value;persist()">${esc(state.notes[c.id]||'')}</textarea><small class="muted">Lưu trong trình duyệt trên thiết bị này khi được phép.</small></details><div id="notice"></div>
  <button id="done" class="btn" onclick="toggle('done')">${doneLabel()}</button>
  <footer>${i?`<button onclick="go('${all[i-1].id}')">${ic('prev')} Phần trước</button>`:''}<button class="primary" onclick="go('${all[i+1]?.id||'path'}')">${all[i+1]?'Tiếp · DLL '+all[i+1].n+' / '+all[i+1].no:'Đọc theo chủ đề'} ${ic('next')}</button></footer></div><nav class="rail"><div class="label">${c.ex?'Trong chương':'Trong cuốn'}</div>${c.ex?[...c.parts.map((x,j)=>['s'+j,x[1]]),['eg','Ví dụ và tự kiểm tra']].map(([id,h])=>`<a href="#${id}" onclick="event.preventDefault();$('${id}').scrollIntoView()">${h}</a>`).join(''):b.chap.slice(0,-1).map(x=>link(x.id,x.title)).join('')}<div class="label">Đọc tiếp</div>${link('path','Các tuyến chuyên đề')}${link('index','Tra thuật ngữ Đức')}</nav></div>`}
