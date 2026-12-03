import {
  sentinelEvidence as evidence,
  sentinelRelease,
} from "@/content/sentinel";
import type { Locale } from "@/lib/i18n";
import styles from "./sentinel.module.css";

type Pair = readonly [string, string];
export const tr = (locale: Locale, labels: Pair) =>
  labels[locale === "en" ? 0 : 1];

export function number(locale: Locale, value: number, precision?: number) {
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: precision,
    maximumFractionDigits: precision,
  }).format(value);
}

export const percent = (locale: Locale, value: number) =>
  new Intl.NumberFormat(locale, {
    style: "percent",
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value);

type Comparison = { foundation: number; e2: number };
type ChartRow = { label: string; values: readonly number[] };
type ChartProps = {
  locale: Locale;
  title: string;
  caption: string;
  rows: readonly ChartRow[];
  series: readonly string[];
  maximum: number;
  format: (value: number) => string;
  axis?: (value: number) => string;
};

function Bars({
  title,
  caption,
  rows,
  series,
  maximum,
  format,
  axis = format,
}: ChartProps) {
  return (
    <figure className={styles.figure}>
      <h3>{title}</h3>
      <ul className={styles.legend}>
        {series.map((label, index) => (
          <li key={label}>
            <span className={index === 0 ? styles.solid : styles.hatched} />
            {label}
          </li>
        ))}
      </ul>
      <div className={styles.axis} aria-hidden="true">
        {[0, 0.25, 0.5, 0.75, 1].map((step) => (
          <span key={step}>{axis(step * maximum)}</span>
        ))}
      </div>
      <dl className={styles.bars}>
        {rows.map((row) => (
          <div key={row.label} className={styles.barGroup}>
            <dt>{row.label}</dt>
            {row.values.map((value, index) => (
              <dd key={series[index]}>
                <span className="sr-only">{series[index]} </span>
                <svg
                  aria-hidden="true"
                  focusable="false"
                  viewBox="0 0 1000 12"
                  preserveAspectRatio="none"
                >
                  <rect
                    x={0}
                    y={0}
                    width={1000}
                    height={12}
                    className={styles.barTrack}
                  />
                  {[250, 500, 750].map((x) => (
                    <path key={x} d={`M${x} 0v12`} className={styles.tick} />
                  ))}
                  <rect
                    x={0}
                    y={0}
                    width={1000 * (value / maximum)}
                    height={12}
                    className={index === 0 ? styles.barOne : styles.barTwo}
                  />
                </svg>
                <span className={styles.value}>{format(value)}</span>
              </dd>
            ))}
          </div>
        ))}
      </dl>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

const generationLabels = {
  accuracy: ["Decision accuracy", "Entscheidungsgenauigkeit"],
  precision: ["Precision", "Präzision"],
  recall: ["Recall", "Recall"],
  f1: ["F1", "F1"],
  strictRecall: ["Strict recall", "Strikter Recall"],
  abstentionRecall: ["Abstention recall", "Recall bei Enthaltung"],
  falsePositiveRate: ["False-positive rate", "Fehlalarmrate"],
} as const;

const scoreLabels = {
  developmentGlobal: ["Development · global", "Entwicklung · global"],
  developmentMatched: [
    "Development · matched pairs",
    "Entwicklung · direkt gepaart",
  ],
  validationGlobal: ["Validation · global", "Validierung · global"],
  validationMatched: [
    "Validation · matched pairs",
    "Validierung · direkt gepaart",
  ],
} as const;

function comparisonRows<K extends string>(
  locale: Locale,
  values: Record<K, Comparison>,
  keys: readonly K[],
  labels: Record<K, Pair>,
): ChartRow[] {
  return keys.map((id) => ({
    label: tr(locale, labels[id]),
    values: [values[id].foundation, values[id].e2],
  }));
}

export function GenerationFigures({ locale }: { locale: Locale }) {
  const values = evidence.generation.metrics;
  const cases = evidence.splits.development.cases;
  const series = ["Ornith-1.5-9B", "Quantum Sentinel Alpha"];
  const shared = {
    locale,
    series,
    maximum: 1,
    format: (n: number) => percent(locale, n),
    axis: (n: number) => `${number(locale, n * 100, 0)}%`,
  };
  return (
    <div className={styles.figureGrid}>
      <Bars
        {...shared}
        title={tr(locale, ["Generated decisions", "Generierte Entscheidungen"])}
        rows={comparisonRows(
          locale,
          values,
          ["accuracy", "precision", "recall", "f1"],
          generationLabels,
        )}
        caption={tr(locale, [
          `Garden v6 development · ${cases} cases · Ornith greedy, E2 calibrated.`,
          `Garden v6, Entwicklung · ${cases} Fälle · Ornith mit Greedy-Decoding, E2 kalibriert.`,
        ])}
      />
      <Bars
        {...shared}
        title={tr(locale, [
          "Reliability and trade-offs",
          "Zuverlässigkeit und Zielkonflikte",
        ])}
        rows={comparisonRows(
          locale,
          values,
          ["strictRecall", "abstentionRecall", "falsePositiveRate"],
          generationLabels,
        )}
        caption={tr(locale, [
          "Strict recall requires the right CWE and an overlapping location. A lower false-positive rate is better.",
          "Strikter Recall verlangt die richtige CWE und einen überlappenden Zeilenbereich. Eine niedrigere Fehlalarmrate ist besser.",
        ])}
      />
    </div>
  );
}

export function DiscriminationFigure({ locale }: { locale: Locale }) {
  const { development, validation } = evidence.splits;
  return (
    <Bars
      locale={locale}
      title={tr(locale, [
        "Decision-score discrimination",
        "Trennschärfe der Entscheidungsscores",
      ])}
      series={["Ornith-1.5-9B", "Quantum Sentinel Alpha"]}
      maximum={1}
      format={(n) => number(locale, n, 4)}
      axis={(n) => number(locale, n, 2)}
      rows={comparisonRows(
        locale,
        evidence.decisionScores.metrics,
        [
          "developmentGlobal",
          "developmentMatched",
          "validationGlobal",
          "validationMatched",
        ],
        scoreLabels,
      )}
      caption={tr(locale, [
        `BF16, teacher-forced. Global AUC compares all positives with all negatives. Matched-pair AUC compares each vulnerable excerpt with its corrected twin, awarding half credit for ties. Development: ${development.findings} positives, ${development.negatives} negatives, ${development.matchedPairs} pairs. Validation: ${validation.findings} positives, ${validation.negatives} negatives, ${validation.matchedPairs} pairs.`,
        `BF16, Teacher Forcing. Die globale AUC vergleicht alle positiven mit allen negativen Fällen. Die gepaarte AUC vergleicht jeden verwundbaren Ausschnitt mit seiner korrigierten Fassung. Gleichstände zählen halb. Entwicklung: ${development.findings} positive und ${development.negatives} negative Fälle, ${development.matchedPairs} Paare. Validierung: ${validation.findings} positive und ${validation.negatives} negative Fälle, ${validation.matchedPairs} Paare.`,
      ])}
    />
  );
}

export function ProgressionFigure({ locale }: { locale: Locale }) {
  const cases = evidence.splits.development.cases;
  const checkpoint = evidence.reference.checkpointStep;
  return (
    <Bars
      locale={locale}
      title={tr(locale, [
        "Measured E2 checkpoints",
        "Gemessene E2-Checkpoints",
      ])}
      series={["Recall", tr(locale, ["False-positive rate", "Fehlalarmrate"])]}
      maximum={1}
      format={(n) => percent(locale, n)}
      axis={(n) => `${number(locale, n * 100, 0)}%`}
      rows={evidence.progression.points.map(
        ({ step, recall, falsePositiveRate }) => ({
          label: `${tr(locale, ["Step", "Schritt"])} ${step}`,
          values: [recall, falsePositiveRate],
        }),
      )}
      caption={tr(locale, [
        `Selected recorded calibrated generations on the same ${cases} development cases. Step ${checkpoint} was selected under rule v2.`,
        `Ausgewählte kalibrierte Messungen auf denselben ${cases} Entwicklungsfällen. Nach Auswahlregel v2 wurde Schritt ${checkpoint} gewählt.`,
      ])}
    />
  );
}

export function DatasetFigures({ locale }: { locale: Locale }) {
  const { train, validation } = evidence.training;
  const shared = {
    locale,
    series: [
      tr(locale, ["Training", "Training"]),
      tr(locale, ["Validation", "Validierung"]),
    ],
    format: (n: number) => number(locale, n),
  };
  return (
    <div className={styles.figureGrid}>
      <Bars
        {...shared}
        title={tr(locale, [
          "Detection examples by language",
          "Beispiele zur Erkennung nach Sprache",
        ])}
        maximum={800}
        caption={tr(locale, [
          "One language per detection record. Patch examples are counted separately.",
          "Pro Erkennungsbeispiel zählt eine Sprache. Patch-Beispiele werden separat gezählt.",
        ])}
        rows={(
          [
            ["Python", "python"],
            ["JavaScript", "javascript"],
            ["TypeScript", "typescript"],
            ["Go", "go"],
          ] as const
        ).map(([label, key]) => ({
          label,
          values: [train.languages[key], validation.languages[key]],
        }))}
      />
      <Bars
        {...shared}
        title={tr(locale, ["Supervised tasks", "Trainingsaufgaben"])}
        maximum={2400}
        caption={tr(locale, [
          "Patch examples derive from approved vulnerable–fixed pairs.",
          "Patch-Beispiele entstehen aus freigegebenen Paaren verwundbarer und korrigierter Ausschnitte.",
        ])}
        rows={[
          {
            label: tr(locale, ["Detection", "Erkennung"]),
            values: [train.detection, validation.detection],
          },
          {
            label: tr(locale, ["Patch", "Patch"]),
            values: [train.patch, validation.patch],
          },
        ]}
      />
      <Bars
        {...shared}
        title={tr(locale, [
          "Detection decision classes",
          "Entscheidungsklassen bei der Erkennung",
        ])}
        maximum={1200}
        caption={tr(locale, [
          "Counts for the approved training and training-validation splits.",
          "Anzahlen in den freigegebenen Trainings- und Validierungsmengen.",
        ])}
        rows={(
          [
            ["finding", ["Finding", "Befund"]],
            ["no_finding", ["No finding", "Kein Befund"]],
            ["abstain", ["Abstain", "Enthaltung"]],
          ] as const
        ).map(([key, label]) => ({
          label: tr(locale, label),
          values: [train.decisions[key], validation.decisions[key]],
        }))}
      />
    </div>
  );
}

export function EvidenceLink({ locale }: { locale: Locale }) {
  return (
    <p className={styles.source}>
      <a className="text-link" href={sentinelRelease.evidencePath}>
        {tr(locale, ["Evidence data (JSON, v1)", "Messdaten (JSON, v1)"])}
      </a>
      {" · "}
      <a
        className="text-link"
        href={evidence.sources.resultsReport.publicMethod}
      >
        {tr(locale, ["Evaluation methodology", "Bewertungsmethodik"])}
      </a>
    </p>
  );
}
