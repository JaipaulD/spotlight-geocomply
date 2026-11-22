import { useI18n, type Language } from "./i18n";
import { SPOTLIGHT_QUESTIONS_EN } from "./spotlight";

const en = {
  "nav.spotlight": "Spotlight",
  "nav.applicant": "Applicant view",
  "nav.reviewer": "Reviewer dashboard",
  "hero.eyebrow": "GEOCOMPLY · G'INTERN SPOTLIGHT",
  "hero.title": "Find the answer worth hearing first.",
  "hero.subtitle": "A focused review workspace for differentiated evidence—not automated hiring decisions.",
  "hero.badge": "Interactive demo",
  "dashboard.role": "Role",
  "dashboard.allRoles": "All roles",
  "dashboard.sort": "Sort",
  "dashboard.sortScore": "Highest overall score",
  "dashboard.sortName": "Candidate name",
  "dashboard.sortDate": "Completion date",
  "dashboard.allStatuses": "All statuses",
  "dashboard.candidateId": "Candidate {id}",
  "dashboard.video": "Video",
  "dashboard.spotlight": "Spotlight ready",
  "drawer.queue": "{position} of {total} in this queue",
  "drawer.video": "Video evidence",
  "drawer.documents": "Documents",
  "drawer.evaluation": "Evaluation",
  "drawer.back": "Back to Candidate {id}",
  "drawer.shortcuts": "Use ← → to change candidate · Esc to close",
  "video.spotPick": "SpotPick",
  "video.candidatePick": "Candidate’s Pick",
  "video.unavailable": "Unavailable",
  "video.playlist": "Response playlist",
  "video.transcript": "Transcript",
  "video.hideTranscript": "Hide transcript",
  "video.speed": "Playback speed",
  "video.why": "Why chosen?",
  "video.explore": "Explore Response Analysis",
  "video.demo": "Demo analysis · identical role, cohort and question version",
  "video.spotSummary": "A relevant answer with an unusually explicit assumption-validation plan compared with common responses.",
  "video.noSpot": "No defensible SpotPick is available. Review every response as usual.",
  "video.questionVersion": "Original question · version {version}",
  "analysis.title": "Response Spectrum",
  "analysis.subtitle": "Content differentiation, ordered from less to more distinct",
  "analysis.close": "Close response analysis",
  "analysis.eligible": "{count} eligible answers · {cohort}",
  "analysis.relevance": "Why this question matters",
  "analysis.relevanceText": "It reveals how applicants approach ambiguous work, test assumptions, and respond to early feedback.",
  "analysis.themes": "Recurring cohort themes",
  "analysis.unclear": "Unclear requirements",
  "analysis.learning": "Learning and adaptation",
  "analysis.validation": "Explicit assumption validation",
  "analysis.selected": "What differentiates this response",
  "analysis.selectedText": "Maya connects stakeholder discovery, a fast prototype, and a feedback loop into one concrete validation plan.",
  "analysis.genericText": "This response adds a specific approach or example beyond the cohort’s most recurring themes.",
  "analysis.score": "Differentiation score",
  "analysis.percentile": "Percentile position",
  "analysis.disclaimer": "Differentiation is not a candidate-quality score",
  "analysis.notRecommendation": "It does not predict performance or make a hiring recommendation.",
  "analysis.bands": "Explore percentile bands",
  "analysis.band": "{start}–{end}th percentile",
  "analysis.selectBand": "Select a band or any response tick to explore eligible answers.",
  "analysis.responses": "{count} responses in this band",
  "analysis.quickCompare": "Quick Compare",
  "analysis.tick": "Candidate {id}, differentiation score {score}",
  "compare.title": "Quick Compare",
  "compare.readOnly": "Read-only temporary comparison · no evaluation actions",
  "compare.return": "Return to Candidate {id}",
  "compare.openFull": "Open Full Candidate Review",
  "compare.same": "Same role, cohort, and exact question version",
  "docs.resume": "Résumé",
  "docs.cover": "Cover Letter",
  "docs.zoomOut": "Zoom out",
  "docs.zoomIn": "Zoom in",
  "docs.fit": "Fit to width",
  "docs.expand": "Expand document",
  "docs.open": "Open in new tab",
  "docs.close": "Close expanded document",
  "docs.page": "Page 1 of 1",
  "docs.fictional": "Fictional document",
  "docs.empty": "No cover letter was submitted for this application.",
  "docs.summary": "Marketing operations student focused on automation, lifecycle campaigns, and clear experimentation.",
  "docs.experience": "Experience",
  "docs.education": "Education",
  "docs.skills": "Skills",
  "docs.coverGreeting": "Dear GeoComply hiring team,",
  "docs.coverBody": "I am excited by the chance to turn ambiguous marketing problems into small, measurable experiments. I would bring curiosity, careful stakeholder listening, and a practical approach to automation.",
  "eval.scores": "Assessment scores",
  "eval.details": "Assessment details",
  "eval.cohort": "Cohort",
  "eval.submitFeedback": "Submit feedback",
  "eval.stageUpdated": "Pipeline stage updated",
  "eval.statusUpdated": "Candidate status updated",
  "eval.moveNext": "Move to next stage",
  "eval.shortlist": "Shortlist",
  "eval.interview": "Schedule interview",
  "eval.offer": "Move to offer",
  "eval.integrity": "Assessment integrity",
  "eval.tabs": "Tab switches",
  "eval.fullscreen": "Fullscreen exits",
  "eval.events": "Events logged",
  "eval.savedNotes": "Saved notes",
  "eval.customTag": "Custom tag",
  "eval.addTag": "Add tag",
  "eval.feedback": "Lever feedback",
  "eval.answers": "Answer breakdown",
  "eval.actions": "Pipeline actions",
  "eval.simulated": "Simulated Lever update · no live connection",
  "eval.rejectTitle": "Reject this candidate?",
  "eval.rejectText": "This demo will mark the candidate as rejected. No external system will be changed.",
  "eval.confirmReject": "Confirm rejection",
  "eval.cancel": "Cancel",
  "eval.reset": "Reset Spotlight demo",
  "eval.resetDone": "Spotlight demo reset",
  "pick.eyebrow": "APPLICANT · FINAL STEP",
  "pick.title": "Choose the response that best represents you",
  "pick.subtitle": "Replay your four recordings and choose one. No new recording or written justification is needed.",
  "pick.selected": "Selected",
  "pick.choose": "Choose this response",
  "pick.confirm": "Confirm Candidate’s Pick",
  "pick.confirmed": "Your Candidate’s Pick is confirmed",
  "pick.confirmedText": "The reviewer will see this response labelled as your own choice.",
  "pick.change": "You can replay responses and change your selection before confirming.",
  "pick.done": "Selection confirmed",
  "pick.back": "Back to reviewer demo",
} as const;

