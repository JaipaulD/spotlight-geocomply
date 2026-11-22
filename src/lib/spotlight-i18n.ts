import { useI18n, type Language } from "./i18n";
import { SPOTLIGHT_QUESTION_VERSION, SPOTLIGHT_QUESTIONS_EN } from "./spotlight";

const en = {
  "nav.spotlight": "Spotlight",
  "nav.applicant": "Applicant view",
  "nav.reviewer": "Reviewer dashboard",
  "hero.eyebrow": "GEOCOMPLY · G'INTERN SPOTLIGHT",
  "hero.title": "Find the answer worth hearing first.",
  "hero.subtitle": "A focused review workspace for useful evidence—not automated hiring decisions.",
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
  "video.candidatePickUnavailable": "Candidate’s Pick is unavailable for this historical application.",
  "video.playlist": "Response playlist",
  "video.transcript": "Transcript",
  "video.hideTranscript": "Hide transcript",
  "video.speed": "Playback speed",
  "video.why": "Why SpotPick highlighted this answer",
  "video.explore": "Explore Common Response Themes",
  "video.demo": "Demo analysis · identical role, cohort and question version",
  "video.spotSummary": "This applicant answered the question and described a specific approach that was less commonly mentioned by other applicants.",
  "video.noSpot": "No response met both SpotPick criteria. Review every response as usual.",
  "video.questionVersion": "Original question · version {version}",
  "video.selectedQuestion": "Selected video · Question {number}",
  "analysis.title": "Common Response Themes",
  "analysis.sample": "{count} applicants · fictional demo data",
  "analysis.close": "Close themes",
  "analysis.hide": "Hide response themes",
  "analysis.selectedVideo": "Selected video · Question 3",
  "analysis.whyTitle": "Why SpotPick highlighted this answer",
  "analysis.commonTitle": "What most applicants mentioned",
  "analysis.commonText": "Many applicants said they would ask their manager for clarification.",
  "analysis.addedTitle": "What this applicant added",
  "analysis.addedText": "This applicant described creating a small test, getting feedback, and then deciding how to proceed.",
  "analysis.usefulTitle": "Why this may be useful",
  "analysis.usefulText": "This gives the reviewer another concrete example of how the applicant approaches a task when they are unsure how to begin.",
  "analysis.instruction": "Select a theme to see the supporting responses.",
  "analysis.applicants": "applicants",
  "analysis.manager": "Ask manager for clarification",
  "analysis.research": "Research the task independently",
  "analysis.steps": "Break the task into smaller steps",
  "analysis.test": "Create a small test and get feedback",
  "analysis.mentioned": "Mentioned in this answer",
  "analysis.matching": "{count} applicants mentioned this theme",
  "analysis.preview": "Preview Response",
  "analysis.overlap": "Applicants can mention multiple themes, so counts do not need to add up to 40.",
  "analysis.notRecommendation": "SpotPick surfaces potentially useful information; it does not judge applicant quality or make hiring decisions.",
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
  "hero.eyebrow": "GEOCOMPLY · G'INTERN SPOTLIGHT", "hero.title": "Tìm câu trả lời đáng nghe trước tiên.", "hero.subtitle": "Không gian đánh giá tập trung vào thông tin hữu ích—không phải quyết định tuyển dụng tự động.", "hero.badge": "Bản mẫu tương tác",
  "dashboard.role": "Vị trí", "dashboard.allRoles": "Tất cả vị trí", "dashboard.sort": "Sắp xếp", "dashboard.sortScore": "Điểm tổng cao nhất", "dashboard.sortName": "Tên ứng viên", "dashboard.sortDate": "Ngày hoàn thành", "dashboard.allStatuses": "Tất cả trạng thái", "dashboard.candidateId": "Ứng viên {id}", "dashboard.video": "Video", "dashboard.spotlight": "Spotlight sẵn sàng",
  "drawer.queue": "{position} trên {total} trong danh sách", "drawer.video": "Bằng chứng video", "drawer.documents": "Tài liệu", "drawer.evaluation": "Đánh giá", "drawer.back": "Quay lại ứng viên {id}", "drawer.shortcuts": "Dùng ← → để đổi ứng viên · Esc để đóng",
  "video.spotPick": "SpotPick", "video.candidatePick": "Lựa chọn của ứng viên", "video.candidatePickUnavailable": "Không có lựa chọn của ứng viên cho hồ sơ trước đây này.", "video.playlist": "Danh sách câu trả lời", "video.transcript": "Bản ghi", "video.hideTranscript": "Ẩn bản ghi", "video.speed": "Tốc độ phát", "video.why": "Vì sao SpotPick nêu bật câu trả lời này", "video.explore": "Khám phá các chủ đề phản hồi phổ biến", "video.demo": "Phân tích mẫu · cùng vị trí, nhóm và phiên bản câu hỏi", "video.spotSummary": "Ứng viên đã trả lời đúng câu hỏi và mô tả một cách tiếp cận cụ thể ít được các ứng viên khác đề cập.", "video.noSpot": "Không có câu trả lời đáp ứng cả hai tiêu chí SpotPick. Hãy xem mọi câu trả lời như thường lệ.", "video.questionVersion": "Câu hỏi gốc · phiên bản {version}", "video.selectedQuestion": "Video đã chọn · Câu hỏi {number}",
  "analysis.title": "Các chủ đề phản hồi phổ biến", "analysis.sample": "{count} ứng viên · dữ liệu demo hư cấu", "analysis.close": "Đóng chủ đề", "analysis.hide": "Ẩn chủ đề phản hồi", "analysis.selectedVideo": "Video đã chọn · Câu hỏi 3", "analysis.whyTitle": "Vì sao SpotPick nêu bật câu trả lời này", "analysis.commonTitle": "Điều đa số ứng viên đề cập", "analysis.commonText": "Nhiều ứng viên nói rằng họ sẽ hỏi người quản lý để làm rõ.", "analysis.addedTitle": "Điều ứng viên này bổ sung", "analysis.addedText": "Ứng viên mô tả việc tạo một thử nghiệm nhỏ, nhận góp ý rồi quyết định cách tiếp tục.", "analysis.usefulTitle": "Vì sao thông tin này có thể hữu ích", "analysis.usefulText": "Điều này cho người đánh giá thêm một ví dụ cụ thể về cách ứng viên tiếp cận nhiệm vụ khi chưa biết bắt đầu từ đâu.", "analysis.instruction": "Chọn chủ đề để xem các câu trả lời liên quan.", "analysis.applicants": "ứng viên", "analysis.manager": "Hỏi người quản lý để làm rõ", "analysis.research": "Tự tìm hiểu nhiệm vụ", "analysis.steps": "Chia nhiệm vụ thành các bước nhỏ", "analysis.test": "Tạo thử nghiệm nhỏ và nhận góp ý", "analysis.mentioned": "Có trong câu trả lời này", "analysis.matching": "{count} ứng viên đề cập chủ đề này", "analysis.preview": "Xem câu trả lời", "analysis.overlap": "Ứng viên có thể đề cập nhiều chủ đề nên tổng các số đếm không cần bằng 40.", "analysis.notRecommendation": "SpotPick chỉ gợi ý thông tin có thể hữu ích; không đánh giá chất lượng ứng viên hoặc quyết định tuyển dụng.",
  "compare.title": "So sánh nhanh", "compare.readOnly": "So sánh tạm thời chỉ đọc · không có thao tác đánh giá", "compare.return": "Quay lại ứng viên {id}", "compare.openFull": "Mở hồ sơ đánh giá đầy đủ", "compare.same": "Cùng vị trí, nhóm và phiên bản câu hỏi chính xác",
  "docs.resume": "Sơ yếu lý lịch", "docs.cover": "Thư xin việc", "docs.zoomOut": "Thu nhỏ", "docs.zoomIn": "Phóng to", "docs.fit": "Vừa chiều rộng", "docs.expand": "Mở rộng tài liệu", "docs.open": "Mở trong thẻ mới", "docs.close": "Đóng tài liệu mở rộng", "docs.page": "Trang 1 trên 1", "docs.fictional": "Tài liệu hư cấu", "docs.empty": "Ứng viên chưa nộp thư xin việc.", "docs.summary": "Sinh viên vận hành marketing tập trung vào tự động hóa, chiến dịch vòng đời và thử nghiệm rõ ràng.", "docs.experience": "Kinh nghiệm", "docs.education": "Học vấn", "docs.skills": "Kỹ năng", "docs.coverGreeting": "Kính gửi nhóm tuyển dụng GeoComply,", "docs.coverBody": "Tôi mong có cơ hội biến các vấn đề marketing chưa rõ thành những thử nghiệm nhỏ, đo lường được. Tôi mang theo sự tò mò, khả năng lắng nghe và cách tiếp cận tự động hóa thực tế.",
  "eval.scores": "Điểm đánh giá", "eval.details": "Chi tiết bài đánh giá", "eval.cohort": "Nhóm", "eval.submitFeedback": "Gửi phản hồi", "eval.stageUpdated": "Đã cập nhật bước quy trình", "eval.statusUpdated": "Đã cập nhật trạng thái ứng viên", "eval.moveNext": "Chuyển sang bước tiếp theo", "eval.shortlist": "Đưa vào danh sách rút gọn", "eval.interview": "Lên lịch phỏng vấn", "eval.offer": "Chuyển sang thư mời", "eval.integrity": "Tính trung thực", "eval.tabs": "Lần chuyển thẻ", "eval.fullscreen": "Lần thoát toàn màn hình", "eval.events": "Sự kiện đã ghi", "eval.savedNotes": "Ghi chú đã lưu", "eval.customTag": "Thẻ tùy chỉnh", "eval.addTag": "Thêm thẻ", "eval.feedback": "Phản hồi Lever", "eval.answers": "Chi tiết câu trả lời", "eval.actions": "Thao tác quy trình", "eval.simulated": "Cập nhật Lever mô phỏng · không có kết nối trực tiếp", "eval.rejectTitle": "Từ chối ứng viên này?", "eval.rejectText": "Bản mẫu sẽ đánh dấu ứng viên bị từ chối. Không hệ thống bên ngoài nào bị thay đổi.", "eval.confirmReject": "Xác nhận từ chối", "eval.cancel": "Hủy", "eval.reset": "Đặt lại bản mẫu Spotlight", "eval.resetDone": "Đã đặt lại bản mẫu Spotlight",
  "pick.eyebrow": "ỨNG VIÊN · BƯỚC CUỐI", "pick.title": "Chọn câu trả lời thể hiện bạn rõ nhất", "pick.subtitle": "Xem lại bốn bản ghi và chọn một. Không cần ghi mới hoặc viết lý do.", "pick.selected": "Đã chọn", "pick.choose": "Chọn câu trả lời này", "pick.confirm": "Xác nhận lựa chọn của ứng viên", "pick.confirmed": "Đã xác nhận lựa chọn của bạn", "pick.confirmedText": "Nhà tuyển dụng sẽ thấy câu trả lời này được gắn nhãn là lựa chọn của bạn.", "pick.change": "Bạn có thể xem lại và thay đổi lựa chọn trước khi xác nhận.", "pick.done": "Đã xác nhận lựa chọn", "pick.back": "Quay lại bản mẫu đánh giá",
};

