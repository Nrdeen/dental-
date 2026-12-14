import snapshot from "./snapshot.json";

export type Lang = "en" | "tr";

const tables = snapshot as {
  en: Record<string, string>;
  tr: Record<string, string>;
  role: string;
};

const EXTRA_KEYS: Record<Lang, Record<string, string>> = {
  tr: {
    "nav.section.clinical": "KLİNİK YÖNETİM",
    "nav.section.records": "RAPORLAR VE KAYITLAR",
    "nav.treatment": "Tedavi Planı",
    "nav.consultation": "Hasta Sunum Modu",
    "nav.compare": "Karşılaştırma",
    "nav.audit": "Klinik İnceleme Geçmişi",
  },
  en: {
    "nav.section.clinical": "CLINICAL MANAGEMENT",
    "nav.section.records": "REPORTS & RECORDS",
    "nav.treatment": "Treatment Plan",
    "nav.consultation": "Patient Consultation",
    "nav.compare": "Comparison",
    "nav.audit": "Clinical Review History",
  },
};

export function translate(lang: Lang, key: string, vars?: Record<string, string | number>): string {
  const extra = EXTRA_KEYS[lang][key];
  const table = lang === "tr" ? tables.tr : tables.en;
  let text = extra ?? table[key] ?? tables.en[key] ?? key;
  if (vars) {
    for (const [name, value] of Object.entries(vars)) {
      text = text.replaceAll(`{${name}}`, String(value));
    }
  }
  return text;
}

export function findingLabel(lang: Lang, key: string): string {
  const mapped = `findings.${key}`;
  const table = lang === "tr" ? tables.tr : tables.en;
  if (table[mapped]) return table[mapped];
  if (tables.en[mapped]) return tables.en[mapped];
  return key;
}

