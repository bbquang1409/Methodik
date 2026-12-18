const terms = [
 [
  "1",
  "11–12",
  "Aufgabe",
  "Sprachliches Handeln mit einem Ergebnis, das für die Beteiligten einen Zweck erfüllt.",
  "Nhiệm vụ dùng ngôn ngữ để đạt một kết quả có ích cho người tham gia."
 ],
 [
  "1",
  "11–12",
  "Zielaufgabe",
  "Die übergeordnete Handlung, auf die mehrere vorbereitende Schritte zulaufen.",
  "Nhiệm vụ đích mà các bước chuẩn bị cùng hướng tới."
 ],
 [
  "1",
  "11–12",
  "Teilaufgabe",
  "Eine Handlung mit eigenem Zwischenergebnis, das für das Gesamtziel gebraucht wird.",
  "Nhiệm vụ thành phần tạo kết quả trung gian cần cho đích chung."
 ],
 [
  "1",
  "14",
  "Übung",
  "Gezieltes Training eines sprachlichen Mittels oder einer Fertigkeit für den späteren Gebrauch.",
  "Luyện có chủ đích một phương tiện ngôn ngữ hoặc kỹ năng để dùng về sau."
 ],
 [
  "1",
  "14–16",
  "Rückwärtsplanung",
  "Vom angestrebten Ergebnis auf nötige Teilziele und passende Hilfen schließen.",
  "Từ kết quả cần đạt suy ra mục tiêu nhỏ và hỗ trợ phù hợp."
 ],
 [
  "2",
  "17–18",
  "Kompetenzorientierung",
  "Ziele so bestimmen, dass Lernende ihr Können an einer Handlung erkennen können.",
  "Đặt mục tiêu sao cho người học nhận ra năng lực qua việc mình làm được."
 ],
 [
  "2",
  "18",
  "Erfolgsorientierung",
  "Anforderungen und Hilfen so abstimmen, dass Fortschritt erreichbar und erkennbar wird.",
  "Phối hợp yêu cầu và trợ giúp để người học có thể tiến bộ và nhận ra tiến bộ."
 ],
 [
  "2",
  "18",
  "Handlungsorientierung",
  "Sprache situationsgerecht einsetzen, um mit anderen etwas zu erreichen.",
  "Dùng ngôn ngữ phù hợp tình huống để đạt điều gì đó với người khác."
 ],
 [
  "2",
  "18–19",
  "Aufgabenorientierung",
  "Lernaktivitäten nach ihrem Beitrag zu einer lebensnahen Aufgabe auswählen.",
  "Chọn hoạt động theo mức đóng góp vào nhiệm vụ sát đời sống."
 ],
 [
  "2",
  "19",
  "Interaktionsorientierung",
  "Lerngelegenheiten schaffen, in denen Beiträge wechselseitig aufeinander bezogen sind.",
  "Tạo cơ hội học trong đó lời của người này tác động tới lời của người kia."
 ],
 [
  "2",
  "19",
  "Kontextualisierung",
  "Eine Äußerung durch Ort, Rollen, Beziehung und Absicht verständlich machen.",
  "Đặt lời nói vào bối cảnh gồm nơi chốn, vai, quan hệ và ý định."
 ],
 [
  "2",
  "20–21",
  "Personalisierung",
  "Inhalte mit eigenen Erfahrungen, Interessen oder Entscheidungen verbinden.",
  "Kết nối nội dung với trải nghiệm, sở thích hoặc lựa chọn riêng."
 ],
 [
  "2",
  "21",
  "Lerneraktivierung",
  "Lernende an der Erarbeitung und Überprüfung von Wissen beteiligen.",
  "Để người học tham gia xây dựng và kiểm tra kiến thức."
 ],
 [
  "3",
  "22–23",
  "Lernfeld",
  "Bereich der Lernarbeit, der mehrere Fertigkeiten und sprachliche Mittel verbinden kann.",
  "Lĩnh vực hoạt động học có thể kết hợp nhiều kỹ năng và phương tiện ngôn ngữ."
 ],
 [
  "3",
  "23",
  "Time-on-Task",
  "Entscheidend ist die Zeit, die tatsächlich der angestrebten Tätigkeit gilt.",
  "Thời gian thực sự dành cho hoạt động cần thành thạo."
 ],
 [
  "3",
  "24",
  "focus on form",
  "Vorübergehende Aufmerksamkeit für sprachliche Mittel innerhalb einer inhaltlichen Tätigkeit.",
  "Tạm chú ý phương tiện diễn đạt khi đang xử lý nội dung."
 ],
 [
  "3",
  "24",
  "focus on forms",
  "Einzelne grammatische Strukturen bestimmen den Aufbau des Unterrichts.",
  "Từng cấu trúc ngữ pháp chi phối trình tự dạy."
 ],
 [
  "3",
  "24",
  "Chunk",
  "Als Einheit gespeicherte und abrufbare Wortverbindung.",
  "Cụm từ được lưu và gọi lại như một đơn vị."
 ],
 [
  "3",
  "24–25",
  "Flüssigkeit",
  "Sprache verarbeiten oder verwenden, ohne den Sinnzusammenhang durch häufige Einzelentscheidungen zu verlieren.",
  "Tiếp nhận hoặc sử dụng ngôn ngữ liền mạch mà không liên tục ngắt ý để xử lý từng chi tiết."
 ],
 [
  "4",
  "30",
  "reproduktiv-produktiv",
  "Eigene Aussagen innerhalb einer teilweise übernommenen Vorlage formulieren.",
  "Tự diễn đạt ý trong một phần khung cho sẵn."
 ],
 [
  "4",
  "30",
  "halboffen",
  "Mehrere Lösungen sind möglich, der Rahmen begrenzt die Auswahl.",
  "Bán mở, có nhiều lời giải trong phạm vi xác định."
 ],
 [
  "4",
  "31",
  "Steuerung",
  "Art und Ausmaß der Vorgaben, die den Lösungsweg lenken.",
  "Loại và mức độ gợi ý định hướng cách làm."
 ],
 [
  "5",
  "35",
  "Negativer Regelkreis",
  "Fehler und Unsicherheit können einander über sinkende Konzentration und Motivation verstärken.",
  "Vòng lặp trong đó lỗi và bất an củng cố nhau qua suy giảm tập trung và động lực."
 ],
 [
  "5",
  "38",
  "Rückendiktat",
  "Zwei Personen diktieren einander fehlende Textteile ohne Sicht auf das andere Blatt.",
  "Hai người quay lưng đọc cho nhau chép phần văn bản còn thiếu."
 ],
 [
  "6",
  "40–42",
  "Sequenz",
  "Folge aufeinander bezogener Lernschritte mit einem gemeinsamen Ziel.",
  "Chuỗi bước học liên kết với nhau, cùng hướng đến một đích."
 ],
 [
  "6",
  "42–43",
  "Vorwegnehmender Gebrauch",
  "Eine Struktur mithilfe eines Musters verwenden, bevor die Regel systematisch erarbeitet wird.",
  "Dùng cấu trúc nhờ mẫu trước khi học quy tắc có hệ thống."
 ],
 [
  "6",
  "45–46",
  "Zyklische Progression",
  "Ein Thema auf höherem Anforderungsniveau wieder aufnehmen und sprachlich erweitern.",
  "Trở lại chủ đề với yêu cầu khó hơn và phương tiện diễn đạt phong phú hơn."
 ]
];