const pl: SpotlightDictionary = {
  "nav.spotlight": "Spotlight", "nav.applicant": "Widok kandydata", "nav.reviewer": "Panel recenzenta",
  "hero.eyebrow": "GEOCOMPLY · G'INTERN SPOTLIGHT", "hero.title": "Znajdź odpowiedź, której warto posłuchać najpierw.", "hero.subtitle": "Skupiona przestrzeń do przeglądania przydatnych informacji—nie automatycznych decyzji rekrutacyjnych.", "hero.badge": "Interaktywne demo",
  "dashboard.role": "Rola", "dashboard.allRoles": "Wszystkie role", "dashboard.sort": "Sortuj", "dashboard.sortScore": "Najwyższy wynik ogólny", "dashboard.sortName": "Imię i nazwisko", "dashboard.sortDate": "Data ukończenia", "dashboard.allStatuses": "Wszystkie statusy", "dashboard.candidateId": "Kandydat {id}", "dashboard.video": "Wideo", "dashboard.spotlight": "Spotlight gotowe",
  "drawer.queue": "{position} z {total} w tej kolejce", "drawer.video": "Dowody wideo", "drawer.documents": "Dokumenty", "drawer.evaluation": "Ocena", "drawer.back": "Wróć do kandydata {id}", "drawer.shortcuts": "Użyj ← →, aby zmienić kandydata · Esc, aby zamknąć",
  "video.spotPick": "SpotPick", "video.candidatePick": "Wybór kandydata", "video.candidatePickUnavailable": "Wybór kandydata jest niedostępny dla tej historycznej aplikacji.", "video.playlist": "Lista odpowiedzi", "video.transcript": "Transkrypcja", "video.hideTranscript": "Ukryj transkrypcję", "video.speed": "Szybkość odtwarzania", "video.why": "Dlaczego SpotPick wyróżniło tę odpowiedź", "video.explore": "Zobacz najczęstsze tematy odpowiedzi", "video.demo": "Analiza demo · identyczna rola, kohorta i wersja pytania", "video.spotSummary": "Kandydat odpowiedział na pytanie i opisał konkretne podejście, które rzadziej pojawiało się u innych kandydatów.", "video.noSpot": "Żadna odpowiedź nie spełniła obu kryteriów SpotPick. Sprawdź wszystkie odpowiedzi jak zwykle.", "video.questionVersion": "Oryginalne pytanie · wersja {version}", "video.selectedQuestion": "Wybrane wideo · Pytanie {number}",
  "analysis.title": "Najczęstsze tematy odpowiedzi", "analysis.sample": "{count} kandydatów · fikcyjne dane demo", "analysis.close": "Zamknij tematy", "analysis.hide": "Ukryj tematy odpowiedzi", "analysis.selectedVideo": "Wybrane wideo · Pytanie 3", "analysis.whyTitle": "Dlaczego SpotPick wyróżniło tę odpowiedź", "analysis.commonTitle": "Co wymieniło większość kandydatów", "analysis.commonText": "Wielu kandydatów powiedziało, że poprosiłoby przełożonego o wyjaśnienie.", "analysis.addedTitle": "Co dodał ten kandydat", "analysis.addedText": "Kandydat opisał wykonanie małego testu, uzyskanie opinii, a następnie podjęcie decyzji o dalszym postępowaniu.", "analysis.usefulTitle": "Dlaczego to może być przydatne", "analysis.usefulText": "Daje recenzentowi kolejny konkretny przykład tego, jak kandydat podchodzi do zadania, gdy nie wie, od czego zacząć.", "analysis.instruction": "Wybierz temat, aby zobaczyć powiązane odpowiedzi.", "analysis.applicants": "kandydatów", "analysis.manager": "Prośba przełożonego o wyjaśnienie", "analysis.research": "Samodzielne zbadanie zadania", "analysis.steps": "Podział zadania na mniejsze kroki", "analysis.test": "Mały test i uzyskanie opinii", "analysis.mentioned": "Wymienione w tej odpowiedzi", "analysis.matching": "{count} kandydatów wymieniło ten temat", "analysis.preview": "Podgląd odpowiedzi", "analysis.overlap": "Kandydaci mogą wymieniać wiele tematów, więc liczby nie muszą sumować się do 40.", "analysis.notRecommendation": "SpotPick wskazuje potencjalnie przydatne informacje; nie ocenia jakości kandydata ani nie podejmuje decyzji rekrutacyjnych.",
  "compare.title": "Szybkie porównanie", "compare.readOnly": "Tymczasowe porównanie tylko do odczytu · bez działań oceniających", "compare.return": "Wróć do kandydata {id}", "compare.openFull": "Otwórz pełną ocenę kandydata", "compare.same": "Ta sama rola, kohorta i dokładna wersja pytania",
  "docs.resume": "CV", "docs.cover": "List motywacyjny", "docs.zoomOut": "Pomniejsz", "docs.zoomIn": "Powiększ", "docs.fit": "Dopasuj do szerokości", "docs.expand": "Rozwiń dokument", "docs.open": "Otwórz w nowej karcie", "docs.close": "Zamknij rozwinięty dokument", "docs.page": "Strona 1 z 1", "docs.fictional": "Fikcyjny dokument", "docs.empty": "Do tej aplikacji nie dodano listu motywacyjnego.", "docs.summary": "Student/ka marketingu zainteresowany/a automatyzacją, kampaniami cyklu życia i jasnymi eksperymentami.", "docs.experience": "Doświadczenie", "docs.education": "Wykształcenie", "docs.skills": "Umiejętności", "docs.coverGreeting": "Szanowny zespole rekrutacyjny GeoComply,", "docs.coverBody": "Chcę zamieniać niejasne problemy marketingowe w małe, mierzalne eksperymenty. Wnoszę ciekawość, uważne słuchanie i praktyczne podejście do automatyzacji.",
  "eval.scores": "Wyniki ocen", "eval.details": "Szczegóły oceny", "eval.cohort": "Kohorta", "eval.submitFeedback": "Wyślij opinię", "eval.stageUpdated": "Zaktualizowano etap procesu", "eval.statusUpdated": "Zaktualizowano status kandydata", "eval.moveNext": "Przenieś do następnego etapu", "eval.shortlist": "Dodaj do krótkiej listy", "eval.interview": "Zaplanuj rozmowę", "eval.offer": "Przenieś do oferty", "eval.integrity": "Rzetelność oceny", "eval.tabs": "Zmiany kart", "eval.fullscreen": "Wyjścia z pełnego ekranu", "eval.events": "Zarejestrowane zdarzenia", "eval.savedNotes": "Zapisane notatki", "eval.customTag": "Własny tag", "eval.addTag": "Dodaj tag", "eval.feedback": "Opinie Lever", "eval.answers": "Szczegóły odpowiedzi", "eval.actions": "Działania w procesie", "eval.simulated": "Symulowana aktualizacja Lever · brak połączenia na żywo", "eval.rejectTitle": "Odrzucić tego kandydata?", "eval.rejectText": "Demo oznaczy kandydata jako odrzuconego. Żaden zewnętrzny system nie zostanie zmieniony.", "eval.confirmReject": "Potwierdź odrzucenie", "eval.cancel": "Anuluj", "eval.reset": "Resetuj demo Spotlight", "eval.resetDone": "Zresetowano demo Spotlight",
  "pick.eyebrow": "KANDYDAT · OSTATNI KROK", "pick.title": "Wybierz odpowiedź, która najlepiej Cię reprezentuje", "pick.subtitle": "Odtwórz cztery nagrania i wybierz jedno. Bez nowego nagrania i pisemnego uzasadnienia.", "pick.selected": "Wybrano", "pick.choose": "Wybierz tę odpowiedź", "pick.confirm": "Potwierdź wybór kandydata", "pick.confirmed": "Twój wybór został potwierdzony", "pick.confirmedText": "Recenzent zobaczy tę odpowiedź oznaczoną jako Twój własny wybór.", "pick.change": "Możesz odtwarzać odpowiedzi i zmieniać wybór przed potwierdzeniem.", "pick.done": "Wybór potwierdzony", "pick.back": "Wróć do demo recenzenta",
};

