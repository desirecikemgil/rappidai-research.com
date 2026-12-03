import Link from "next/link";
import { ActionLink } from "@/components/ui/action-link";
import {
  sentinelEvidence as evidence,
  sentinelPreview,
  sentinelPublicationPath,
  sentinelRelease,
  sentinelRepository,
} from "@/content/sentinel";
import { localizePath, type Locale } from "@/lib/i18n";
import {
  DatasetFigures,
  DiscriminationFigure,
  EvidenceLink,
  GenerationFigures,
  number,
  percent,
  tr,
} from "./sentinel-figures";
import styles from "./sentinel.module.css";

const overviewLinks = [
  ["overview", ["Overview", "Überblick"]],
  ["performance", ["Performance", "Leistung"]],
  ["architecture", ["Architecture", "Architektur"]],
  ["training", ["Training", "Training"]],
  ["research", ["Research", "Forschung"]],
  ["usage", ["Usage and limits", "Nutzung und Grenzen"]],
] as const;

const flow = [
  ["Ornith-1.5-9B", ["Pinned text foundation", "Festgelegtes Basismodell"]],
  ["QLoRA", ["NF4 base · BF16 compute", "NF4-Basismodell · BF16-Berechnung"]],
  [
    "E2",
    ["Decision-weighted supervision", "Entscheidungsgewichtetes Training"],
  ],
  [
    "Checkpoint 200",
    ["Full Garden v6 cohort", "Vollständiger Garden-v6-Datensatz"],
  ],
  [
    "JSON",
    ["Structured security analysis", "Strukturierte Sicherheitsanalyse"],
  ],
] as const;

function Architecture({ locale }: { locale: Locale }) {
  return (
    <figure className={styles.flow}>
      <div className={styles.flowInput}>
        <strong>Sentinel Garden v6</strong>
        <span>
          {tr(locale, [
            "Detection and patch supervision",
            "Trainingsbeispiele zur Erkennung und für Patches",
          ])}
        </span>
      </div>
      <svg className={styles.feed} viewBox="0 0 16 24" aria-hidden="true">
        <path d="M8 0v21m-5-5 5 5 5-5" />
      </svg>
      <ol>
        {flow.map(([name, description], index) => (
          <li key={name}>
            <strong>{name}</strong>
            <span>{tr(locale, description)}</span>
            {index === 2 ? (
              <span className={styles.mobileInput}>Sentinel Garden v6</span>
            ) : null}
            {index < flow.length - 1 ? (
              <svg viewBox="0 0 18 18" aria-hidden="true">
                <path d="M1 9h15m-5-5 5 5-5 5" />
              </svg>
            ) : null}
          </li>
        ))}
      </ol>
      <figcaption>
        {tr(locale, [
          "Garden v6 supplies the supervision. E2 changes the training objective while retaining the Foundation’s transformer architecture.",
          "Garden v6 liefert die Trainingsbeispiele. E2 verändert die Verlustfunktion und behält die Transformer-Architektur des Basismodells bei.",
        ])}
      </figcaption>
    </figure>
  );
}

