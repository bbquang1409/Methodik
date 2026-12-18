const versionTag = 'meta[name="app-version"]';
const version = document.querySelector(versionTag).content;
const versionLabel = '<span class="release">v' + version + '</span>';
const updateControl = () => '<button class="update" onclick="checkUpdate()" aria-label="Update · '+tr('Nach Updates suchen','Kiểm tra phiên bản mới')+'">' + ic('update') + 'Update</button>';
let checking = false, hideMessage;
function updateMessage(text) {
  clearTimeout(hideMessage);
  const status = document.getElementById('update-status');
  status.textContent = text;
  hideMessage = setTimeout(() => { status.textContent = ''; }, 4500);
}
async function checkUpdate() {
  if (checking) return;
  if (location.protocol === 'file:') {
    updateMessage(tr("Offline-Version · Öffnen Sie die Website von Methodik für Updates.",'Bản offline · Mở trang Methodik online để cập nhật.'));
    return;
  }
  checking = true;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  updateMessage(tr("Suche nach Updates…",'Đang kiểm tra phiên bản…'));
  try {
    const url = new URL(location.href);
    url.searchParams.set('update', Date.now());
    const response = await fetch(url, {cache:'no-store', signal:controller.signal});
    if (!response.ok) throw Error();
    const source = await response.text();
    const latest = new DOMParser().parseFromString(source,'text/html').querySelector(versionTag)?.content;
    if (!/^\d+\.\d+\.\d+$/.test(latest)) throw Error();
    if (latest === version) return updateMessage(tr("Version aktuell · v",'Bạn đang dùng bản mới nhất · v') + version);
    if (latest.localeCompare(version, 'en', {numeric:true}) < 0)
      return updateMessage(tr("Der Server wird synchronisiert. Versuchen Sie es später erneut.",'Máy chủ đang đồng bộ. Vui lòng thử lại sau.'));
    persist();
    if (!local && Object.values(state.notes).some(Boolean))
      return updateMessage(tr("Speichern fehlgeschlagen. Kopieren Sie Ihre Notizen vor dem Neuladen.",'Không thể lưu ghi chú. Hãy sao chép ghi chú trước khi tải lại.'));
    if (confirm(tr("Verfügbar ist Methodik v",'Đã có Methodik v') + latest + tr(". Aktualisieren und diesen Abschnitt wieder öffnen?",'. Cập nhật và mở lại phần đang đọc?'))) {
      url.searchParams.set('update',latest);
      location.replace(url.href);
    }
  } catch {
    updateMessage(tr("Prüfung fehlgeschlagen. Überprüfen Sie die Verbindung und versuchen Sie es erneut.",'Chưa kiểm tra được phiên bản. Kiểm tra mạng và thử lại.'));
  } finally {
    checking = false;
    clearTimeout(timer);
  }
}
const currentUrl = new URL(location.href);
if (currentUrl.searchParams.get('update') === version) {
  currentUrl.searchParams.delete('update');
  history.replaceState(null,'',currentUrl.href);
  window.addEventListener('load',()=>updateMessage(tr("Aktualisiert auf v",'Đã cập nhật lên v')+version));
}