export const previewCopy = {
  en: {
    brandSubtitle: "Digital Dentistry",
    banner: "Synthetic preview. No backend, database, or live inference.",
    skinRedesign: "Redesign",
    skinCurrent: "Current",
    statePopulated: "Populated",
    stateEmpty: "Empty",
    themeLight: "Light",
    themeDark: "Dark",
    filmMark: "SYNTHETIC — not a patient image",
    noScore: "Model confidence is not a clinical diagnosis or severity score",
    layoutOnly: "Synthetic layout fixture. Clinical rules stay in the protected engine.",
    signInBlocked: "Preview sign-in does not contact a server.",
    pdfBlocked: "Preview export disabled — PDF engine runs in the connected backend.",
    menu: "Menu",
    close: "Close",
    contour: "Contour Layer",
    fdiBadges: "FDI Badges",
    diseaseOverlay: "Disease Overlay",
    selectedTooth: "Selected Tooth",
    neutralNotHealthy: "Neutral contour does not imply the tooth is clinically healthy.",
    quickJump: "Quick jump to route or chart...",
    shortcutHint: "⌘K",
    collapseSidebar: "Collapse sidebar",
    expandSidebar: "Expand sidebar",
    activeChart: "Active Context",
    noActiveChart: "No chart selected",
    clearContext: "Clear",
    readyModulesTitle: "Active Clinical Modules",
    developingModulesTitle: "Research & Developing Modules",
    recentWorkflowsTitle: "Synthetic Demonstration Cases",
    openWorkstation: "Open Workstation",
    downloadPackage: "Export V2 ZIP",
    clinicalDisclaimerShort: "Research decision support tool. Not a standalone diagnostic device.",
    demoDataBadge: "Synthetic Demo Data",
    demoViewerSlotTitle: "Clinical Image Slot (Demo Mode)",
    demoViewerSlotHint: "Ready for real clinical image integration. Upload a local image or inspect the synthetic results.",
    awaitingImage: "Awaiting image",
    // Combined Report
    repTabSummary: "Summary",
    repTabSideBySide: "Side-by-Side Findings",
    repTabUncertainty: "Uncertainty & Conflicts",
    repTabPrint: "Print & PDF Preview",
    repSourceModality: "Source Modality",
    repNoAutoMerge: "Unrelated examinations are never merged automatically. Intraoral and panoramic modalities are linked only when FDI alignment is verified.",
    // Comparison
    cmpExamSelector: "Examination / Visit",
    cmpSyncedBadge: "Zoom & Pan Synced",
    cmpNoAutoDiff: "No automated disease progression or change detection is computed in this preview.",
    // Patient Management & Profile
    patSortLabel: "Sort by",
    patSortRecent: "Last visit",
    patSortName: "Name",
    patSortBirth: "Birth year",
    patNewBtn: "New Patient (Preview)",
    patMedicalHistory: "Medical & Dental History",
    patTimeline: "Clinical Visit Timeline",
    patReviewedFindings: "Physician-Reviewed Findings",
    patTreatmentFollowup: "Treatment & Follow-up",
    // Research Workspaces
    rndStatusBadge: "R&D — Model In Development",
    rndDisabledNotice: "AI analysis, automated measurements, and DICOM processing are not yet implemented for this modality.",
    rndUploadHint: "Upload a local sample image to inspect viewer framing and brightness/contrast tools.",
    // Patient Consultation View
    conTitle: "Patient Consultation View",
    conSubtitle: "Chairside visual communication showing only physician-approved clinical findings.",
    conPresentMode: "Presentation Mode",
    conExitPresent: "Exit Presentation",
    conApprovedOnlyBadge: "Physician-Approved Findings Only",
    conNoConfidenceNote: "Technical AI confidence scores are hidden in patient consultation mode.",
    conEmptyApproved: "No physician-approved findings yet. Accept findings in the Clinical Workstation or Review History to display them here.",
    conPrevFinding: "Previous",
    conNextFinding: "Next",
    // Treatment Plan
    trtTitle: "Treatment Plan",
    trtSubtitle: "Physician-entered procedures, treatment stages, appointments, and clinical follow-up.",
    trtPhysicianControlNotice: "Treatment plans are entered and controlled solely by the physician — never generated automatically from AI outputs.",
    trtAddProcedure: "Add Procedure",
    trtStagePlanned: "Planned",
    trtStageActive: "In Progress",
    trtStageCompleted: "Completed",
    trtStageFollowup: "Follow-up",
    // Clinical Review History (Audit)
    audTitle: "Clinical Review History",
    audSubtitle: "Track physician acceptance, rejection, and pending review decisions across examinations.",
    audNotProductionAudit: "Synthetic preview review log only — not an immutable production audit trail.",
    audAccepted: "Accepted",
    audRejected: "Rejected",
    audPending: "Pending",
    audPhysician: "Reviewing Physician",
    audTimestamp: "Timestamp",
    audNotes: "Review Notes",
  },
  tr: {
    brandSubtitle: "Dijital Diş Hekimliği",
    banner: "Sentetik önizleme. Sunucu, veritabanı veya canlı çıkarım yok.",
    skinRedesign: "Yeni Tasarım",
    skinCurrent: "Mevcut",
    statePopulated: "Dolu",
    stateEmpty: "Boş",
    themeLight: "Açık",
    themeDark: "Koyu",
    filmMark: "SENTETİK — hasta görüntüsü değil",
    noScore: "Model güven skoru klinik tanı veya şiddet derecesi değildir",
    layoutOnly: "Sentetik yerleşim fikstürü. Klinik kurallar korumalı motorda kalır.",
    signInBlocked: "Önizleme oturumu bir sunucuya bağlanmaz.",
    pdfBlocked: "Önizleme dışa aktarımı devre dışı — PDF motoru bağlı sunucuda çalışır.",
    menu: "Menü",
    close: "Kapat",
    contour: "Kontur Katmanı",
    fdiBadges: "FDI Etiketleri",
    diseaseOverlay: "Bulgu Katmanı",
    selectedTooth: "Seçili Diş",
    neutralNotHealthy: "Nötr kontur dişin klinik olarak sağlıklı olduğu anlamına gelmez.",
    quickJump: "Rota veya hasta kaydına git...",
    shortcutHint: "⌘K",
    collapseSidebar: "Kenar çubuğunu daralt",
    expandSidebar: "Kenar çubuğunu genişlet",
    activeChart: "Aktif Bağlam",
    noActiveChart: "Kayıt seçilmedi",
    clearContext: "Temizle",
    readyModulesTitle: "Aktif Klinik Modüller",
    developingModulesTitle: "Araştırma ve Geliştirme Modülleri",
    recentWorkflowsTitle: "Sentetik Örnek Vakalar",
    openWorkstation: "Çalışma Alanını Aç",
    downloadPackage: "V2 ZIP İndir",
    clinicalDisclaimerShort: "Araştırma amaçlı klinik karar destek aracı. Tek başına tanı cihazı değildir.",
    demoDataBadge: "Sentetik Örnek Veri",
    demoViewerSlotTitle: "Klinik Görüntü Alanı (Örnek Mod)",
    demoViewerSlotHint: "Gerçek klinik görüntü entegrasyonuna hazır. Kendi görüntünüzü yükleyebilir veya sentetik örnek veriyi inceleyebilirsiniz.",
    awaitingImage: "Görüntü bekleniyor",
    // Combined Report
    repTabSummary: "Özet",
    repTabSideBySide: "Karşılaştırmalı Bulgular",
    repTabUncertainty: "Belirsizlik ve Çelişkiler",
    repTabPrint: "Yazdırma ve PDF Önizleme",
    repSourceModality: "Kaynak Modalite",
    repNoAutoMerge: "İlişkisiz muayeneler otomatik olarak birleştirilmez. Ağız içi ve panoramik bulgular yalnızca doğrulanan FDI eşleşmesiyle ilişkilendirilir.",
    // Comparison
    cmpExamSelector: "Muayene / Ziyaret",
    cmpSyncedBadge: "Yakınlaştırma ve Kaydırma Eşitlendi",
    cmpNoAutoDiff: "Bu önizlemede otomatik hastalık ilerlemesi veya doğrulanmamış değişiklik tespiti hesaplanmaz.",
    // Patient Management & Profile
    patSortLabel: "Sırala",
    patSortRecent: "Son ziyaret",
    patSortName: "Hasta adı",
    patSortBirth: "Doğum yılı",
    patNewBtn: "Yeni Hasta (Önizleme)",
    patMedicalHistory: "Tıbbi ve Dental Geçmiş",
    patTimeline: "Klinik Ziyaret Zaman Çizelgesi",
    patReviewedFindings: "Hekim İncelemeli Bulgular",
    patTreatmentFollowup: "Tedavi ve Takip",
    // Research Workspaces
    rndStatusBadge: "Ar-Ge — Geliştirme Aşamasında",
    rndDisabledNotice: "Bu modalite için yapay zekâ çıkarımı, otomatik ölçüm veya DICOM işleme henüz etkin değildir.",
    rndUploadHint: "Görüntü çerçevesini ve parlaklık/kontrast araçlarını önizlemek için yerel bir örnek görüntü yükleyebilirsiniz.",
    // Patient Consultation View
    conTitle: "Hasta Sunum Modu",
    conSubtitle: "Yalnızca hekim tarafından onaylanmış klinik bulguları hasta dostu açıklamalarla gösterir.",
    conPresentMode: "Sunum Modu",
    conExitPresent: "Sunumdan Çık",
    conApprovedOnlyBadge: "Yalnızca Hekim Onaylı Bulgular",
    conNoConfidenceNote: "Hasta sunum modunda teknik yapay zekâ güven skorları gizlenir.",
    conEmptyApproved: "Henüz hekim tarafından onaylanmış bulgu bulunmuyor. Burada görüntülemek için Çalışma Alanından veya Klinik İnceleme Geçmişinden bulguları onaylayın.",
    conPrevFinding: "Önceki",
    conNextFinding: "Sonraki",
    // Treatment Plan
    trtTitle: "Tedavi Planı",
    trtSubtitle: "Hekim tarafından girilen işlemler, tedavi aşamaları, randevular ve klinik takip.",
    trtPhysicianControlNotice: "Tedavi planları yalnızca hekim tarafından oluşturulur ve düzenlenir — yapay zekâ bulgularından otomatik plan üretilmez.",
    trtAddProcedure: "İşlem Ekle",
    trtStagePlanned: "Planlandı",
    trtStageActive: "Devam Ediyor",
    trtStageCompleted: "Tamamlandı",
    trtStageFollowup: "Takip",
    // Clinical Review History (Audit)
    audTitle: "Klinik İnceleme Geçmişi",
    audSubtitle: "Muayeneler genelinde hekim kabul, ret ve bekleyen değerlendirme kararlarını takip edin.",
    audNotProductionAudit: "Yalnızca sentetik önizleme kayıtlarıdır — değiştirilemez üretim denetim sistemi değildir.",
    audAccepted: "Kabul Edildi",
    audRejected: "Reddedildi",
    audPending: "Beklemede",
    audPhysician: "İnceleyen Hekim",
    audTimestamp: "Zaman Damgası",
    audNotes: "İnceleme Notları",
  },
} as const;
