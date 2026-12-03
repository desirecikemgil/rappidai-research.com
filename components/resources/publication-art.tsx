import { sentinelEvidence } from "@/content/sentinel";
import { percent } from "@/components/models/sentinel-figures";
import type { PublicationSlug } from "@/content/types";
import { t, type Locale } from "@/lib/i18n";

/**
 * Cover art for a research note: one quiet, typographic figure per note.
 * Decorative only; each article explains the figure in its own text.
 */
export function PublicationArt({
  slug,
  locale,
}: {
  slug: PublicationSlug;
  locale: Locale;
}) {
  if (slug === "decision-aware-training-for-code-security")
    return <SentinelResultsArt locale={locale} />;
  if (slug === "false-positive-problem-in-ai-vulnerability-detection")
    return <DetectionOutcomesArt locale={locale} />;
  if (slug === "building-a-vulnerability-fix-dataset-you-can-check")
    return <DatasetFunnelArt locale={locale} />;
  if (slug === "from-audited-records-to-approved-training-data")
    return <ApprovedDataArt locale={locale} />;

  return (
    <div className="research-token-figure" aria-hidden="true">
      <span>100M</span>
      <div />
      <span>600M</span>
    </div>
  );
}

/** The four detection outcomes with the false-positive cell emphasised. */
export function DetectionOutcomesArt({ locale }: { locale: Locale }) {
  return (
    <div className="detection-outcomes" aria-hidden="true">
      <span />
      <span className="axis-col">{t(locale, "Vulnerable")}</span>
      <span className="axis-col">{t(locale, "Safe")}</span>
      <span className="axis-row">{t(locale, "Reported")}</span>
      <span className="cell">TP</span>
      <span className="cell cell-fp">FP</span>
      <span className="axis-row">{t(locale, "Not reported")}</span>
      <span className="cell">FN</span>
      <span className="cell">TN</span>
    </div>
  );
}

/** Advisories narrowing to audited records, the shape of the Sentinel Garden funnel. */
export function DatasetFunnelArt({ locale }: { locale: Locale }) {
  return (
    <div className="research-token-figure" aria-hidden="true">
      <span>{t(locale, "19,959")}</span>
      <div style={{ width: "40%" }} />
      <span>{t(locale, "2,322")}</span>
    </div>
  );
}

/** Audited records narrowing to the approved training data, drawn to scale (1,464 of 3,427). */
export function ApprovedDataArt({ locale }: { locale: Locale }) {
  return (
    <div className="research-token-figure" aria-hidden="true">
      <span>{t(locale, "3,427")}</span>
      <div style={{ width: "43%" }} />
      <span>{t(locale, "1,464")}</span>
    </div>
  );
}

export function SentinelResultsArt({ locale }: { locale: Locale }) {
  const values = sentinelEvidence.generation.metrics.recall;
  return (
    <div className="research-token-figure" aria-hidden="true">
      <span>{percent(locale, values.foundation)}</span>
      <div />
      <span>{percent(locale, values.e2)}</span>
    </div>
  );
}
