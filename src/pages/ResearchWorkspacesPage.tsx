import { FlaskConical, Info, Layers, Play } from "lucide-react";
import { useState } from "react";
import { ModuleIconById } from "../components/icons/DentalIcons";
import { Button, Card, SectionHeader, StatusText, UnderlineTabs, cn } from "../components/ui/DesignPrimitives";
import { EmptyClinicalViewer } from "../components/ui/EmptyClinicalViewer";
import { usePreview } from "../preview/context";
import { MODULES } from "../preview/fixtures";

type RndModuleId = "periapical" | "bitewing" | "cephalometric" | "cbct" | "orthodontic";

export function ResearchWorkspacePage({ moduleId }: { moduleId: RndModuleId }) {
  const { lang, t, copy } = usePreview();
  const mod = MODULES.find((m) => m.id === moduleId) ?? MODULES[2];

  const [periapicalRegion, setPeriapicalRegion] = useState<"anterior" | "premolar" | "molar">("molar");
  const [bitewingSide, setBitewingSide] = useState<"right" | "left">("right");
  const [cbctPlane, setCbctPlane] = useState<"axial" | "coronal" | "sagittal">("axial");
  const [orthoView, setOrthoView] = useState<"frontal" | "upper_arch" | "lower_arch" | "profile">("frontal");

  const panelSpecs: Record<
    RndModuleId,
    {
      badge: string;
      rows: Array<{ labelTr: string; labelEn: string }>;
      noticeTr: string;
      noticeEn: string;
    }
  > = {
    periapical: {
      badge: "PA · Ar-Ge",
      rows: [
        { labelTr: "Periapikal Lezyon Tespiti", labelEn: "Periapical Lesion Detection" },
        { labelTr: "Kök Kanalı ve Dolgu Değerlendirmesi", labelEn: "Root Canal & Obturation Check" },
        { labelTr: "Alveoler Kemik Desteği", labelEn: "Alveolar Bone Support" },
      ],
      noticeTr: "Periapikal yapay zekâ çıkarımı ve apeks ölçümü henüz etkinleştirilmemiştir.",
      noticeEn: "Periapical AI inference and apex measurement are not yet enabled.",
    },
    bitewing: {
      badge: "BW · Ar-Ge",
      rows: [
        { labelTr: "Arayüz Çürük Tespiti", labelEn: "Interproximal Caries Detection" },
        { labelTr: "Restorasyon Kenar Uyumu", labelEn: "Restoration Margin Integrity" },
        { labelTr: "Krestal Kemik Seviyesi", labelEn: "Crestal Bone Level" },
      ],
      noticeTr: "Bitewing arayüz değerlendirme modeli araştırma aşamasındadır; otomatik sonuç üretilmez.",
      noticeEn: "Bitewing interproximal model is in research; no automated results are produced.",
    },
    cephalometric: {
      badge: "CEPH · Ar-Ge",
      rows: [
        { labelTr: "SNA / SNB / ANB Referansları", labelEn: "SNA / SNB / ANB Landmarks" },
        { labelTr: "FMA ve İnsizal Açı Ölçümleri", labelEn: "FMA & Incisor Angle Metrics" },
        { labelTr: "Sefalometrik İşaretleme", labelEn: "Cephalometric Landmarking" },
      ],
      noticeTr: "Otomatik sefalometrik nokta işaretleme ve açı hesaplamaları henüz uygulanmamıştır.",
      noticeEn: "Automated cephalometric landmarking and angular measurements are not implemented.",
    },
    cbct: {
      badge: "CBCT 3B · Ar-Ge",
      rows: [
        { labelTr: "DICOM Hacim Yükleme (Planlı)", labelEn: "DICOM Volume Ingestion (Planned)" },
        { labelTr: "MPR Aksiyel / Koronal / Sagittal Dilim", labelEn: "MPR Axial / Coronal / Sagittal Slices" },
        { labelTr: "3B Kemik & Sinir Kanalı İncelemesi", labelEn: "3D Bone & Nerve Canal Review" },
      ],
      noticeTr: "DICOM işleme, 3B hacimsel görselleştirme ve CBCT ölçümleri bu sürümde etkin değildir.",
      noticeEn: "DICOM processing, 3D volumetric rendering, and CBCT measurements are not implemented.",
    },
    orthodontic: {
      badge: "ORTHO · Ar-Ge",
      rows: [
        { labelTr: "Ark Formu ve Çapraşıklık İndeksi", labelEn: "Arch Form & Crowding Index" },
        { labelTr: "Overjet / Overbite Ön Değerlendirme", labelEn: "Overjet / Overbite Pre-Assessment" },
        { labelTr: "Oklüzal İlişki Sınıflandırması", labelEn: "Occlusal Relation Classification" },
      ],
      noticeTr: "Ortodontik analiz algoritmaları geliştirme aşamasındadır; yalnızca önizleme düzeni sunulur.",
      noticeEn: "Orthodontic analysis algorithms are in development; layout preview only.",
    },
  };

  const spec = panelSpecs[moduleId];

  return (
    <div className="space-y-3.5">
      <SectionHeader
        title={t(mod.titleKey)}
        description={t(mod.descKey)}
        actions={
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] border border-[var(--dv-border)] bg-[var(--dv-medium-soft)] text-[12px] font-semibold text-[var(--dv-medium)]">
              <FlaskConical size={13.5} />
              <span>{copy.rndStatusBadge}</span>
            </span>
            <Button variant="primary" size="sm" disabled title={copy.rndDisabledNotice}>
              <Play size={13} />
              <span>{t("intra.ws.start")}</span>
            </Button>
          </div>
        }
      />

      {/* Modality-Specific Compact Toolbar */}
      <Card className="px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          {moduleId === "periapical" ? (
            <UnderlineTabs
              ariaLabel={t(mod.titleKey)}
              value={periapicalRegion}
              onChange={setPeriapicalRegion}
              className="border-b-0"
              items={[
                { id: "molar", label: lang === "tr" ? "Molar Bölge" : "Molar Region" },
                { id: "premolar", label: lang === "tr" ? "Premolar Bölge" : "Premolar Region" },
                { id: "anterior", label: lang === "tr" ? "Anterior Bölge" : "Anterior Region" },
              ]}
            />
          ) : moduleId === "bitewing" ? (
            <UnderlineTabs
              ariaLabel={t(mod.titleKey)}
              value={bitewingSide}
              onChange={setBitewingSide}
              className="border-b-0"
              items={[
                { id: "right", label: lang === "tr" ? "Sağ Bitewing" : "Right Bitewing" },
                { id: "left", label: lang === "tr" ? "Sol Bitewing" : "Left Bitewing" },
              ]}
            />
          ) : moduleId === "cbct" ? (
            <UnderlineTabs
              ariaLabel={t(mod.titleKey)}
              value={cbctPlane}
              onChange={setCbctPlane}
              className="border-b-0"
              items={[
                { id: "axial", label: lang === "tr" ? "Aksiyel Düzlem" : "Axial Plane" },
                { id: "coronal", label: lang === "tr" ? "Koronal Düzlem" : "Coronal Plane" },
                { id: "sagittal", label: lang === "tr" ? "Sagittal Düzlem" : "Sagittal Plane" },
              ]}
            />
          ) : moduleId === "orthodontic" ? (
            <UnderlineTabs
              ariaLabel={t(mod.titleKey)}
              value={orthoView}
              onChange={setOrthoView}
              className="border-b-0"
              items={[
                { id: "frontal", label: lang === "tr" ? "Frontal Oklüzyon" : "Frontal Occlusion" },
                { id: "upper_arch", label: lang === "tr" ? "Üst Ark" : "Upper Arch" },
                { id: "lower_arch", label: lang === "tr" ? "Alt Ark" : "Lower Arch" },
                { id: "profile", label: lang === "tr" ? "Lateral Profil" : "Lateral Profile" },
              ]}
            />
          ) : (
            <span className="text-[12px] font-semibold text-[var(--dv-text-secondary)]">
              {lang === "tr" ? "Lateral Sefalometrik Projeksiyon" : "Lateral Cephalometric Projection"}
            </span>
          )}
        </div>

        <StatusText tone="developing">{t("mod.developing")}</StatusText>
      </Card>

      {/* Main Split: Empty Viewer Stage (8 cols) + R&D Scope & Status Panel (4 cols) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-3.5 items-start">
        <div className="xl:col-span-8 space-y-3">
          <EmptyClinicalViewer
            minHeightClass="min-h-[390px] sm:min-h-[430px]"
            badgeLabel={copy.rndStatusBadge}
            title={
              moduleId === "cbct"
                ? `${t(mod.titleKey)} — ${cbctPlane.toUpperCase()}`
                : t(mod.titleKey)
            }
            hint={copy.rndUploadHint}
            modalityTag={spec.badge}
            headerLeft={
              <div className="flex items-center gap-2">
                <ModuleIconById id={moduleId} size={15} className="text-[var(--dv-primary)]" />
                <span className="font-semibold text-[var(--dv-text)]">{t(mod.titleKey)}</span>
              </div>
            }
          />
        </div>

        <Card className="xl:col-span-4 overflow-hidden">
          <div className="px-4 py-3 border-b border-[var(--dv-border)] flex items-center justify-between gap-2">
            <h2 className="text-[16px] font-bold text-[var(--dv-text)]">
              {lang === "tr" ? "Modül Durumu ve Kapsam" : "Module Status & Scope"}
            </h2>
            <span className="text-[11.5px] font-semibold px-2 py-0.5 rounded-[5px] bg-[var(--dv-medium-soft)] text-[var(--dv-medium)]">
              {t("intra.ws.planned")}
            </span>
          </div>

          <div className="p-4 space-y-3.5">
            <div className="rounded-[10px] border border-[var(--dv-border)] bg-[var(--dv-surface-soft)] p-3.5 flex items-start gap-2.5">
              <Info size={16} className="text-[var(--dv-primary)] shrink-0 mt-0.5" />
              <p className="text-[12px] text-[var(--dv-text-secondary)] leading-relaxed">
                {lang === "tr" ? spec.noticeTr : spec.noticeEn}
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-[12px] font-semibold text-[var(--dv-text-secondary)]">
                {lang === "tr" ? "Planlanan Değerlendirme Başlıkları" : "Planned Assessment Capabilities"}
              </h3>
              <ul className="rounded-[10px] border border-[var(--dv-border)] divide-y divide-[var(--dv-border-subtle)] bg-[var(--dv-card)]">
                {spec.rows.map((r, i) => (
                  <li key={i} className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                    <span className="text-[13px] font-medium text-[var(--dv-text)]">
                      {lang === "tr" ? r.labelTr : r.labelEn}
                    </span>
                    <span className="font-mono-num text-[12px] font-semibold text-[var(--dv-text-secondary)]">—</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-[12px] text-[var(--dv-text-secondary)] leading-relaxed">{copy.rndDisabledNotice}</p>
          </div>
        </Card>
      </div>
    </div>
  );
}

export function MultimodalHubPage() {
  const { lang, t, copy, go } = usePreview();

  return (
    <div className="max-w-4xl space-y-3.5">
      <SectionHeader
        title={t("mod.multimodalTitle")}
        description={t("mod.multimodal")}
        actions={
          <Button variant="primary" size="sm" onClick={() => go("/report")}>
            <Layers size={13.5} />
            <span>{t("nav.combined")}</span>
          </Button>
        }
      />

      <Card className="p-5 space-y-4">
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-[10px] bg-[var(--dv-primary-soft)] text-[var(--dv-primary)] flex items-center justify-center shrink-0">
            <ModuleIconById id="multimodal" size={22} />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h2 className="text-[16px] font-bold text-[var(--dv-text)]">{t("mod.ready")}</h2>
              <StatusText tone="ready">{t("mod.ready")}</StatusText>
            </div>
            <p className="text-[12px] text-[var(--dv-text-secondary)] leading-relaxed">{copy.repNoAutoMerge}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-[var(--dv-border-subtle)]">
          <button
            type="button"
            onClick={() => go("/intraoral")}
            className="text-left rounded-[10px] border border-[var(--dv-border)] bg-[var(--dv-surface-soft)] hover:border-[var(--dv-primary)]/40 p-3.5 transition-colors cursor-pointer space-y-1"
          >
            <div className="text-[14px] font-bold text-[var(--dv-text)]">{t("mod.intraoralTitle")}</div>
            <div className="text-[12px] text-[var(--dv-text-secondary)]">
              {lang === "tr" ? "Çürük & MIO sınıflandırması" : "Caries & MIO evaluation"}
            </div>
          </button>

          <button
            type="button"
            onClick={() => go("/xray")}
            className="text-left rounded-[10px] border border-[var(--dv-border)] bg-[var(--dv-surface-soft)] hover:border-[var(--dv-primary)]/40 p-3.5 transition-colors cursor-pointer space-y-1"
          >
            <div className="text-[14px] font-bold text-[var(--dv-text)]">{t("mod.panoramicTitle")}</div>
            <div className="text-[12px] text-[var(--dv-text-secondary)]">
              {lang === "tr" ? "OPG & Yetişkin FDI haritası" : "OPG & Adult FDI chart"}
            </div>
          </button>

          <button
            type="button"
            onClick={() => go("/report")}
            className="text-left rounded-[10px] border border-[var(--dv-primary)]/35 bg-[var(--dv-primary-soft)] hover:opacity-95 p-3.5 transition-opacity cursor-pointer space-y-1"
          >
            <div className="text-[14px] font-bold text-[var(--dv-primary)]">{t("nav.combined")}</div>
            <div className="text-[12px] text-[var(--dv-text-secondary)]">
              {lang === "tr" ? "Birleşik FDI raporunu aç" : "Open combined FDI report"}
            </div>
          </button>
        </div>
      </Card>
    </div>
  );
}
