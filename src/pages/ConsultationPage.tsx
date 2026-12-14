import { CheckCircle2, ChevronLeft, ChevronRight, Maximize2, Minimize2, ShieldCheck } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { DentalFdiChart } from "../components/analysis/DentalFdiChart";
import { Button, Card, EmptyState, SectionHeader, cn } from "../components/ui/DesignPrimitives";
import { EmptyClinicalViewer } from "../components/ui/EmptyClinicalViewer";
import { findingLabel } from "../i18n/catalog";
import { usePreview } from "../preview/context";
import {
  FINDING_COLOR_CSS,
  readSyntheticChart,
  readSyntheticMultimodalRows,
} from "../preview/fixtures";

const PATIENT_FRIENDLY_COPY: Record<
  string,
  { trTitle: string; enTitle: string; trExplain: string; enExplain: string }
> = {
  caries: {
    trTitle: "Diş Minesinde / Dentinde Çürük Başlangıcı",
    enTitle: "Tooth Enamel / Dentin Decay Area",
    trExplain:
      "Hekiminiz tarafından onaylanan bu bölgede diş yapısının korunması için dolgu değerlendirmesi önerilebilir.",
    enExplain:
      "Your dentist confirmed a cavity area on this tooth and may recommend a conservative filling evaluation.",
  },
  filling: {
    trTitle: "Mevcut Diş Dolgusu",
    enTitle: "Existing Dental Restoration",
    trExplain:
      "Bu dişte daha önce yapılmış bir dolgu bulunmaktadır. Hekiminiz kenar uyumunun kontrolünü onayladı.",
    enExplain:
      "This tooth has an existing dental filling that your dentist reviewed during your examination.",
  },
  impacted: {
    trTitle: "Gömülü / Sürme Takibi Gereken Diş",
    enTitle: "Impacted Tooth Position Review",
    trExplain:
      "Bu dişin çene içindeki konumu hekiminiz tarafından değerlendirilmektedir.",
    enExplain:
      "The position of this tooth within the jaw is being monitored by your dentist.",
  },
};