const questionsVi = [
  "Hãy giới thiệu về bản thân và lý do bạn muốn làm việc tại GeoComply.",
  "Hãy kể về một lần bạn nhận ra một vấn đề và chủ động giải quyết nó.",
  "Khi được giao một nhiệm vụ mà bạn không chắc nên bắt đầu như thế nào, bạn sẽ làm gì?",
  "Hãy kể về một lần kế hoạch của bạn thay đổi bất ngờ. Điều gì đã xảy ra và bạn đã làm gì?",
] as const;
const questionsPl = [
  "Opowiedz nam o sobie i dlaczego chcesz pracować w GeoComply.",
  "Opowiedz o sytuacji, w której zauważyłeś/zauważyłaś problem i podjąłeś/podjęłaś działanie.",
  "Co zrobiłbyś/zrobiłabyś, gdy otrzymujesz zadanie i nie wiesz, od czego zacząć?",
  "Opowiedz o sytuacji, w której Twoje plany nieoczekiwanie się zmieniły. Co się wydarzyło i co zrobiłeś/zrobiłaś?",
] as const;

export function translateSpotlight(language: Language, key: SpotlightMessageKey, vars?: Record<string, string | number>) {
  const dictionary = language === "vi" ? vi : language === "pl" ? pl : en;
  let text: string = dictionary[key] ?? en[key];
  if (vars) for (const [name, value] of Object.entries(vars)) text = text.replaceAll(`{${name}}`, String(value));
  return text;
}

const questionSetsByVersion: Record<string, Record<Language, readonly string[]>> = {
  [SPOTLIGHT_QUESTION_VERSION]: { en: SPOTLIGHT_QUESTIONS_EN, vi: questionsVi, pl: questionsPl },
};

export function spotlightQuestion(language: Language, question: number, questionVersion = SPOTLIGHT_QUESTION_VERSION) {
  return questionSetsByVersion[questionVersion]?.[language][question - 1] ?? "";
}

export function useSpotlightI18n() {
  const { language } = useI18n();
  return {
    language,
    st: (key: SpotlightMessageKey, vars?: Record<string, string | number>) => translateSpotlight(language, key, vars),
    sq: (question: number, questionVersion?: string) => spotlightQuestion(language, question, questionVersion),
  };
}