export type SpotlightMessageKey = keyof typeof en;
type SpotlightDictionary = Record<SpotlightMessageKey, string>;

const vi: SpotlightDictionary = {
  "nav.spotlight": "Spotlight", "nav.applicant": "Chế độ ứng viên", "nav.reviewer": "Bảng điều khiển đánh giá",
  "hero.eyebrow": "GEOCOMPLY · G'INTERN SPOTLIGHT", "hero.title": "Tìm câu trả lời đáng nghe trước tiên.", "hero.subtitle": "Không gian đánh giá tập trung vào bằng chứng khác biệt—không phải quyết định tuyển dụng tự động.", "hero.badge": "Bản mẫu tương tác",
  "dashboard.role": "Vị trí", "dashboard.allRoles": "Tất cả vị trí", "dashboard.sort": "Sắp xếp", "dashboard.sortScore": "Điểm tổng cao nhất", "dashboard.sortName": "Tên ứng viên", "dashboard.sortDate": "Ngày hoàn thành", "dashboard.allStatuses": "Tất cả trạng thái", "dashboard.candidateId": "Ứng viên {id}", "dashboard.video": "Video", "dashboard.spotlight": "Spotlight sẵn sàng",
  "drawer.queue": "{position} trên {total} trong danh sách", "drawer.video": "Bằng chứng video", "drawer.documents": "Tài liệu", "drawer.evaluation": "Đánh giá", "drawer.back": "Quay lại ứng viên {id}", "drawer.shortcuts": "Dùng ← → để đổi ứng viên · Esc để đóng",
  "video.spotPick": "SpotPick", "video.candidatePick": "Lựa chọn của ứng viên", "video.unavailable": "Không có", "video.playlist": "Danh sách câu trả lời", "video.transcript": "Bản ghi", "video.hideTranscript": "Ẩn bản ghi", "video.speed": "Tốc độ phát", "video.why": "Vì sao được chọn?", "video.explore": "Khám phá phân tích câu trả lời", "video.demo": "Phân tích mẫu · cùng vị trí, nhóm và phiên bản câu hỏi", "video.spotSummary": "Câu trả lời phù hợp với kế hoạch kiểm chứng giả định rõ ràng hơn các câu trả lời phổ biến.", "video.noSpot": "Chưa có SpotPick đủ căn cứ. Hãy đánh giá mọi câu trả lời như thường lệ.", "video.questionVersion": "Câu hỏi gốc · phiên bản {version}",
  "analysis.title": "Phổ câu trả lời", "analysis.subtitle": "Mức khác biệt nội dung, từ ít đến nổi bật hơn", "analysis.close": "Đóng phân tích câu trả lời", "analysis.eligible": "{count} câu trả lời đủ điều kiện · {cohort}", "analysis.relevance": "Vì sao câu hỏi này quan trọng", "analysis.relevanceText": "Câu hỏi cho thấy cách ứng viên xử lý công việc mơ hồ, kiểm chứng giả định và phản hồi với góp ý ban đầu.", "analysis.themes": "Chủ đề phổ biến trong nhóm", "analysis.unclear": "Yêu cầu chưa rõ", "analysis.learning": "Học hỏi và thích nghi", "analysis.validation": "Kiểm chứng giả định rõ ràng", "analysis.selected": "Điểm khác biệt của câu trả lời", "analysis.selectedText": "Maya kết nối khám phá nhu cầu, mẫu thử nhanh và vòng phản hồi thành một kế hoạch kiểm chứng cụ thể.", "analysis.genericText": "Câu trả lời bổ sung cách tiếp cận hoặc ví dụ cụ thể ngoài các chủ đề phổ biến của nhóm.", "analysis.score": "Điểm khác biệt nội dung", "analysis.percentile": "Vị trí phân vị", "analysis.disclaimer": "Mức khác biệt không phải điểm chất lượng ứng viên", "analysis.notRecommendation": "Không dự đoán hiệu suất hoặc đưa ra khuyến nghị tuyển dụng.", "analysis.bands": "Khám phá các dải phân vị", "analysis.band": "Phân vị {start}–{end}", "analysis.selectBand": "Chọn một dải hoặc dấu câu trả lời để khám phá.", "analysis.responses": "{count} câu trả lời trong dải này", "analysis.quickCompare": "So sánh nhanh", "analysis.tick": "Ứng viên {id}, điểm khác biệt {score}",
  "compare.title": "So sánh nhanh", "compare.readOnly": "So sánh tạm thời chỉ đọc · không có thao tác đánh giá", "compare.return": "Quay lại ứng viên {id}", "compare.openFull": "Mở hồ sơ đánh giá đầy đủ", "compare.same": "Cùng vị trí, nhóm và phiên bản câu hỏi chính xác",
  "docs.resume": "Sơ yếu lý lịch", "docs.cover": "Thư xin việc", "docs.zoomOut": "Thu nhỏ", "docs.zoomIn": "Phóng to", "docs.fit": "Vừa chiều rộng", "docs.expand": "Mở rộng tài liệu", "docs.open": "Mở trong thẻ mới", "docs.close": "Đóng tài liệu mở rộng", "docs.page": "Trang 1 trên 1", "docs.fictional": "Tài liệu hư cấu", "docs.empty": "Ứng viên chưa nộp thư xin việc.", "docs.summary": "Sinh viên vận hành marketing tập trung vào tự động hóa, chiến dịch vòng đời và thử nghiệm rõ ràng.", "docs.experience": "Kinh nghiệm", "docs.education": "Học vấn", "docs.skills": "Kỹ năng", "docs.coverGreeting": "Kính gửi nhóm tuyển dụng GeoComply,", "docs.coverBody": "Tôi mong có cơ hội biến các vấn đề marketing chưa rõ thành những thử nghiệm nhỏ, đo lường được. Tôi mang theo sự tò mò, khả năng lắng nghe và cách tiếp cận tự động hóa thực tế.",
  "eval.scores": "Điểm đánh giá", "eval.details": "Chi tiết bài đánh giá", "eval.cohort": "Nhóm", "eval.submitFeedback": "Gửi phản hồi", "eval.stageUpdated": "Đã cập nhật bước quy trình", "eval.statusUpdated": "Đã cập nhật trạng thái ứng viên", "eval.moveNext": "Chuyển sang bước tiếp theo", "eval.shortlist": "Đưa vào danh sách rút gọn", "eval.interview": "Lên lịch phỏng vấn", "eval.offer": "Chuyển sang thư mời", "eval.integrity": "Tính trung thực", "eval.tabs": "Lần chuyển thẻ", "eval.fullscreen": "Lần thoát toàn màn hình", "eval.events": "Sự kiện đã ghi", "eval.savedNotes": "Ghi chú đã lưu", "eval.customTag": "Thẻ tùy chỉnh", "eval.addTag": "Thêm thẻ", "eval.feedback": "Phản hồi Lever", "eval.answers": "Chi tiết câu trả lời", "eval.actions": "Thao tác quy trình", "eval.simulated": "Cập nhật Lever mô phỏng · không có kết nối trực tiếp", "eval.rejectTitle": "Từ chối ứng viên này?", "eval.rejectText": "Bản mẫu sẽ đánh dấu ứng viên bị từ chối. Không hệ thống bên ngoài nào bị thay đổi.", "eval.confirmReject": "Xác nhận từ chối", "eval.cancel": "Hủy", "eval.reset": "Đặt lại bản mẫu Spotlight", "eval.resetDone": "Đã đặt lại bản mẫu Spotlight",
  "pick.eyebrow": "ỨNG VIÊN · BƯỚC CUỐI", "pick.title": "Chọn câu trả lời thể hiện bạn rõ nhất", "pick.subtitle": "Xem lại bốn bản ghi và chọn một. Không cần ghi mới hoặc viết lý do.", "pick.selected": "Đã chọn", "pick.choose": "Chọn câu trả lời này", "pick.confirm": "Xác nhận lựa chọn của ứng viên", "pick.confirmed": "Đã xác nhận lựa chọn của bạn", "pick.confirmedText": "Nhà tuyển dụng sẽ thấy câu trả lời này được gắn nhãn là lựa chọn của bạn.", "pick.change": "Bạn có thể xem lại và thay đổi lựa chọn trước khi xác nhận.", "pick.done": "Đã xác nhận lựa chọn", "pick.back": "Quay lại bản mẫu đánh giá",
};

