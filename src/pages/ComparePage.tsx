import { ArrowLeft, ArrowLeftRight, Link2, RotateCcw } from "lucide-react";
import { useState } from "react";
import { Button, Card, EmptyState, SectionHeader, UnderlineTabs } from "../components/ui/DesignPrimitives";
import { EmptyClinicalViewer } from "../components/ui/EmptyClinicalViewer";
import { findingLabel } from "../i18n/catalog";
import { usePreview } from "../preview/context";

export function ComparePage({ patientId }: { patientId?: string }) {
  const { lang, fill, search, t, copy, go, activeChartId } = usePreview();
  const params = new URLSearchParams(search);
  const initialModality = params.get("modality") === "intraoral" ? "intraoral" : "panoramic";

  const [modality, setModality] = useState<"panoramic" | "intraoral">(initialModality);
  const [visitA, setVisitA] = useState("2026-02-14 · syn-run-a");
  const [visitB, setVisitB] = useState("2026-03-02 · syn-run-b");
  const [syncView, setSyncView] = useState(true);
  const [sharedZoom, setSharedZoom] = useState(1);
  const [sharedPan, setSharedPan] = useState({ x: 0, y: 0 });
  const [note, setNote] = useState("");

  const resolvedChartId = patientId || activeChartId || "syn-chart-014";

  const resetSync = () => {
    setSharedZoom(1);
    setSharedPan({ x: 0, y: 0 });
  };

  return (
    <div className="space-y-3.5">
      <SectionHeader
        title={t("patient.compareWorkstationTitle")}
        description={t("patient.compareDisclaimer")}
        actions={
          <div className="flex items-center gap-2">
            {fill === "populated" ? (
              <span className="inline-flex items-center px-2.5 py-1 rounded-[6px] border border-[var(--dv-primary)]/25 bg-[var(--dv-primary-soft)] text-[12px] font-semibold text-[var(--dv-primary)]">
                {copy.demoDataBadge}
              </span>
            ) : null}
            <Button variant="secondary" size="sm" onClick={() => go(`/patients/${resolvedChartId}`)}>
              <ArrowLeft size={13.5} />
              <span>{t("patient.backToProfile")}</span>
            </Button>
          </div>
        }
      />

      {fill === "empty" ? (
        <EmptyState
          icon={<ArrowLeftRight size={22} />}
          title={t("patient.compareInsufficient")}
          description={copy.cmpNoAutoDiff}
        />
      ) : (
        <>
          {/* Unified Comparison Toolbar */}
          <Card className="px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
            <UnderlineTabs
              ariaLabel={t("xray.ws.modality")}
              value={modality}
              onChange={setModality}
              className="border-b-0"
              items={[
                { id: "panoramic", label: t("mod.panoramicTitle") },
                { id: "intraoral", label: t("mod.intraoralTitle") },
              ]}
            />

            <div className="flex flex-wrap items-center gap-3 text-[12px]">
              <label className="inline-flex items-center gap-1.5 font-medium text-[var(--dv-text)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={syncView}
                  onChange={(e) => setSyncView(e.target.checked)}
                  className="accent-[var(--dv-primary)]"
                />
                <Link2 size={13.5} className="text-[var(--dv-primary)]" />
                <span>{t("patient.compareSyncPan")}</span>
              </label>

              {syncView ? (
                <div className="flex items-center gap-2">
                  <span className="text-[var(--dv-text-secondary)]">{t("patient.compareZoom")}:</span>
                  <input
                    type="range"
                    min={0.6}
                    max={2.4}
                    step={0.05}
                    value={sharedZoom}
                    onChange={(e) => setSharedZoom(Number(e.target.value))}
                    className="w-20 accent-[var(--dv-primary)]"
                    aria-label={t("patient.compareZoom")}
                  />
                  <span className="font-mono-num font-semibold text-[var(--dv-text)] w-10">
                    {Math.round(sharedZoom * 100)}%
                  </span>
                  <Button variant="ghost" size="sm" onClick={resetSync}>
                    <RotateCcw size={13} />
                    <span>{t("patient.compareResetView")}</span>
                  </Button>
                </div>
              ) : null}
            </div>
          </Card>

          {/* Dual Independent Empty Clinical Viewers */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
            {[
              {
                key: "A",
                label: t("patient.compareRunA"),
                visit: visitA,
                setVisit: setVisitA,
                options: ["2026-02-14 · syn-run-a", "2026-01-15 · syn-run-0"],
                findings: [{ fdi: "16", findingKey: "caries", note: lang === "tr" ? "İlk tespit" : "Initial finding" }],
              },
              {
                key: "B",
                label: t("patient.compareRunB"),
                visit: visitB,
                setVisit: setVisitB,
                options: ["2026-03-02 · syn-run-b", "2026-02-14 · syn-run-a"],
                findings: [
                  { fdi: "16", findingKey: "caries", note: lang === "tr" ? "Klinik doğrulandı" : "Clinically verified" },
                  { fdi: "36", findingKey: "filling", note: lang === "tr" ? "Restorasyon mevcut" : "Restoration present" },
                ],
              },
            ].map((side) => (
              <div key={side.key} className="space-y-3">
                <EmptyClinicalViewer
                  compact
                  minHeightClass="min-h-[290px]"
                  badgeLabel={copy.demoDataBadge}
                  title={`${side.label} (${modality.toUpperCase()})`}
                  hint={copy.demoViewerSlotHint}
                  externalZoom={syncView ? sharedZoom : undefined}
                  externalPan={syncView ? sharedPan : undefined}
                  onExternalZoomChange={syncView ? setSharedZoom : undefined}
                  onExternalPanChange={syncView ? setSharedPan : undefined}
                  headerLeft={
                    <div className="flex items-center gap-2">
                      <span className="text-[12px] font-bold text-[var(--dv-text)]">{side.label}</span>
                      <select
                        value={side.visit}
                        onChange={(e) => side.setVisit(e.target.value)}
                        aria-label={`${side.label} ${copy.cmpExamSelector}`}
                        className="h-7 px-2 rounded-[6px] border border-[var(--dv-border)] bg-[var(--dv-surface-soft)] font-mono-num text-[11.5px] text-[var(--dv-text)]"
                      >
                        {side.options.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  }
                  headerRight={
                    syncView ? (
                      <span className="text-[11px] font-medium text-[var(--dv-primary)]">{copy.cmpSyncedBadge}</span>
                    ) : null
                  }
                />

                {/* Side-by-Side Finding Rows */}
                <Card className="p-3.5 space-y-2">
                  <div className="flex items-center justify-between">
                    <h2 className="text-[16px] font-bold text-[var(--dv-text)]">
                      {side.label} — {t("xray.ws.findings")}
                    </h2>
                    <span className="font-mono-num text-[12px] font-semibold text-[var(--dv-text-secondary)]">
                      {side.findings.length}
                    </span>
                  </div>
                  <ul className="divide-y divide-[var(--dv-border-subtle)]">
                    {side.findings.map((f, idx) => (
                      <li key={idx} className="py-2 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-mono-num text-[11.5px] font-semibold px-2 py-0.5 rounded-[5px] border border-[var(--dv-border)] bg-[var(--dv-surface-soft)] text-[var(--dv-primary)]">
                            FDI {f.fdi}
                          </span>
                          <span className="text-[14px] font-semibold text-[var(--dv-text)]">
                            {findingLabel(lang, f.findingKey)}
                          </span>
                        </div>
                        <span className="text-[12px] text-[var(--dv-text-secondary)]">{f.note}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            ))}
          </div>

          {/* Physician Comparison Notes + Boundary Notice */}
          <Card className="p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-[14px] font-semibold text-[var(--dv-text)]">
                {t("patient.compareClinicianNote")}
              </label>
              <span className="text-[12px] text-[var(--dv-text-secondary)]">{copy.cmpNoAutoDiff}</span>
            </div>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={lang === "tr" ? "Hekim karşılaştırma gözlemini yazın..." : "Enter physician comparison observation..."}
              className="w-full rounded-[8px] border border-[var(--dv-border)] bg-[var(--dv-surface-soft)] p-2.5 text-[13px] text-[var(--dv-text)]"
            />
          </Card>
        </>
      )}
    </div>
  );
}
