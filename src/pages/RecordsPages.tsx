import { FileImage, FileText, FolderOpen, Lock, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { BrandMark } from "../components/icons/DentalIcons";
import {
  Button,
  Card,
  EmptyState,
  SectionHeader,
  StatusText,
  UnderlineTabs,
  cn,
} from "../components/ui/DesignPrimitives";
import { usePreview } from "../preview/context";
import { CATEGORIES, VIEW_TYPES } from "../preview/fixtures";

export function HistoryPage() {
  const { lang, fill, t, copy, go } = usePreview();
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | "xray" | "intraoral">("all");

  const rows = useMemo(() => {
    if (fill === "empty") return [];
    const base = [
      { id: "syn-hist-x", modality: "xray" as const, label: "SYN-014 · OPG", when: "2026-03-01", count: 3, accepted: 2, rejected: 1, pending: 0 },
      { id: "syn-hist-i", modality: "intraoral" as const, label: "SYN-014 · Ön (Front)", when: "2026-03-02", count: 2, accepted: 0, rejected: 0, pending: 2 },
    ];
    return base.filter((row) => {
      if (typeFilter !== "all" && row.modality !== typeFilter) return false;
      const q = query.trim().toLowerCase();
      return !q || row.label.toLowerCase().includes(q) || row.id.toLowerCase().includes(q);
    });
  }, [fill, query, typeFilter]);

  return (
    <div className="space-y-3.5">
      <SectionHeader
        title={t("history.title")}
        description={lang === "tr" ? "Tamamlanan görüntü analizleri ve rapor erişimi." : "Examination analysis history and report access."}
        actions={
          <div className="flex items-center gap-2">
            {fill === "populated" ? (
              <span className="inline-flex items-center px-2.5 py-1 rounded-[6px] border border-[var(--dv-primary)]/25 bg-[var(--dv-primary-soft)] text-[12px] font-semibold text-[var(--dv-primary)]">
                {copy.demoDataBadge}
              </span>
            ) : null}
            <Button variant="secondary" size="sm" onClick={() => go("/intraoral")}>
              {t("history.newIntraoral")}
            </Button>
            <Button variant="primary" size="sm" onClick={() => go("/xray")}>
              {t("history.newPano")}
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: t("history.statTotal"), value: rows.length },
          { label: t("history.statFindings"), value: rows.reduce((s, r) => s + r.count, 0) },
          { label: t("history.statPending"), value: rows.reduce((s, r) => s + r.pending, 0) },
          { label: t("history.statMissing"), value: 0 },
        ].map((s) => (
          <Card key={s.label} className="px-4 py-3">
            <div className="text-[12px] text-[var(--dv-text-secondary)]">{s.label}</div>
            <div className="mt-0.5 font-mono-num text-[16px] font-bold text-[var(--dv-text)]">{s.value}</div>
          </Card>
        ))}
      </div>

      <Card className="overflow-hidden">
        <div className="px-4 pt-2.5 border-b border-[var(--dv-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <UnderlineTabs
            ariaLabel={t("history.colType")}
            value={typeFilter}
            onChange={setTypeFilter}
            className="border-b-0"
            items={[
              { id: "all", label: t("history.filterAll") },
              { id: "xray", label: t("history.filterXray") },
              { id: "intraoral", label: t("history.filterIntra") },
            ]}
          />
          <label className="relative w-full sm:w-64 pb-2">
            <Search size={13.5} className="absolute left-3 top-[11px] text-[var(--dv-text-secondary)]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("history.search")}
              className="w-full h-8 pl-8.5 pr-3 rounded-[8px] border border-[var(--dv-border)] bg-[var(--dv-surface-soft)] text-[12px]"
            />
          </label>
        </div>

        {rows.length === 0 ? (
          <div className="p-4">
            <EmptyState icon={<FolderOpen size={22} />} title={t("history.empty")} />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left border-collapse text-[13px]">
              <thead>
                <tr className="bg-[var(--dv-surface-soft)] border-b border-[var(--dv-border)] text-[12px] font-semibold text-[var(--dv-text-secondary)]">
                  <th className="py-2.5 px-4">{t("history.colType")}</th>
                  <th className="py-2.5 px-4">{t("history.colDate")}</th>
                  <th className="py-2.5 px-4">{t("history.colCount")}</th>
                  <th className="py-2.5 px-4">{t("history.colReview")}</th>
                  <th className="py-2.5 px-4">{t("history.colImage")}</th>
                  <th className="py-2.5 px-4 text-right">{t("history.colActions")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--dv-border-subtle)]">
                {rows.map((row) => (
                  <tr key={row.id} className="hover:bg-[var(--dv-surface-soft)]">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-[7px] bg-[var(--dv-surface-soft)] border border-[var(--dv-border)] flex items-center justify-center text-[var(--dv-primary)]">
                          <FileImage size={14} />
                        </span>
                        <div>
                          <div className="text-[14px] font-semibold text-[var(--dv-text)]">
                            {row.modality === "xray" ? t("history.panoramic") : t("history.intraoral")}
                          </div>
                          <div className="font-mono-num text-[12px] text-[var(--dv-text-secondary)]">
                            {row.label}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono-num text-[12px] text-[var(--dv-text-secondary)]">{row.when}</td>
                    <td className="py-3 px-4 font-mono-num text-[16px] font-bold text-[var(--dv-text)]">{row.count}</td>
                    <td className="py-3 px-4 text-[12px] text-[var(--dv-text-secondary)]">
                      {t("history.reviewSummary", { a: row.accepted, r: row.rejected, p: row.pending })}
                    </td>
                    <td className="py-3 px-4">
                      <StatusText tone="ready">{t("history.imageReady")}</StatusText>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <Button variant="ghost" size="sm" onClick={() => go("/report")}>
                          <FileText size={13} />
                          <span>{t("nav.combined")}</span>
                        </Button>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => go(row.modality === "xray" ? "/xray" : "/intraoral")}
                        >
                          {t("history.open")}
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
      <p className="text-[12px] text-[var(--dv-text-secondary)]">{t("history.privacyNote")}</p>
    </div>
  );
}

type SettingsTab = "account" | "appearance" | "analysis" | "privacy";

export function SettingsPage() {
  const {
    lang,
    theme,
    t,
    copy,
    patch,
    threshold,
    setThreshold,
    overlayDefault,
    setOverlayDefault,
    intraoralViewDefault,
    setIntraoralViewDefault,
    intraoralCloseUpDefault,
    setIntraoralCloseUpDefault,
    enabledIntraoralCats,
    toggleIntraoralCat,
  } = usePreview();

  const [tab, setTab] = useState<SettingsTab>("appearance");

  return (
    <div className="max-w-4xl space-y-3.5">
      <SectionHeader title={t("settings.title")} description={t("settings.lead")} />

      <Card className="overflow-hidden">
        <div className="px-4 pt-3 border-b border-[var(--dv-border)]">
          <UnderlineTabs
            ariaLabel={t("settings.title")}
            value={tab}
            onChange={setTab}
            className="border-b-0"
            items={[
              { id: "appearance", label: lang === "tr" ? "Görünüm ve Dil" : "Appearance & Language" },
              { id: "analysis", label: lang === "tr" ? "Analiz ve Raporlar" : "Analysis & Reports" },
              { id: "account", label: lang === "tr" ? "Hesap ve Klinik" : "Account & Clinic" },
              { id: "privacy", label: lang === "tr" ? "Gizlilik ve Kapsam" : "Privacy & Scope" },
            ]}
          />
        </div>

        <div className="p-5 space-y-4">
          {tab === "appearance" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-[10px] border border-[var(--dv-border)] bg-[var(--dv-surface-soft)] p-4 space-y-2.5">
                <h2 className="text-[16px] font-bold text-[var(--dv-text)]">{t("settings.language")}</h2>
                <p className="text-[12px] text-[var(--dv-text-secondary)]">
                  {lang === "tr" ? "Platform arayüz dili tercihi." : "Primary workstation interface language."}
                </p>
                <div className="flex gap-2">
                  {(["tr", "en"] as const).map((code) => (
                    <Button
                      key={code}
                      variant={lang === code ? "primary" : "secondary"}
                      size="sm"
                      onClick={() => patch({ lang: code })}
                    >
                      {code === "en" ? t("common.english") : t("common.turkish")}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="rounded-[10px] border border-[var(--dv-border)] bg-[var(--dv-surface-soft)] p-4 space-y-2.5">
                <h2 className="text-[16px] font-bold text-[var(--dv-text)]">
                  {lang === "tr" ? "Görünüm Teması" : "Appearance Theme"}
                </h2>
                <p className="text-[12px] text-[var(--dv-text-secondary)]">
                  {lang === "tr" ? "Açık klinik veya koyu radyoloji modu." : "Light clinical or dark radiology workstation theme."}
                </p>
                <div className="flex gap-2">
                  <Button variant={theme === "light" ? "primary" : "secondary"} size="sm" onClick={() => patch({ theme: "light" })}>
                    {copy.themeLight}
                  </Button>
                  <Button variant={theme === "dark" ? "primary" : "secondary"} size="sm" onClick={() => patch({ theme: "dark" })}>
                    {copy.themeDark}
                  </Button>
                </div>
              </div>
            </div>
          ) : tab === "analysis" ? (
            <div className="space-y-4">
              <div className="rounded-[10px] border border-[var(--dv-border)] bg-[var(--dv-surface-soft)] p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-[16px] font-bold text-[var(--dv-text)]">{t("settings.threshold")}</h2>
                  <span className="font-mono-num text-[16px] font-bold text-[var(--dv-primary)]">
                    {Math.round(threshold * 100)}%
                  </span>
                </div>
                <p className="text-[12px] text-[var(--dv-text-secondary)]">{t("settings.thresholdHint")}</p>
                <input
                  type="range"
                  min={0.25}
                  max={0.9}
                  step={0.01}
                  value={threshold}
                  onChange={(e) => setThreshold(Number(e.target.value))}
                  className="w-full accent-[var(--dv-primary)]"
                />
                <label className="pt-3 border-t border-[var(--dv-border)] flex items-center justify-between gap-3 cursor-pointer">
                  <span className="text-[13px] font-medium text-[var(--dv-text)]">{t("settings.overlay")}</span>
                  <input
                    type="checkbox"
                    checked={overlayDefault}
                    onChange={(e) => setOverlayDefault(e.target.checked)}
                    className="w-4 h-4 accent-[var(--dv-primary)]"
                  />
                </label>
              </div>

              <div className="rounded-[10px] border border-[var(--dv-border)] bg-[var(--dv-card)] p-4 space-y-3.5">
                <div>
                  <h2 className="text-[16px] font-bold text-[var(--dv-text)]">{t("settings.intraAnalysis")}</h2>
                  <p className="mt-0.5 text-[12px] text-[var(--dv-text-secondary)]">{t("settings.intraAnalysisLead")}</p>
                </div>

                <div className="space-y-2">
                  <p className="text-[13px] font-semibold text-[var(--dv-text)]">{t("settings.intraViewDefault")}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {VIEW_TYPES.map((id) => (
                      <Button
                        key={id}
                        variant={intraoralViewDefault === id ? "primary" : "secondary"}
                        size="sm"
                        onClick={() => setIntraoralViewDefault(id)}
                      >
                        {t(`intra.ws.view.${id}`)}
                      </Button>
                    ))}
                  </div>
                </div>

                <label className="flex items-center justify-between gap-3 cursor-pointer">
                  <span className="text-[13px] font-medium text-[var(--dv-text)]">{t("settings.intraCloseUpDefault")}</span>
                  <input
                    type="checkbox"
                    checked={intraoralCloseUpDefault}
                    onChange={(e) => setIntraoralCloseUpDefault(e.target.checked)}
                    className="w-4 h-4 accent-[var(--dv-primary)]"
                  />
                </label>

                <div className="space-y-2 pt-2 border-t border-[var(--dv-border-subtle)]">
                  <p className="text-[13px] font-semibold text-[var(--dv-text)]">{t("settings.intraCategories")}</p>
                  <ul className="space-y-1.5">
                    {CATEGORIES.map((cat) => (
                      <li
                        key={cat.id}
                        className="flex items-center justify-between px-3 py-2 rounded-[8px] border border-[var(--dv-border)] bg-[var(--dv-surface-soft)] text-[13px]"
                      >
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            disabled={!cat.enabled}
                            checked={cat.enabled && enabledIntraoralCats.includes(cat.id)}
                            onChange={() => toggleIntraoralCat(cat.id)}
                            className="accent-[var(--dv-primary)]"
                          />
                          <span className={cn(!cat.enabled && "text-[var(--dv-text-secondary)]")}>
                            {t(`intra.ws.cat.${cat.id}`)}
                          </span>
                        </label>
                        <StatusText tone={cat.enabled ? "ready" : "developing"}>
                          {cat.enabled ? t("intra.ws.ready") : t("intra.ws.planned")}
                        </StatusText>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : tab === "account" ? (
            <div className="space-y-3">
              <div className="rounded-[10px] border border-[var(--dv-border)] bg-[var(--dv-surface-soft)] p-4 space-y-2">
                <h2 className="text-[16px] font-bold text-[var(--dv-text)]">
                  {lang === "tr" ? "Klinik Oturum Bilgisi (Önizleme)" : "Clinic Account Context (Preview)"}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px] pt-1">
                  <div>
                    <div className="text-[12px] text-[var(--dv-text-secondary)]">{t("login.title")}</div>
                    <div className="font-semibold text-[var(--dv-text)]">DentalVision Klinik Önizleme</div>
                  </div>
                  <div>
                    <div className="text-[12px] text-[var(--dv-text-secondary)]">{lang === "tr" ? "Mod" : "Mode"}</div>
                    <div className="font-mono-num text-[12px] font-semibold text-[var(--dv-primary)]">{copy.banner}</div>
                  </div>
                </div>
              </div>
              <p className="text-[12px] text-[var(--dv-text-secondary)]">{copy.signInBlocked}</p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="rounded-[10px] border border-[var(--dv-border)] bg-[var(--dv-surface-soft)] p-4 space-y-2">
                <h2 className="text-[16px] font-bold text-[var(--dv-text)]">{t("settings.about")}</h2>
                <p className="text-[12px] text-[var(--dv-text-secondary)] leading-relaxed">{t("settings.aboutBody")}</p>
              </div>
              <p className="text-[12px] text-[var(--dv-text-secondary)]">{t("history.privacyNote")}</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}

export function LoginPage() {
  const { lang, theme, t, copy, go, patch } = usePreview();
  const [message, setMessage] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[var(--dv-surface)] flex items-center justify-center p-4">
      <Card elevated className="w-full max-w-md p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <BrandMark size={30} />
            <div>
              <div className="text-[15px] font-bold text-[var(--dv-text)]">DentalVision AI</div>
              <div className="text-[11.5px] text-[var(--dv-text-secondary)]">{copy.brandSubtitle}</div>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <Button variant="ghost" size="sm" onClick={() => patch({ lang: lang === "tr" ? "en" : "tr" })}>
              {lang === "tr" ? "EN" : "TR"}
            </Button>
            <Button variant="ghost" size="sm" onClick={() => patch({ theme: theme === "light" ? "dark" : "light" })}>
              {theme === "light" ? copy.themeDark : copy.themeLight}
            </Button>
          </div>
        </div>

        <div className="space-y-1">
          <h1 className="text-[22px] font-bold text-[var(--dv-text)] flex items-center gap-2">
            <Lock size={18} className="text-[var(--dv-primary)]" />
            <span>{t("login.title")}</span>
          </h1>
          <p className="text-[12px] text-[var(--dv-text-secondary)]">{t("login.lead")}</p>
        </div>

        <form
          className="space-y-3.5"
          onSubmit={(e) => {
            e.preventDefault();
            setMessage(copy.signInBlocked);
          }}
        >
          <label className="block space-y-1">
            <span className="text-[12px] font-medium text-[var(--dv-text)]">{t("login.username")}</span>
            <input
              name="username"
              autoComplete="off"
              defaultValue="synthetic"
              className="w-full h-9 px-3 rounded-[8px] border border-[var(--dv-border)] bg-[var(--dv-surface)] text-[13px]"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-[12px] font-medium text-[var(--dv-text)]">{t("login.password")}</span>
            <input
              name="password"
              type="password"
              autoComplete="off"
              className="w-full h-9 px-3 rounded-[8px] border border-[var(--dv-border)] bg-[var(--dv-surface)] text-[13px]"
            />
          </label>
          <Button type="submit" variant="primary" className="w-full">
            {t("login.submit")}
          </Button>
          {message ? (
            <p role="status" className="text-[12px] text-[var(--dv-text-secondary)] bg-[var(--dv-surface)] border border-[var(--dv-border)] rounded-[8px] p-2.5">
              {message}
            </p>
          ) : null}
        </form>

        <div className="pt-3 border-t border-[var(--dv-border-subtle)] flex items-center justify-between text-[12px]">
          <span className="text-[var(--dv-text-secondary)]">{copy.banner}</span>
          <button type="button" onClick={() => go("/")} className="font-semibold text-[var(--dv-primary)] hover:underline cursor-pointer shrink-0">
            {t("nav.home")}
          </button>
        </div>
      </Card>
    </div>
  );
}