const pl: SpotlightDictionary = {
  "nav.spotlight": "Spotlight", "nav.applicant": "Widok kandydata", "nav.reviewer": "Panel recenzenta",
  "hero.eyebrow": "GEOCOMPLY · G'INTERN SPOTLIGHT", "hero.title": "Znajdź odpowiedź, której warto posłuchać najpierw.", "hero.subtitle": "Skupiona przestrzeń do przeglądania zróżnicowanych dowodów—nie automatycznych decyzji rekrutacyjnych.", "hero.badge": "Interaktywne demo",
  "dashboard.role": "Rola", "dashboard.allRoles": "Wszystkie role", "dashboard.sort": "Sortuj", "dashboard.sortScore": "Najwyższy wynik ogólny", "dashboard.sortName": "Imię i nazwisko", "dashboard.sortDate": "Data ukończenia", "dashboard.allStatuses": "Wszystkie statusy", "dashboard.candidateId": "Kandydat {id}", "dashboard.video": "Wideo", "dashboard.spotlight": "Spotlight gotowe",
  "drawer.queue": "{position} z {total} w tej kolejce", "drawer.video": "Dowody wideo", "drawer.documents": "Dokumenty", "drawer.evaluation": "Ocena", "drawer.back": "Wróć do kandydata {id}", "drawer.shortcuts": "Użyj ← →, aby zmienić kandydata · Esc, aby zamknąć",
  "video.spotPick": "SpotPick", "video.candidatePick": "Wybór kandydata", "video.unavailable": "Niedostępne", "video.playlist": "Lista odpowiedzi", "video.transcript": "Transkrypcja", "video.hideTranscript": "Ukryj transkrypcję", "video.speed": "Szybkość odtwarzania", "video.why": "Dlaczego wybrano?", "video.explore": "Przeglądaj analizę odpowiedzi", "video.demo": "Analiza demo · identyczna rola, kohorta i wersja pytania", "video.spotSummary": "Trafna odpowiedź z nietypowo jasnym planem sprawdzania założeń na tle typowych odpowiedzi.", "video.noSpot": "Brak wystarczająco uzasadnionego SpotPick. Sprawdź wszystkie odpowiedzi jak zwykle.", "video.questionVersion": "Oryginalne pytanie · wersja {version}",
  "analysis.title": "Spektrum odpowiedzi", "analysis.subtitle": "Zróżnicowanie treści, od mniej do bardziej odrębnych", "analysis.close": "Zamknij analizę odpowiedzi", "analysis.eligible": "{count} kwalifikujących się odpowiedzi · {cohort}", "analysis.relevance": "Dlaczego to pytanie jest ważne", "analysis.relevanceText": "Pokazuje, jak kandydaci podchodzą do niejasnej pracy, sprawdzają założenia i reagują na wczesne opinie.", "analysis.themes": "Powtarzające się tematy kohorty", "analysis.unclear": "Niejasne wymagania", "analysis.learning": "Nauka i adaptacja", "analysis.validation": "Jawne sprawdzanie założeń", "analysis.selected": "Co wyróżnia tę odpowiedź", "analysis.selectedText": "Maya łączy rozmowy z zainteresowanymi, szybki prototyp i pętlę opinii w konkretny plan sprawdzania założeń.", "analysis.genericText": "Odpowiedź dodaje konkretne podejście lub przykład wykraczający poza najczęstsze tematy kohorty.", "analysis.score": "Wynik zróżnicowania treści", "analysis.percentile": "Pozycja percentylowa", "analysis.disclaimer": "Zróżnicowanie nie jest oceną jakości kandydata", "analysis.notRecommendation": "Nie przewiduje wyników pracy ani nie stanowi rekomendacji rekrutacyjnej.", "analysis.bands": "Przeglądaj przedziały percentylowe", "analysis.band": "Percentyl {start}–{end}", "analysis.selectBand": "Wybierz przedział lub znacznik odpowiedzi, aby poznać odpowiedzi.", "analysis.responses": "Odpowiedzi w tym przedziale: {count}", "analysis.quickCompare": "Szybkie porównanie", "analysis.tick": "Kandydat {id}, wynik zróżnicowania {score}",
  "compare.title": "Szybkie porównanie", "compare.readOnly": "Tymczasowe porównanie tylko do odczytu · bez działań oceniających", "compare.return": "Wróć do kandydata {id}", "compare.openFull": "Otwórz pełną ocenę kandydata", "compare.same": "Ta sama rola, kohorta i dokładna wersja pytania",
  "docs.resume": "CV", "docs.cover": "List motywacyjny", "docs.zoomOut": "Pomniejsz", "docs.zoomIn": "Powiększ", "docs.fit": "Dopasuj do szerokości", "docs.expand": "Rozwiń dokument", "docs.open": "Otwórz w nowej karcie", "docs.close": "Zamknij rozwinięty dokument", "docs.page": "Strona 1 z 1", "docs.fictional": "Fikcyjny dokument", "docs.empty": "Do tej aplikacji nie dodano listu motywacyjnego.", "docs.summary": "Student/ka marketingu zainteresowany/a automatyzacją, kampaniami cyklu życia i jasnymi eksperymentami.", "docs.experience": "Doświadczenie", "docs.education": "Wykształcenie", "docs.skills": "Umiejętności", "docs.coverGreeting": "Szanowny zespole rekrutacyjny GeoComply,", "docs.coverBody": "Chcę zamieniać niejasne problemy marketingowe w małe, mierzalne eksperymenty. Wnoszę ciekawość, uważne słuchanie i praktyczne podejście do automatyzacji.",
  "eval.scores": "Wyniki ocen", "eval.details": "Szczegóły oceny", "eval.cohort": "Kohorta", "eval.submitFeedback": "Wyślij opinię", "eval.stageUpdated": "Zaktualizowano etap procesu", "eval.statusUpdated": "Zaktualizowano status kandydata", "eval.moveNext": "Przenieś do następnego etapu", "eval.shortlist": "Dodaj do krótkiej listy", "eval.interview": "Zaplanuj rozmowę", "eval.offer": "Przenieś do oferty", "eval.integrity": "Rzetelność oceny", "eval.tabs": "Zmiany kart", "eval.fullscreen": "Wyjścia z pełnego ekranu", "eval.events": "Zarejestrowane zdarzenia", "eval.savedNotes": "Zapisane notatki", "eval.customTag": "Własny tag", "eval.addTag": "Dodaj tag", "eval.feedback": "Opinie Lever", "eval.answers": "Szczegóły odpowiedzi", "eval.actions": "Działania w procesie", "eval.simulated": "Symulowana aktualizacja Lever · brak połączenia na żywo", "eval.rejectTitle": "Odrzucić tego kandydata?", "eval.rejectText": "Demo oznaczy kandydata jako odrzuconego. Żaden zewnętrzny system nie zostanie zmieniony.", "eval.confirmReject": "Potwierdź odrzucenie", "eval.cancel": "Anuluj", "eval.reset": "Resetuj demo Spotlight", "eval.resetDone": "Zresetowano demo Spotlight",
  "pick.eyebrow": "KANDYDAT · OSTATNI KROK", "pick.title": "Wybierz odpowiedź, która najlepiej Cię reprezentuje", "pick.subtitle": "Odtwórz cztery nagrania i wybierz jedno. Bez nowego nagrania i pisemnego uzasadnienia.", "pick.selected": "Wybrano", "pick.choose": "Wybierz tę odpowiedź", "pick.confirm": "Potwierdź wybór kandydata", "pick.confirmed": "Twój wybór został potwierdzony", "pick.confirmedText": "Recenzent zobaczy tę odpowiedź oznaczoną jako Twój własny wybór.", "pick.change": "Możesz odtwarzać odpowiedzi i zmienić wybór przed potwierdzeniem.", "pick.done": "Wybór potwierdzony", "pick.back": "Wróć do demo recenzenta",
};