export function ConsultationPage() {
  const { lang, fill, t, copy, go, activeChartId, findingReviews } = usePreview();
  const [presentationMode, setPresentationMode] = useState(false);

  const chart = activeChartId ? readSyntheticChart(activeChartId) : null;

  // Strictly ONLY physician-approved findings ("accepted") are permitted here!
  const approvedFindings = useMemo(() => {
    if (fill === "empty") return [];
    const rows = readSyntheticMultimodalRows(fill);
    return rows.filter((r) => (findingReviews[r.reviewId] ?? r.defaultReview) === "accepted");
  }, [fill, findingReviews]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedFdi, setSelectedFdi] = useState<string | null>(null);

  useEffect(() => {
    if (approvedFindings.length > 0) {
      setActiveIndex(0);
      setSelectedFdi(approvedFindings[0].fdi);
    } else {
      setSelectedFdi(null);
    }
  }, [approvedFindings]);

  const activeFinding = approvedFindings[activeIndex] ?? null;

  const handleSelectFdi = (fdi: string | null) => {
    setSelectedFdi(fdi);
    if (!fdi) return;
    const idx = approvedFindings.findIndex((f) => f.fdi === fdi);
    if (idx >= 0) setActiveIndex(idx);
  };

  const stepFinding = (dir: -1 | 1) => {
    if (approvedFindings.length === 0) return;
    const next = (activeIndex + dir + approvedFindings.length) % approvedFindings.length;
    setActiveIndex(next);
    setSelectedFdi(approvedFindings[next].fdi);
  };

  const friendly = activeFinding
    ? PATIENT_FRIENDLY_COPY[activeFinding.findingKey] ?? {
        trTitle: findingLabel("tr", activeFinding.findingKey),
        enTitle: findingLabel("en", activeFinding.findingKey),
        trExplain: "Hekiminiz tarafından onaylanmış klinik bulgu.",
        enExplain: "Clinical finding confirmed by your dentist.",
      }
    : null;

  return (
    <div
      className={cn(
        "space-y-3.5",
        presentationMode && "fixed inset-0 z-50 bg-[var(--dv-surface)] p-5 lg:p-8 overflow-y-auto",
      )}
    >
      <SectionHeader
        title={copy.conTitle}
        description={copy.conSubtitle}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[var(--dv-low-soft)] text-[12px] font-semibold text-[var(--dv-low)]">
              <ShieldCheck size={13.5} />
              <span>{copy.conApprovedOnlyBadge}</span>
            </span>
            {fill === "populated" ? (
              <span className="inline-flex items-center px-2.5 py-1 rounded-[6px] border border-[var(--dv-primary)]/25 bg-[var(--dv-primary-soft)] text-[12px] font-semibold text-[var(--dv-primary)]">
                {copy.demoDataBadge}
              </span>
            ) : null}
            <Button
              variant={presentationMode ? "primary" : "secondary"}
              size="sm"
              onClick={() => setPresentationMode((v) => !v)}
            >
              {presentationMode ? <Minimize2 size={13.5} /> : <Maximize2 size={13.5} />}
              <span>{presentationMode ? copy.conExitPresent : copy.conPresentMode}</span>
            </Button>
          </div>
        }
      />

      {approvedFindings.length === 0 ? (
        <EmptyState
          icon={<CheckCircle2 size={24} />}
          title={copy.conEmptyApproved}
          description={copy.conNoConfidenceNote}
          action={
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Button variant="primary" size="sm" onClick={() => go("/intraoral")}>
                {t("mod.intraoralTitle")}
              </Button>
              <Button variant="secondary" size="sm" onClick={() => go("/audit")}>
                {t("nav.audit")}
              </Button>
            </div>
          }
        />
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          {/* Left: Patient-Friendly Odontogram + Empty Clinical Photo Slot */}
          <div className="xl:col-span-7 space-y-3.5">
            <Card className="p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-[16px] font-bold text-[var(--dv-text)]">
                  {chart ? chart.displayLabel : t("xray.ws.chart")}
                </h2>
                <span className="text-[12px] text-[var(--dv-text-secondary)]">
                  {approvedFindings.length}{" "}
                  {lang === "tr" ? "onaylı bulgu" : "approved findings"}
                </span>
              </div>

              <DentalFdiChart
                lang={lang}
                findings={approvedFindings.map((f) => ({ fdi: f.fdi, findingKey: f.findingKey }))}
                selectedFdi={selectedFdi}
                onSelectFdi={handleSelectFdi}
                neutralNote={copy.conNoConfidenceNote}
              />
            </Card>

            <EmptyClinicalViewer
              compact
              minHeightClass="min-h-[260px]"
              badgeLabel={copy.demoDataBadge}
              title={lang === "tr" ? "Hasta Sunum Görüntü Alanı" : "Patient Consultation Image Slot"}
              hint={
                lang === "tr"
                  ? "Hastaya açıklama yaparken gerçek klinik fotoğrafı veya radyografiyi buraya yükleyebilirsiniz."
                  : "Upload the patient clinical photograph or radiograph here for chairside explanation."
              }
            />
          </div>

          {/* Right: Simplified Patient-Friendly Finding Card + Navigation Stepper */}
          <div className="xl:col-span-5 space-y-3.5">
            {activeFinding && friendly ? (
              <Card className="p-5 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-num text-[12px] font-bold px-2.5 py-1 rounded-[6px] border border-[var(--dv-primary)]/30 bg-[var(--dv-primary-soft)] text-[var(--dv-primary)]">
                    {activeFinding.fdi ? `FDI ${activeFinding.fdi}` : t("cdss.field.unassigned")}
                  </span>
                  <span className="font-mono-num text-[12px] font-semibold text-[var(--dv-text-secondary)]">
                    {activeIndex + 1} / {approvedFindings.length}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{
                        backgroundColor:
                          FINDING_COLOR_CSS[activeFinding.findingKey] ?? "var(--color-finding-unknown)",
                      }}
                    />
                    <h2 className="text-[16px] font-bold text-[var(--dv-text)]">
                      {lang === "tr" ? friendly.trTitle : friendly.enTitle}
                    </h2>
                  </div>

                  <p className="text-[13px] text-[var(--dv-text-secondary)] leading-relaxed">
                    {lang === "tr" ? friendly.trExplain : friendly.enExplain}
                  </p>
                </div>

                {/* Clear Finding Navigation */}
                <div className="pt-3 border-t border-[var(--dv-border-subtle)] flex items-center justify-between gap-2">
                  <Button variant="secondary" size="sm" onClick={() => stepFinding(-1)}>
                    <ChevronLeft size={14} />
                    <span>{copy.conPrevFinding}</span>
                  </Button>
                  <Button variant="primary" size="sm" onClick={() => stepFinding(1)}>
                    <span>{copy.conNextFinding}</span>
                    <ChevronRight size={14} />
                  </Button>
                </div>
              </Card>
            ) : null}

            {/* Clean Approved Findings List */}
            <Card className="overflow-hidden">
              <div className="px-4 py-3 border-b border-[var(--dv-border)]">
                <h2 className="text-[16px] font-bold text-[var(--dv-text)]">{copy.conApprovedOnlyBadge}</h2>
              </div>
              <ul className="divide-y divide-[var(--dv-border-subtle)]">
                {approvedFindings.map((item, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveIndex(idx);
                          setSelectedFdi(item.fdi);
                        }}
                        className={cn(
                          "w-full text-left px-4 py-3 flex items-center justify-between gap-2 transition-colors cursor-pointer",
                          selected ? "bg-[var(--dv-primary-soft)]" : "hover:bg-[var(--dv-surface-soft)]",
                        )}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{
                              backgroundColor:
                                FINDING_COLOR_CSS[item.findingKey] ?? "var(--color-finding-unknown)",
                            }}
                          />
                          <span className="text-[14px] font-semibold text-[var(--dv-text)] truncate">
                            {findingLabel(lang, item.findingKey)}
                          </span>
                        </div>
                        <span className="font-mono-num text-[11.5px] font-semibold px-2 py-0.5 rounded-[5px] border border-[var(--dv-border)] bg-[var(--dv-card)] text-[var(--dv-primary)]">
                          {item.fdi ? `FDI ${item.fdi}` : "—"}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </Card>

            <p className="text-[12px] text-[var(--dv-text-secondary)]">{copy.conNoConfidenceNote}</p>
          </div>
        </div>
      )}
    </div>
  );
}
