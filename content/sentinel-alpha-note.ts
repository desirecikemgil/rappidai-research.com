import { sentinelEvidence as e, sentinelPublicationPath } from "./sentinel";
import type { PublicationRecord } from "./types";

export const alphaNoteTranslations: Record<string, string> = {};
function bilingual(en: string, de: string): string {
  alphaNoteTranslations[en] = de;
  return en;
}

const summary = bilingual(
  "How decision-aware training changed vulnerability detection, false alarms and paired-code ranking on a fixed development split.",
  "Wie entscheidungsgewichtetes Training die Erkennung von Schwachstellen, Fehlalarme und die Rangfolge gepaarter Codeausschnitte auf derselben Entwicklungsmenge verändert hat.",
);

export const sentinelAlphaNote = {
  slug: "decision-aware-training-for-code-security",
  title: bilingual(
    "Quantum Sentinel Alpha: Decision-aware Training for Code Security",
    "Quantum Sentinel Alpha: Entscheidungsgewichtetes Training für Quellcode-Sicherheit",
  ),
  summary,
  kindLabel: "Research note",
  category: bilingual("Code security", "Quellcode-Sicherheit"),
  status: "published",
  publicationDate: "2026-12-03",
  publicationDateLabel: bilingual("3 December 2026", "3. Dezember 2026"),
  lastReviewed: "2026-12-03",
  peerReviewStatus: "Not peer-reviewed",
  doi: null,
  href: sentinelPublicationPath,
  notice: bilingual(
    "This research note summarizes historical experiments and subsequent diagnostic work. The development set informed checkpoint selection and the validation set informed calibration. Independent qualification and verification of the distributable weights are pending.",
    "Diese Forschungsnotiz fasst bisherige Experimente und spätere Analysen zusammen. Die Entwicklungsmenge diente der Checkpoint-Auswahl, die Validierungsmenge der Kalibrierung. Die unabhängige Freigabeprüfung und der Nachweis für das geplante Gewichtsartefakt stehen aus.",
  ),
  sources: [
    {
      label: bilingual(
        "Versioned evidence dataset",
        "Versionierter Datensatz mit Messwerten",
      ),
      url: "https://www.rappidai-research.com/research/quantum-sentinel-alpha/evidence.v1.json",
    },
    {
      label: bilingual("Evaluation protocol", "Evaluationsprotokoll"),
      url: e.sources.resultsReport.publicMethod,
    },
  ],
  references: [
    {
      authors: "Edward J. Hu, Yelong Shen, Phillip Wallis, et al.",
      title: "LoRA: Low-Rank Adaptation of Large Language Models",
      venue: "2021 · arXiv:2106.09685",
      url: "https://arxiv.org/abs/2106.09685",
    },
    {
      authors:
        "Tim Dettmers, Artidoro Pagnoni, Ari Holtzman, and Luke Zettlemoyer",
      title: "QLoRA: Efficient Finetuning of Quantized LLMs",
      venue: "2023 · arXiv:2305.14314",
      url: "https://arxiv.org/abs/2305.14314",
    },
    {
      authors: "Yangruibo Ding, Yanjun Fu, Omniyyah Ibrahim, et al.",
      title:
        "Vulnerability Detection with Code Language Models: How Far Are We?",
      venue: "2024 · arXiv:2403.18624",
      url: "https://arxiv.org/abs/2403.18624",
    },
    {
      authors: "rappidAI Research",
      title: e.sources.gardenV6.title,
      venue: "2026 · GitHub",
      url: e.sources.gardenV6.url,
    },
    {
      authors: "rappidAI Research",
      title: e.sources.to1.title,
      venue: "2026 · GitHub",
      url: e.sources.to1.url,
    },
    {
      authors: "rappidAI Research",
      title: e.sources.to2.title,
      venue: "2026 · GitHub",
      url: e.sources.to2.url,
    },
    {
      authors: "rappidAI Research",
      title: e.sources.dso1.title,
      venue: "2026 · GitHub",
      url: e.sources.dso1.url,
    },
    {
      authors: "rappidAI Research",
      title: e.sources.dso2.title,
      venue: "2026 · GitHub",
      url: e.sources.dso2.url,
    },
    {
      authors: "rappidAI Research",
      title: e.sources.p1.title,
      venue: "2026 · GitHub",
      url: e.sources.p1.url,
    },
    {
      authors: "rappidAI Research",
      title: e.sources.p2.title,
      venue: "2026 · GitHub",
      url: e.sources.p2.url,
    },
  ],
  sections: [
    {
      id: "question",
      title: bilingual("Research question", "Forschungsfrage"),
      paragraphs: [
        bilingual(
          "Can a compact language model learn to distinguish vulnerable code from its corrected counterpart and abstain when its excerpt lacks decisive evidence? An early Garden v3 fine-tune showed that higher recall on the inspected synthetic suite could accompany more false alarms. We therefore anchored the primary comparison in Garden v6 development and used the synthetic suite for regression work. Independent benchmark work has likewise found that duplication and label quality materially affect reported vulnerability-detection results. [3]",
          "Kann ein kompaktes Sprachmodell verwundbaren von korrigiertem Code unterscheiden und sich enthalten, wenn im Ausschnitt entscheidende Belege fehlen? Beim frühen Training mit Garden v3 ging höherer Recall in der bereits untersuchten synthetischen Testreihe mit mehr Fehlalarmen einher. Der Hauptvergleich nutzt deshalb die Entwicklungsmenge von Garden v6. Synthetische Fälle dienen Regressionstests. Andere Benchmark-Studien zeigen ebenfalls, wie stark Duplikate und Labelqualität die Ergebnisse beeinflussen. [3]",
        ),
      ],
    },
    {
      id: "method",
      title: bilingual("Foundation, data and E2", "Basismodell, Daten und E2"),
      paragraphs: [
        bilingual(
          "The experiments use the same pinned Ornith-1.5-9B text foundation. Low-rank adapters change selected attention, Gated DeltaNet and MLP projections. QLoRA keeps the base frozen in 4-bit NF4 with double quantization and uses BF16 compute. The E2 loss upweights the decision token tenfold inside detection replies, alongside an unchanged patch-task coefficient. The increased coefficient addresses the small fraction of supervised tokens occupied by the decision. It does not measure the contribution to model gradients. [1] [2] [5]",
          "Die Experimente verwenden dasselbe festgelegte Ornith-1.5-9B-Textmodell. Low-Rank-Adapter verändern ausgewählte Projektionen in Attention, Gated DeltaNet und MLP. QLoRA hält das in 4-Bit-NF4 doppelt quantisierte Basismodell eingefroren und rechnet in BF16. E2 gewichtet das Entscheidungstoken in Erkennungsantworten zehnfach. Der Koeffizient für Patch-Aufgaben bleibt gleich. Die Gewichtung berücksichtigt den geringen Anteil des Entscheidungstokens an den überwachten Tokens und misst keinen Gradientenanteil. [1] [2] [5]",
        ),
        bilingual(
          "Garden v6 combines advisory-linked source excerpts, upstream corrections and context-limited examples. Approved detections cover Python, JavaScript, TypeScript and Go. Separate authorization binds the training cohort to its sources and repository-license evidence. The approval of training inputs is distinct from weight redistribution. The earlier v3 corpus was a separate research stage. [4]",
          "Garden v6 verbindet mit Advisories verknüpfte Quellcodeausschnitte, Upstream-Korrekturen und Beispiele mit bewusst begrenztem Kontext. Die freigegebenen Erkennungsbeispiele umfassen Python, JavaScript, TypeScript und Go. Die Trainingsfreigabe bindet den Datensatz an seine Quellen und Lizenznachweise. Die Weitergabe von Gewichten erfordert eine eigene Freigabe. Garden v3 war eine frühere Forschungsstufe. [4]",
        ),
      ],
    },
    {
      id: "generation",
      title: bilingual(
        "Generated decisions on the development set",
        "Generierte Entscheidungen im Entwicklungssatz",
      ),
      paragraphs: [
        bilingual(
          "Each run sees the same held-aside development excerpts for checkpoint selection. Decision accuracy measures agreement across all three classes. Precision counts true findings among predicted findings on the finding and negative subsets. Recall uses all positive cases. FPR uses the negative subset. Strict recall requires a correct detection, accepted CWE and an overlapping span. The F1 score is the harmonic mean of precision and recall.",
          "Jeder Lauf nutzt für den Checkpoint-Vergleich dieselben zurückgehaltenen Entwicklungsausschnitte. Die Entscheidungsgenauigkeit erfasst alle drei Klassen. Die Präzision zählt korrekte Befunde unter den vorhergesagten Befunden auf positiven und negativen Fällen. Der Recall bezieht sich auf alle positiven Fälle, die Fehlalarmrate auf die negativen. Strikter Recall verlangt zusätzlich eine akzeptierte CWE und einen überlappenden Zeilenbereich. F1 ist das harmonische Mittel von Präzision und Recall.",
        ),
        bilingual(
          "The selected full-cohort E2 checkpoint found more vulnerabilities than Ornith and abstained correctly more often. It also produced more false alarms, and the number of cases with both a correct CWE and an overlapping location remains low. The validation-fitted bias acts on one decision token during inference. Historical greedy and calibrated E2 generation agree on the reported headline aggregates, with a different case-level decision on one excerpt. [5] [6]",
          "Der ausgewählte E2-Checkpoint erkannte mehr Schwachstellen als Ornith und enthielt sich häufiger zu Recht. Zugleich stiegen die Fehlalarme. Die Zahl der Fälle mit korrekter CWE und überlappendem Zeilenbereich bleibt niedrig. Der auf der Validierungsmenge bestimmte Bias greift bei der Inferenz an einem Entscheidungstoken ein. Die berichteten Hauptkennzahlen waren für E2 mit Greedy-Decoding und Kalibrierung gleich. Bei einem Ausschnitt unterschied sich die Entscheidung. [5] [6]",
        ),
      ],
      figures: [
        {
          kind: "sentinel-generation",
          label: bilingual("Generated results", "Generierte Ergebnisse"),
          title: "",
          caption: "",
        },
      ],
    },
    {
      id: "ranking",
      title: bilingual(
        "Ranking versus the deployed decision",
        "Rangfolge und tatsächliche Entscheidung",
      ),
      paragraphs: [
        bilingual(
          "X0 and X-F compare BF16 decision scores with the response prefix supplied. The ranking statistic is the finding versus no-finding log-probability margin. Global AUC compares all positive–negative combinations. Matched-pair AUC scores the vulnerable and corrected excerpts from the same fix, with half credit for ties. Abstention cases are excluded from these binary rankings. Both measures improve on both splits, but a threshold-free score says little about a specific false-alarm budget. In validation, historical E2 recall at a 10% FPR ceiling was lower than the Foundation’s. [7] [8]",
          "X0 und X-F vergleichen BF16-Entscheidungsscores bei vorgegebenem Antwortpräfix. Für die Rangfolge zählt die Differenz der Log-Wahrscheinlichkeiten von Befund und keinem Befund. Die globale AUC vergleicht alle positiv-negativen Kombinationen. Die gepaarte AUC vergleicht die verwundbare und die korrigierte Fassung desselben Fixes. Gleichstände zählen halb. Enthaltungsfälle gehen in diese binären Rangfolgen nicht ein. Beide Werte verbessern sich auf beiden Mengen. Bei höchstens 10 Prozent Fehlalarmen lag E2 in der historischen Validierung beim Recall jedoch unter dem Basismodell. [7] [8]",
        ),
      ],
      figures: [
        {
          kind: "sentinel-scores",
          label: bilingual("Decision scores", "Entscheidungsscores"),
          title: "",
          caption: "",
        },
      ],
    },
    {
      id: "progression",
      title: bilingual(
        "What later experiments changed",
        "Was spätere Experimente gezeigt haben",
      ),
      paragraphs: [
        bilingual(
          "TO1 compared decision weighting and task composition. Checkpoint cadence and the lack of a fully matched repeated-seed control limit attribution of the E2 effect to the loss weight alone. In TO2, averaging checkpoints did not win the selection. The F1 ranking objective improved directly paired ordering in development, but missed its global plateau-AUC gate. F2 reduced decision swings only partially and missed its stability and AUC gates. Subsequent audits corrected early threshold-only interpretations. The experiments leave several explanations open rather than establishing a performance ceiling. [5] [6] [7]",
          "TO1 verglich Entscheidungsgewichtung und Aufgabenmix. Unterschiedliche Checkpoint-Abstände und die fehlende vollständig vergleichbare Kontrolle mit mehreren Seeds verhindern, dass sich der E2-Effekt allein dem Verlustgewicht zuschreiben lässt. In TO2 gewann die Mittelung von Checkpoints die Auswahl nicht. Das Ranking-Ziel F1 verbesserte die Rangfolge direkt gepaarter Entwicklungsfälle, verfehlte aber die Vorgabe für die globale Plateau-AUC. F2 dämpfte Entscheidungsschwankungen nur teilweise und verfehlte die Stabilitäts- und AUC-Vorgaben. Spätere Audits korrigierten die frühe Deutung als reinen Schwelleneffekt. Eine Leistungsobergrenze lässt sich daraus nicht ableiten. [5] [6] [7]",
        ),
      ],
      figures: [
        {
          kind: "sentinel-progression",
          label: bilingual("Checkpoint progression", "Checkpoint-Verlauf"),
          title: "",
          caption: "",
        },
      ],
    },
    {
      id: "next",
      title: bilingual(
        "Region-first and semantic-context research",
        "Forschung zu Codebereichen und semantischem Kontext",
      ),
      paragraphs: [
        bilingual(
          "DSO2 compared a region-first G1 adapter with E2 on a reduced matched training cohort. G1 missed the adoption criteria, while the uncertainty interval did not establish general inferiority. P1 diagnosed how autonomous and supplied regions changed three-token score decisions. Its executed margin differed from the written protocol and its oracle conditions used privileged region information. P2’s CPU feasibility check found limited coverage for independently available relevant context and matching controls, so P2 was suspended before GPU evaluation. [8] [9] [10]",
          "DSO2 verglich den Region-first-Adapter G1 mit E2 auf einem reduzierten, angeglichenen Trainingsdatensatz. G1 verfehlte die Übernahmekriterien. Das Unsicherheitsintervall belegt dabei keine generelle Unterlegenheit. P1 untersuchte, wie selbst erzeugte und vorgegebene Codebereiche Entscheidungen anhand dreier Tokens verändern. Die ausgeführte Berechnung wich vom Protokoll ab, und die Oracle-Bedingungen nutzten zusätzliche Zielinformationen. Die CPU-Machbarkeitsprüfung für P2 fand zu wenige Fälle mit unabhängig verfügbarem Kontext und passenden Kontrollen. P2 wurde deshalb vor der GPU-Auswertung ausgesetzt. [8] [9] [10]",
        ),
        bilingual(
          "Sentinel Garden v7 investigates better semantic supervision and context separately. The historical E2 baseline stays frozen. Independent adjudication, broader ordinary-code negatives, and a distinct confirmation set remain necessary to test whether changes transfer beyond development.",
          "Sentinel Garden v7 untersucht bessere semantische Supervision und geeigneten Kontext in einem eigenen Forschungszweig. Die historische E2-Referenz bleibt festgeschrieben. Unabhängige Labelprüfung, mehr Negativfälle aus gewöhnlichem Code und ein eigener Bestätigungsdatensatz sind nötig, um die Übertragbarkeit über die Entwicklungsmenge hinaus zu prüfen.",
        ),
      ],
    },
  ],
} as const satisfies PublicationRecord;