const questionsVi = [
  "Hãy giới thiệu về bản thân và vì sao bạn nghĩ mình sẽ là một sự bổ sung phù hợp cho nhóm Marketing tại GeoComply?",
  "Cách bạn sử dụng AI đã thay đổi thế nào từ lần đầu đến nay? Hãy chia sẻ bạn đã bắt đầu ra sao và hiện tại thế nào, với một ví dụ thực tế về việc bạn làm với AI hôm nay mà ban đầu bạn không nghĩ mình sẽ thử.",
  "Vị trí này cho bạn bốn tháng để xây dựng một điều chưa ai hoàn thiện trước đây và không ai có thể đặc tả đầy đủ cho bạn. Điều gì trong thử thách này khiến bạn lo lắng? Điều gì khiến bạn hào hứng?",
  "Kỹ năng, phẩm chất hoặc trải nghiệm nào của bạn có vẻ không liên quan trên hồ sơ nhưng thực tế lại tạo cho bạn một 'lợi thế không công bằng' để thành công trong vai trò này?",
] as const;
const questionsPl = [
  "Opowiedz nam o sobie i dlaczego uważasz, że będziesz dobrym wzmocnieniem zespołu Marketingu w GeoComply?",
  "Jak zmieniło się Twoje korzystanie z AI od pierwszego razu do dziś? Opowiedz, od czego zacząłeś/zaczęłaś i gdzie jesteś teraz, podając prawdziwy przykład czegoś, co dziś z nim robisz, a czego na początku nie pomyślałbyś/nie pomyślałabyś spróbować.",
  "Na tym stanowisku będziesz mieć cztery miesiące na pracę nad czymś, czego nikt wcześniej w pełni nie zbudował i czego nikt nie może za Ciebie w pełni opisać. Co w takim wyzwaniu Cię niepokoi? Co Cię ekscytuje?",
  "Jaka umiejętność, cecha lub doświadczenie może wydawać się nieistotne w dokumentach, ale w rzeczywistości daje Ci „nielojalną przewagę” na tym stanowisku?",
] as const;

export function translateSpotlight(language: Language, key: SpotlightMessageKey, vars?: Record<string, string | number>) {
  const dictionary = language === "vi" ? vi : language === "pl" ? pl : en;
  let text: string = dictionary[key] ?? en[key];
  if (vars) for (const [name, value] of Object.entries(vars)) text = text.replaceAll(`{${name}}`, String(value));
  return text;
}

export function spotlightQuestion(language: Language, question: number) {
  const questions = language === "vi" ? questionsVi : language === "pl" ? questionsPl : SPOTLIGHT_QUESTIONS_EN;
  return questions[question - 1] ?? SPOTLIGHT_QUESTIONS_EN[question - 1] ?? "";
}

export function useSpotlightI18n() {
  const { language } = useI18n();
  return {
    language,
    st: (key: SpotlightMessageKey, vars?: Record<string, string | number>) => translateSpotlight(language, key, vars),
    sq: (question: number) => spotlightQuestion(language, question),
  };
}
