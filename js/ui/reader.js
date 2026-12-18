function mast(b){
  return `<div class="mast"><div class="over">DLL ${num(b.n)}　 /　 Deutsch Lehren Lernen</div><h1 lang="de">${b.title}</h1>
  <p>${b.sub}</p><img class="art" alt="" src="assets/covers/dll-${num(b.n)}.svg"></div>`}
function content(c,print=false){
  let b=books[c.n-1];return `<article><div class="over">${print?'DLL '+c.n+' · ':''}${c.ex?tr("Kapitel ",'Chương ')+c.no:'PEP'}　/　${c.title}　·　${tr("S. ","tr. ")}${c.p}</div>
  <h2>${c.q}</h2>
  <div class="key"><b>${c.ex?tr("Kerngedanke",'Điểm cần nhớ'):tr("Eigener Vorschlag zur Durchführung",'Đề tài tự soạn · Cách khảo sát')}</b>${c.key}</div>${c.parts.map(([p,h,t],i)=>`<section id="s${i}"><small>${tr("Seite ","Trang ")}${p}</small>
  <h3>${h}</h3>
  <p>${t}</p>
  </section>`).join('')}
${c.ex?`<section class="example" id="eg"><div class="over">${tr("Praxisbeispiel von Methodik","Ví dụ tự soạn")}</div>
  <blockquote lang="de">${c.ex[0]}</blockquote>
  <p>${c.ex[1]}</p><div class="sref">${tr("Selbsttest","Tự kiểm tra")}</div>
  <h3>${c.ex[2]}</h3>
  <details ${print?'open':''}><summary>${tr("Lösungsvorschlag ansehen","Đối chiếu cách lập luận")}</summary>${c.ex[3]}</details>
  </section>`:`<section>
  <h3>${tr("Von der Frage zur überprüfbaren Beobachtung","Từ câu hỏi đến một quan sát có thể kiểm lại")}</h3>
  <p>${de?`Im Band „${titles[c.n]}“ finden Sie das PEP auf Seite ${c.p}. Die Frage oben ist ein eigener Vorschlag. Beginnen Sie etwa mit zwei Gesprächsausschnitten, zwei Arbeiten oder zwei Unterrichtsentwürfen.`:`Chương PEP ở trang ${c.p} khép lại phần học về ${titles[c.n].toLowerCase()}. Đề tài bên trên là một cách vận dụng chủ đề ấy. Có thể bắt đầu với hai đoạn hội thoại, hai bài làm hoặc hai phiên bản giáo án sẵn có.`}</p>
  <h3>${tr("Dokumentation in vier Schritten","Ghi chép theo bốn bước")}</h3><ol><li>${tr("Halten Sie Frage und Vermutung vor der Auswertung fest.","Ghi câu hỏi và dự đoán trước khi xem dữ liệu.")}</li><li>${tr("Wählen Sie zwei vergleichbare Fälle. Notieren Sie Unterschiede bei Lernenden, Aufgaben und Hilfen.","Chọn hai trường hợp có thể so sánh. Ghi điểm khác nhau về người học, nhiệm vụ và mức trợ giúp.")}</li><li>${tr("Dokumentieren Sie je einen Beleg, der Ihre Vermutung stützt und einen, der Zweifel weckt. Trennen Sie Beobachtung und Deutung.","Chép một dấu vết phù hợp và một dấu vết khiến bạn phân vân. Tách điều quan sát được khỏi cách giải thích.")}</li><li>${tr("Begrenzen Sie Ihre Schlussfolgerung auf die untersuchten Fälle. Was möchten Sie beim nächsten Mal ändern?","Viết kết luận giới hạn trong mẫu vừa xem và một thay đổi nhỏ để thử tiếp.")}</li></ol>
  <blockquote lang="de">Mir ist aufgefallen, dass … Eine andere Erklärung wäre … Beim nächsten Mal möchte ich …</blockquote><p class="muted">${tr("Bei erfundenen Beispielen bleiben Ergebnisse Vermutungen. Anonymisieren Sie Ihre Notizen zu echten Arbeiten.","Với ví dụ giả định, kết quả là dự đoán để kiểm tra sau. Khi dùng bài thật, bỏ tên và chi tiết nhận dạng trong ghi chú.")}</p>
  </section>`}</article>`}
function chapter(c){
  let b=books[c.n-1],i=all.indexOf(c);
return mast(b)+`<div class="columns"><div>${content(c)}<details class="note" ${state.notes[c.id]?'open':''}><summary>${tr("Meine Notizen","Ghi chú của tôi")}</summary>
  <textarea rows="5" aria-label="${tr("Notizen","Ghi chú")}" placeholder="${c.ex?tr("Gedanken und Seiten zum Nachlesen…",'Điều đáng nhớ, trang cần đọc lại…'):tr("Vermutung / Beobachtung / Andere Deutung / Nächster Versuch…",'Dự đoán / Quan sát / Cách giải thích khác / Lần thử tiếp…')}" oninput="state.notes[view]=this.value;persist()">${esc(state.notes[c.id]||'')}</textarea><small class="muted">${tr("Die Notizen werden in diesem Browser gespeichert, sofern er dies zulässt.","Lưu trong trình duyệt trên thiết bị này khi được phép.")}</small></details><div id="notice"></div>
  <button id="done" class="btn" onclick="toggle('done')">${doneLabel()}</button>
  <footer>${i?`<button onclick="go('${all[i-1].id}')">${ic('prev')} ${tr("Zurück","Phần trước")}</button>`:''}<button class="primary" onclick="go('${all[i+1]?.id||'path'}')">${all[i+1]?tr("Weiter · DLL ",'Tiếp · DLL ')+all[i+1].n+' / '+all[i+1].no:tr("Lesewege",'Đọc theo chủ đề')} ${ic('next')}</button></footer></div><nav class="rail"><div class="label">${c.ex?tr("Im Kapitel",'Trong chương'):tr("Im Band",'Trong cuốn')}</div>${c.ex?[...c.parts.map((x,j)=>['s'+j,x[1]]),['eg',tr("Beispiel und Selbsttest",'Ví dụ và tự kiểm tra')]].map(([id,h])=>`<a href="#${id}" onclick="event.preventDefault();$('${id}').scrollIntoView()">${h}</a>`).join(''):b.chap.slice(0,-1).map(x=>link(x.id,x.title)).join('')}<div class="label">${tr("Weiterlesen","Đọc tiếp")}</div>${link('path',tr("Thematische Lesewege",'Các tuyến chuyên đề'))}${link('index',tr("Fachbegriffe",'Tra thuật ngữ Đức'))}</nav></div>`}