export function SentinelPreview({ locale }: { locale: Locale }) {
  const researchPath = localizePath(sentinelPublicationPath, locale);
  const a = evidence.architecture;
  const g = evidence.generation;
  const d = evidence.splits.development;
  const highlights = [
    [["Vulnerability recall", "Schwachstellen-Recall"], g.metrics.recall],
    [["Decision accuracy", "Entscheidungsgenauigkeit"], g.metrics.accuracy],
    [["False-positive rate", "Fehlalarmrate"], g.metrics.falsePositiveRate],
  ] as const;
  const facts = [
    [
      ["Stage", "Stand"],
      tr(locale, ["Research Preview", "Forschungsvorschau"]),
    ],
    [["Foundation", "Basismodell"], sentinelPreview.primaryFoundation],
    [
      ["Text parameters", "Textparameter"],
      tr(locale, ["8.95 billion", "8,95 Milliarden"]),
    ],
    [
      ["Code languages", "Programmiersprachen"],
      sentinelPreview.languages.join(" · "),
    ],
  ] as const;
  const technical = [
    [
      ["Text architecture", "Textarchitektur"],
      tr(locale, [
        `${a.textLayers} layers · ${a.gatedDeltaNetLayers} Gated DeltaNet · ${a.fullAttentionLayers} full attention`,
        `${a.textLayers} Schichten · ${a.gatedDeltaNetLayers} Gated DeltaNet · ${a.fullAttentionLayers} volle Aufmerksamkeit`,
      ]),
    ],
    [
      ["Adapter configuration", "Adapterkonfiguration"],
      `LoRA ${tr(locale, ["rank", "Rang"])} ${a.rank} · alpha ${a.alpha} · dropout ${number(locale, a.dropout, 2)}`,
    ],
    [
      ["Trainable parameters", "Trainierbare Parameter"],
      `${number(locale, a.trainableParameters)} · ${a.targetModules} ${tr(locale, ["target projections", "Zielprojektionen"])}`,
    ],
    [
      ["Decision-token weight", "Gewicht des Entscheidungstokens"],
      `${a.decisionWeight}×`,
    ],
    [
      ["Sequence limit", "Sequenzlimit"],
      `${number(locale, a.sequenceTokens)} Tokens`,
    ],
    [["Training hardware", "Trainingshardware"], a.hardware],
  ] as const;
  return (
    <div className={styles.page}>
      <section className={styles.opening} aria-labelledby="sentinel-title">
        <div className="page-shell">
          <Link
            className={styles.breadcrumb}
            href={localizePath("/models", locale)}
          >
            {tr(locale, ["All models", "Alle Modelle"])}
          </Link>
          <div className={styles.hero}>
            <div>
              <p className={styles.eyebrow}>
                {tr(locale, [
                  "Security language model",
                  "Sprachmodell für Quellcode-Sicherheit",
                ])}
              </p>
              <h1 id="sentinel-title">{sentinelPreview.name}</h1>
              <p className={styles.subtitle}>
                {tr(locale, [
                  "Specialized intelligence for source code security.",
                  "Spezialisiert auf die Sicherheit von Quellcode.",
                ])}
              </p>
              <p className={styles.lede}>
                {tr(locale, [
                  "A trained research model for defensive review of code excerpts. It flags potential vulnerabilities, proposes a CWE and line range, and can abstain when the available evidence is insufficient.",
                  "Ein trainiertes Forschungsmodell für die defensive Prüfung von Codeausschnitten. Es meldet mögliche Schwachstellen mit CWE und Zeilenbereich und kann sich bei unzureichenden Belegen enthalten.",
                ])}
              </p>
              <div className={styles.actions}>
                <ActionLink href={researchPath}>
                  {tr(locale, [
                    "Read the research note",
                    "Forschungsnotiz lesen",
                  ])}
                </ActionLink>
                <ActionLink
                  href={sentinelRelease.repository}
                  variant="secondary"
                  external
                >
                  Hugging Face
                </ActionLink>
                <ActionLink href={sentinelRepository} variant="text" external>
                  GitHub
                </ActionLink>
              </div>
              <p className={styles.availability}>
                {tr(locale, [
                  "Model weights are pending release clearance.",
                  "Die Freigabe der Modellgewichte steht aus.",
                ])}
              </p>
            </div>
            <aside
              className={styles.measurement}
              aria-label={tr(locale, [
                "Development-set results",
                "Ergebnisse im Entwicklungssatz",
              ])}
            >
              <p>
                {tr(locale, [
                  "Development-set results",
                  "Ergebnisse im Entwicklungssatz",
                ])}{" "}
                · {d.cases} {tr(locale, ["cases", "Fälle"])}
              </p>
              <dl>
                {highlights.map(([label, m]) => (
                  <div key={label[0]}>
                    <dt>{tr(locale, label)}</dt>
                    <dd>
                      <strong>{percent(locale, m.e2)}</strong>
                      <span>
                        {"Ornith"} {percent(locale, m.foundation)}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
          <dl className={`facts ${styles.facts}`}>
            {facts.map(([label, value]) => (
              <div key={label[0]}>
                <dt>{tr(locale, label)}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <nav
            className={styles.sectionNav}
            aria-label={tr(locale, ["On this page", "Auf dieser Seite"])}
          >
            {overviewLinks.map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {tr(locale, label)}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className={`page-shell ${styles.section}`} id="overview">
        <div className={styles.sectionHeading}>
          <h2>{tr(locale, ["Source-code review", "Prüfung von Quellcode"])}</h2>
          <p>
            {tr(locale, [
              "The standalone model evaluates an excerpt and the context you provide. A finding contains a candidate CWE, a line span and short evidence. It is designed to support maintainers, security reviewers and researchers examining code they are authorized to review.",
              "Das eigenständige Modell bewertet einen Codeausschnitt und den bereitgestellten Kontext. Ein Befund enthält eine mögliche CWE, einen Zeilenbereich und eine kurze Begründung. Es unterstützt Maintainer, Sicherheitsteams und Forschende bei der Prüfung von Code, für den sie autorisiert sind.",
            ])}
          </p>
        </div>
        <p className={styles.statement} id="capabilities">
          {tr(locale, [
            "Use it as a second review pass alongside human inspection and static analysis. Repository indexing, context retrieval, and automated verification belong to the separately planned Sentinel Engine.",
            "Setzen Sie das Modell als zweite Prüfinstanz neben manueller Kontrolle und statischer Analyse ein. Repository-Indexierung, Kontextsuche und automatisierte Verifikation gehören zur separat geplanten Sentinel Engine.",
          ])}{" "}
          <Link
            className="text-link"
            href={localizePath("/tools/sentinel-engine", locale)}
          >
            Sentinel Engine
          </Link>
        </p>
      </section>

      <div className={styles.paper}>
        <section className={`page-shell ${styles.section}`} id="performance">
          <div className={styles.sectionHeading}>
            <h2>
              {tr(locale, [
                "Performance against Ornith",
                "Leistung im Vergleich zu Ornith",
              ])}
            </h2>
            <p>
              {tr(locale, [
                "Both models saw the same 239 Garden v6 development cases. The chart compares greedy Ornith generation with calibrated E2 generation. The development split informed checkpoint selection. Independent release qualification is pending.",
                "Beide Modelle wurden mit denselben 239 Entwicklungsfällen aus Garden v6 ausgewertet. Das Diagramm vergleicht Ornith mit Greedy-Decoding und kalibriertes E2. Die Entwicklungsmenge diente der Checkpoint-Auswahl. Die unabhängige Freigabeprüfung steht aus.",
              ])}
            </p>
          </div>
          <GenerationFigures locale={locale} />
          <p className={styles.statement}>
            {tr(locale, [
              `E2 detected ${g.counts.e2.truePositives} of ${d.findings} findings and met the strict CWE-and-location criterion on ${g.counts.e2.strictHits}. It flagged ${g.counts.e2.falsePositives} of ${d.negatives} negatives, compared with ${g.counts.foundation.falsePositives} for Ornith.`,
              `E2 erkannte ${g.counts.e2.truePositives} von ${d.findings} Schwachstellen. In ${g.counts.e2.strictHits} Fällen stimmten auch CWE und Zeilenbereich. E2 meldete ${g.counts.e2.falsePositives} von ${d.negatives} Negativfällen fälschlich, Ornith ${g.counts.foundation.falsePositives}.`,
            ])}
          </p>
          <DiscriminationFigure locale={locale} />
          <EvidenceLink locale={locale} />
        </section>
      </div>

      <section className={`page-shell ${styles.section}`} id="architecture">
        <div id="model-card" />
        <div className={styles.sectionHeading}>
          <h2>
            {tr(locale, [
              "Architecture and E2 training",
              "Architektur und E2-Training",
            ])}
          </h2>
          <p id="foundation">
            {tr(locale, [
              "Ornith-1.5-9B provides the Qwen3.5-derived text backbone. E2 is a training configuration for a low-rank adapter. It gives the decision token greater weight because it occupies a small share of the supervised response.",
              "Ornith-1.5-9B liefert das von Qwen3.5 abgeleitete Textmodell. E2 ist die Trainingskonfiguration für einen Low-Rank-Adapter. Sie gewichtet das Entscheidungstoken stärker, weil es nur einen kleinen Teil der Trainingsantwort ausmacht.",
            ])}
          </p>
        </div>
        <Architecture locale={locale} />
        <dl className={styles.technical}>
          {technical.map(([label, value]) => (
            <div key={label[0]}>
              <dt>{tr(locale, label)}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p className={styles.source}>
          <a className="text-link" href={evidence.sources.foundation.url}>
            {tr(locale, ["Foundation revision", "Revision des Basismodells"])}
          </a>
          {" · "}
          <a className="text-link" href={evidence.sources.trainingConfig.url}>
            {tr(locale, [
              "Pinned E2 configuration",
              "Festgelegte E2-Konfiguration",
            ])}
          </a>
        </p>
      </section>

      <div className={styles.paper}>
        <section className={`page-shell ${styles.section}`} id="training">
          <div className={styles.sectionHeading}>
            <h2>{tr(locale, ["Sentinel Garden v6", "Sentinel Garden v6"])}</h2>
            <p id="garden">
              {tr(locale, [
                `The authorized cohort covers ${number(locale, evidence.training.repositories)} repositories. Reviewed upstream fixes supply hard negatives and patch supervision. Cases with missing decisive context teach the model to abstain. Review, provenance and source approvals govern inclusion.`,
                `Der freigegebene Datensatz umfasst ${number(locale, evidence.training.repositories)} Repositories. Geprüfte Upstream-Fixes liefern schwierige Negativbeispiele und Patch-Ziele. Fälle ohne entscheidenden Kontext trainieren die Enthaltung. Prüfungen, Herkunftsnachweise und Quellenfreigaben bestimmen, welche Beispiele aufgenommen werden.`,
              ])}
            </p>
          </div>
          <DatasetFigures locale={locale} />
          <p className={styles.statement}>
            {tr(locale, [
              "Rule v2 screened eligible development results, then ranked by decision accuracy, false-positive rate, strict recall and earlier step. The selected checkpoint is the original full-cohort E2 at step 200. Calibration was fitted on training validation.",
              "Auswahlregel v2 prüfte die Mindestanforderungen und ordnete die geeigneten Ergebnisse nach Entscheidungsgenauigkeit, Fehlalarmrate, striktem Recall und früherem Checkpoint. Ausgewählt wurde das ursprüngliche E2 bei Schritt 200. Die Kalibrierung wurde auf der Trainingsvalidierungsmenge bestimmt.",
            ])}
          </p>
          <a className="text-link" href={evidence.sources.gardenV6.url}>
            {tr(locale, [
              "Garden v6 documentation",
              "Dokumentation zu Garden v6",
            ])}
          </a>
        </section>
      </div>

      <section className={`page-shell ${styles.section}`} id="research">
        <div className={styles.sectionHeading}>
          <h2>{tr(locale, ["Research findings", "Forschungsergebnisse"])}</h2>
          <p id="roadmap">
            {tr(locale, [
              "Early fine-tuning exposed large changes in recall and false alarms between checkpoints. Decision-weighted training improved the measured operating point. Subsequent checkpoint averaging, pairwise ranking and a lower learning rate did not replace the E2 reference under the recorded criteria.",
              "Die ersten Trainingsläufe zeigten starke Schwankungen bei Recall und Fehlalarmen zwischen Checkpoints. Die stärkere Gewichtung der Entscheidung verbesserte den gemessenen Arbeitspunkt. Checkpoint-Mittelung, paarweises Ranking und eine niedrigere Lernrate erfüllten die festgelegten Kriterien für einen Wechsel von E2 nicht.",
            ])}
          </p>
        </div>
        <p className={styles.statement}>
          {tr(locale, [
            "DSO1 and DSO2 investigated score ranking, region-first supervision and the role of context. Sentinel Garden v7 continues this research separately. Its experiments do not change the selected checkpoint or the reported Alpha results.",
            "DSO1 und DSO2 untersuchten die Rangfolge der Scores, Supervision mit vorangestellten Codebereichen und die Rolle des Kontexts. Sentinel Garden v7 führt diese Forschung separat weiter. Die Experimente ändern weder den ausgewählten Checkpoint noch die hier berichteten Alpha-Ergebnisse.",
          ])}
        </p>
        <ActionLink href={researchPath} variant="secondary">
          {tr(locale, [
            "Read the methods and findings",
            "Methoden und Ergebnisse lesen",
          ])}
        </ActionLink>
      </section>

      <div className={styles.dark}>
        <section className={`page-shell ${styles.section}`} id="usage">
          <div className={styles.sectionHeading}>
            <h2>
              {tr(locale, ["Usage and limitations", "Nutzung und Grenzen"])}
            </h2>
            <p>
              {tr(locale, [
                "Local Transformers inference is the prepared release path. The historical calibrated procedure uses a separate decision-boundary policy. The BF16 export, independent loading, and distribution rights still require clearance.",
                "Der vorbereitete Veröffentlichungsweg sieht lokale Inferenz mit Transformers vor. Die bislang ausgewertete Kalibrierung greift gezielt an der Entscheidungsposition ein. BF16-Export, unabhängiger Ladetest und Vertriebsrechte stehen noch aus.",
              ])}
            </p>
          </div>
          <ul className={styles.limits}>
            {[
              [
                "The model can miss vulnerabilities and flag corrected code. A no-finding decision does not certify software security.",
                "Das Modell kann Schwachstellen übersehen und korrigierten Code fälschlich melden. Eine Antwort ohne Befund bescheinigt keine Softwaresicherheit.",
              ],
              [
                "A suggested patch needs manual review and functional and security tests.",
                "Ein vorgeschlagener Patch benötigt manuelle Prüfung sowie Funktions- und Sicherheitstests.",
              ],
              [
                "The development cohort emphasizes upstream fixes. Performance on routine code and independent samples remains uncertain.",
                "Im Entwicklungssatz stehen Upstream-Fixes im Vordergrund. Die Leistung bei gewöhnlichem Code und unabhängigen Stichproben bleibt offen.",
              ],
            ].map((line) => (
              <li key={line[0]}>{tr(locale, line as [string, string])}</li>
            ))}
          </ul>
          <a href={`${sentinelRepository}/pull/28`} className={styles.darkLink}>
            {tr(locale, [
              "Reproducibility and release preparation",
              "Reproduzierbarkeit und Release-Vorbereitung",
            ])}
          </a>
        </section>
      </div>
    </div>
  );
}
