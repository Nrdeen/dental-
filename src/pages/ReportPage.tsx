import { AlertTriangle, Check, Download, FileText, FolderOpen, Layers, Printer, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { DentalFdiChart } from "../components/analysis/DentalFdiChart";
import { Button, Card, EmptyState, SectionHeader, UnderlineTabs, cn } from "../components/ui/DesignPrimitives";
import { findingLabel } from "../i18n/catalog";
import { usePreview } from "../preview/context";
import {
  FINDING_COLOR_CSS,
  readSyntheticChart,
  readSyntheticMultimodalRows,
  type ReviewStatus,
} from "../preview/fixtures";

type ReportTab = "summary" | "side_by_side" | "uncertainty" | "print";

export function ReportPage() {
  const { lang, fill, t, copy, activeChartId, findingReviews } = usePreview();
  const [tab, setTab] = useState<ReportTab>("summary");
  const [selectedFdi, setSelectedFdi] = useState<string | null>(fill === "populated" ? "16" : null);

  useEffect(() => {
    setSelectedFdi(fill === "populated" ? "16" : null);
  }, [fill]);

  const chart = activeChartId ? readSyntheticChart(activeChartId) : null;
  const rows = useMemo(() => readSyntheticMultimodalRows(fill), [fill]);

  const resolvedRows = useMemo(
    () =>
      rows.map((r) => ({
        ...r,
        review: (findingReviews[r.reviewId] ?? r.defaultReview) as ReviewStatus,
      })),
    [rows, findingReviews],
  );

  const toothRows = useMemo(() => {
    if (!selectedFdi) return resolvedRows;
    return resolvedRows.filter((r) => r.fdi === selectedFdi);
  }, [resolvedRows, selectedFdi]);

  const uncertainRows = useMemo(
    () => resolvedRows.filter((r) => r.alignmentStatus !== "aligned" || Boolean(r.uncertaintyTr)),
    [resolvedRows],
  );

  const alignedCount = resolvedRows.filter((r) => r.alignmentStatus === "aligned").length;
  const intraCount = resolvedRows.filter((r) => r.intraoralStatus !== "absent").length;
  const panoCount = resolvedRows.filter((r) => r.panoramicStatus === "present").length;

  const reviewBadge = (status: ReviewStatus) => {
    if (status === "accepted") {
      return (
        <span className="inline-flex items-center gap-1 rounded-[5px] px-2 py-0.5 text-[11.5px] font-semibold bg-[var(--dv-low-soft)] text-[var(--dv-low)]">
          <Check size={11} />
          <span>{copy.audAccepted}</span>
        </span>
      );
    }
    if (status === "rejected") {
      return (
        <span className="inline-flex items-center gap-1 rounded-[5px] px-2 py-0.5 text-[11.5px] font-semibold bg-[var(--dv-high-soft)] text-[var(--dv-high)]">
          <X size={11} />
          <span>{copy.audRejected}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center rounded-[5px] px-2 py-0.5 text-[11.5px] font-semibold border border-[var(--dv-border)] bg-[var(--dv-surface-soft)] text-[var(--dv-text-secondary)]">
        {copy.audPending}
      </span>
    );
  };

  return (
    <div className="space-y-3.5">
      <SectionHeader
        title={t("report.title")}
        description={t("report.subtitle")}
        actions={
          <div className="flex items-center gap-2">
            {fill === "populated" ? (
              <span className="inline-flex items-center px-2.5 py-1 rounded-[6px] border border-[var(--dv-primary)]/25 bg-[var(--dv-primary-soft)] text-[12px] font-semibold text-[var(--dv-primary)]">
                {copy.demoDataBadge}
              </span>
            ) : null}
            <Button variant="secondary" size="sm" onClick={() => setTab("print")}>
              <Printer size={13.5} />
              <span>{copy.repTabPrint}</span>
            </Button>
            <Button variant="primary" size="sm" disabled title={copy.pdfBlocked}>
              <Download size={13.5} />
              <span>{t("common.downloadPdf")}</span>
            </Button>
          </div>
        }
      />

      {/* Compact 4-Metric Multimodal Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: t("report.xrayCard"), value: panoCount },
          { label: t("report.intraCard"), value: intraCount },
          { label: t("report.sharedCard"), value: alignedCount },
          { label: copy.repTabUncertainty, value: uncertainRows.length },
        ].map((metric) => (
          <Card key={metric.label} className="px-4 py-3">
            <div className="text-[12px] font-medium text-[var(--dv-text-secondary)]">{metric.label}</div>
            <div className="mt-0.5 font-mono-num text-[16px] font-bold text-[var(--dv-text)]">
              {fill === "empty" ? 0 : metric.value}
            </div>
          </Card>
        ))}
      </div>

      {/* Main Content with Underline Tabs */}
      <Card className="overflow-hidden">
        <div className="px-4 pt-3 border-b border-[var(--dv-border)] flex flex-wrap items-center justify-between gap-3">
          <UnderlineTabs
            ariaLabel={t("report.title")}
            value={tab}
            onChange={setTab}
            className="border-b-0"
            items={[
              { id: "summary", label: copy.repTabSummary },
              { id: "side_by_side", label: copy.repTabSideBySide, count: resolvedRows.length },
              { id: "uncertainty", label: copy.repTabUncertainty, count: uncertainRows.length },
              { id: "print", label: copy.repTabPrint },
            ]}
          />
          <span className="text-[12px] text-[var(--dv-text-secondary)] pb-2">
            {chart ? `${chart.chartCode} · ${chart.displayLabel}` : copy.noActiveChart}
          </span>
        </div>

        <div className="p-4">
          {fill === "empty" ? (
            <EmptyState
              icon={<FolderOpen size={22} />}
              title={t("report.noResultsAvailable")}
              description={copy.repNoAutoMerge}
            />
          ) : tab === "summary" ? (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
              {/* Left: Interactive FDI Odontogram */}
              <div className="xl:col-span-7 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-[16px] font-bold text-[var(--dv-text)]">{t("xray.ws.chart")}</h2>
                  {selectedFdi ? (
                    <button
                      type="button"
                      onClick={() => setSelectedFdi(null)}
                      className="text-[12px] font-semibold text-[var(--dv-primary)] hover:underline cursor-pointer"
                    >
                      {t("intra.scopeClear")} (FDI {selectedFdi})
                    </button>
                  ) : null}
                </div>
                <DentalFdiChart
                  lang={lang}
                  findings={resolvedRows.map((r) => ({ fdi: r.fdi, findingKey: r.findingKey }))}
                  selectedFdi={selectedFdi}
                  onSelectFdi={setSelectedFdi}
                  neutralNote={copy.neutralNotHealthy}
                />
              </div>

              {/* Right: Tooth-Specific Findings & Explicit Source Modality */}
              <div className="xl:col-span-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-[16px] font-bold text-[var(--dv-text)]">
                    {selectedFdi ? `FDI ${selectedFdi}` : t("report.table")}
                  </h2>
                  <span className="font-mono-num text-[12px] font-semibold text-[var(--dv-text-secondary)]">
                    {toothRows.length}
                  </span>
                </div>

                {toothRows.length === 0 ? (
                  <div className="rounded-[10px] border border-[var(--dv-border)] bg-[var(--dv-surface-soft)] p-5 text-center text-[12px] text-[var(--dv-text-secondary)]">
                    {t("report.noResultsAvailable")}
                  </div>
                ) : (
                  <ul className="rounded-[10px] border border-[var(--dv-border)] divide-y divide-[var(--dv-border)] bg-[var(--dv-card)] overflow-hidden">
                    {toothRows.map((row) => (
                      <li key={row.id} className="p-3.5 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0"
                              style={{ backgroundColor: FINDING_COLOR_CSS[row.findingKey] ?? "var(--color-finding-unknown)" }}
                              aria-hidden="true"
                            />
                            <span className="text-[14px] font-semibold text-[var(--dv-text)] truncate">
                              {findingLabel(lang, row.findingKey)}
                            </span>
                            <span className="font-mono-num text-[11.5px] font-semibold px-2 py-0.5 rounded-[5px] border border-[var(--dv-border)] bg-[var(--dv-surface-soft)] text-[var(--dv-text)]">
                              {row.fdi ? `FDI ${row.fdi}` : t("cdss.field.unassigned")}
                            </span>
                          </div>
                          {reviewBadge(row.review)}
                        </div>

                        <div className="text-[12px] text-[var(--dv-text-secondary)] flex flex-wrap items-center justify-between gap-2 pl-4.5">
                          <span>
                            {copy.repSourceModality}:{" "}
                            <strong className="font-semibold text-[var(--dv-text)]">
                              {lang === "tr" ? row.sourceDetailTr : row.sourceDetailEn}
                            </strong>
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}

                <p className="text-[12px] text-[var(--dv-text-secondary)] leading-relaxed">{copy.repNoAutoMerge}</p>
              </div>
            </div>
          ) : tab === "side_by_side" ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-[16px] font-bold text-[var(--dv-text)]">{copy.repTabSideBySide}</h2>
                <span className="text-[12px] text-[var(--dv-text-secondary)]">{t("report.tableHint")}</span>
              </div>

              <div className="overflow-x-auto rounded-[10px] border border-[var(--dv-border)]">
                <table className="w-full min-w-[680px] text-left border-collapse text-[13px]">
                  <thead>
                    <tr className="bg-[var(--dv-surface-soft)] border-b border-[var(--dv-border)] text-[12px] font-semibold text-[var(--dv-text-secondary)]">
                      <th className="py-2.5 px-4">{t("report.colTooth")}</th>
                      <th className="py-2.5 px-4">{t("report.colProblem")}</th>
                      <th className="py-2.5 px-4">{t("report.colIntra")}</th>
                      <th className="py-2.5 px-4">{t("report.colXray")}</th>
                      <th className="py-2.5 px-4">{copy.repSourceModality}</th>
                      <th className="py-2.5 px-4 text-right">{t("cdss.field.review")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--dv-border-subtle)]">
                    {resolvedRows.map((row) => (
                      <tr key={row.id} className="hover:bg-[var(--dv-surface-soft)]">
                        <td className="py-3 px-4 font-mono-num font-bold text-[var(--dv-primary)]">
                          {row.fdi ? `FDI ${row.fdi}` : t("cdss.field.unassigned")}
                        </td>
                        <td className="py-3 px-4">
                          <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-[var(--dv-text)]">
                            <span
                              className="w-2 h-2 rounded-full shrink-0"
                              style={{ backgroundColor: FINDING_COLOR_CSS[row.findingKey] ?? "var(--color-finding-unknown)" }}
                            />
                            <span>{findingLabel(lang, row.findingKey)}</span>
                          </span>
                        </td>
                        <td className="py-3 px-4 text-[12px]">
                          {row.intraoralStatus === "present"
                            ? t("report.present")
                            : row.intraoralStatus === "unassigned"
                              ? t("cdss.field.unassigned")
                              : "—"}
                        </td>
                        <td className="py-3 px-4 text-[12px]">
                          {row.panoramicStatus === "present" ? t("report.present") : "—"}
                        </td>
                        <td className="py-3 px-4 text-[12px] text-[var(--dv-text-secondary)]">
                          {lang === "tr" ? row.sourceDetailTr : row.sourceDetailEn}
                        </td>
                        <td className="py-3 px-4 text-right">{reviewBadge(row.review)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : tab === "uncertainty" ? (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <AlertTriangle size={16} className="text-[var(--dv-medium)]" />
                <h2 className="text-[16px] font-bold text-[var(--dv-text)]">{copy.repTabUncertainty}</h2>
              </div>
              <p className="text-[12px] text-[var(--dv-text-secondary)]">{copy.repNoAutoMerge}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {uncertainRows.map((row) => (
                  <div
                    key={row.id}
                    className="rounded-[10px] border border-[var(--dv-border)] bg-[var(--dv-surface-soft)] p-3.5 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[14px] font-semibold text-[var(--dv-text)]">
                        {row.fdi ? `FDI ${row.fdi}` : t("cdss.field.unassigned")} · {findingLabel(lang, row.findingKey)}
                      </span>
                      <span className="font-mono-num text-[11.5px] font-semibold px-2 py-0.5 rounded-[5px] border border-[var(--dv-border)] bg-[var(--dv-card)] text-[var(--dv-medium)]">
                        {row.alignmentStatus === "uncertain"
                          ? t("cdss.flag.experimental")
                          : lang === "tr"
                            ? "Tek Modalite"
                            : "Single Modality"}
                      </span>
                    </div>
                    <p className="text-[12px] text-[var(--dv-text-secondary)] leading-relaxed">
                      {lang === "tr"
                        ? (row.uncertaintyTr ?? row.sourceDetailTr)
                        : (row.uncertaintyEn ?? row.sourceDetailEn)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Print & PDF Preview Sheet */
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-[16px] font-bold text-[var(--dv-text)]">{copy.repTabPrint}</h2>
                <Button variant="secondary" size="sm" disabled title={copy.pdfBlocked}>
                  <Download size={13.5} />
                  <span>{t("common.downloadPdf")}</span>
                </Button>
              </div>

              <div className="rounded-[10px] border border-[var(--dv-border)] bg-[var(--dv-surface-soft)] p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--dv-border)]">
                  <div className="flex items-center gap-2.5">
                    <Layers size={18} className="text-[var(--dv-primary)]" />
                    <div>
                      <div className="text-[14px] font-bold text-[var(--dv-text)]">
                        DentalVision AI — {t("report.title")}
                      </div>
                      <div className="text-[12px] text-[var(--dv-text-secondary)]">
                        {chart ? `${chart.chartCode} · ${chart.displayLabel}` : "SYN-014"} · {copy.demoDataBadge}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono-num text-[12px] text-[var(--dv-text-secondary)]">
                    {chart?.lastExamOn ?? "2026-03-02"}
                  </span>
                </div>

                <div className="space-y-2">
                  {resolvedRows.map((row) => (
                    <div
                      key={row.id}
                      className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-[8px] border border-[var(--dv-border)] bg-[var(--dv-card)] text-[13px]"
                    >
                      <div className="flex items-center gap-2">
                        <FileText size={14} className="text-[var(--dv-primary)]" />
                        <span className="font-mono-num font-bold text-[var(--dv-primary)]">
                          {row.fdi ? `FDI ${row.fdi}` : t("cdss.field.unassigned")}
                        </span>
                        <span className="font-semibold text-[var(--dv-text)]">
                          {findingLabel(lang, row.findingKey)}
                        </span>
                        <span className="text-[12px] text-[var(--dv-text-secondary)]">
                          ({lang === "tr" ? row.sourceDetailTr : row.sourceDetailEn})
                        </span>
                      </div>
                      {reviewBadge(row.review)}
                    </div>
                  ))}
                </div>

                <p className="text-[12px] text-[var(--dv-text-secondary)] pt-2 border-t border-[var(--dv-border)]">
                  {copy.pdfBlocked} · {t("report.pdfScope")}
                </p>
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
