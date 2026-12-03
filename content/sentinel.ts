import evidence from "../public/research/quantum-sentinel-alpha/evidence.v1.json";
import type { ModelRecord } from "./types";

export const sentinelEvidence = evidence;
export const sentinelPublicationPath =
  "/resources/publications/decision-aware-training-for-code-security";
export const sentinelRepository =
  "https://github.com/rappidAI-Research/quantum-sentinel-alpha";
export const sentinelRelease = {
  status: "Research Preview",
  available: false,
  revision: null,
  repository: evidence.modelRepository,
  evidencePath: "/research/quantum-sentinel-alpha/evidence.v1.json",
} as const;

export const sentinelPreview = {
  name: evidence.model,
  status: sentinelRelease.status,
  primaryFoundation: "Ornith-1.5-9B",
  languages: ["Python", "JavaScript", "TypeScript", "Go"],
} as const;

export const sentinelModel = {
  slug: "quantum-sentinel-alpha",
  name: sentinelPreview.name,
  status: "in-development",
  statusLabel: sentinelRelease.status,
  availability: "not-released",
  summary:
    "A security-specialized language model trained to review source code and flag concrete weaknesses for human verification.",
  parameterCount: {
    value: evidence.architecture.textParameters,
    shortLabel: "8.95B",
    label: "Approximately 9B text parameters",
  },
  modelType: "Security-specialized language model",
  intendedUse: [
    "Defensive source-code security analysis",
    "Second-pass review of individual code excerpts",
  ],
  languages: sentinelPreview.languages,
  lineage:
    "Ornith-1.5-9B adapted with decision-aware QLoRA on Sentinel Garden v6.",
  releaseStatus:
    "Trained research checkpoint. Model weights are pending release clearance.",
  license: null,
  links: [
    {
      kind: "huggingFace",
      label: "Hugging Face repository",
      url: sentinelRelease.repository,
      pendingLabel: "Hugging Face model link pending",
    },
    {
      kind: "github",
      label: "Research repository",
      url: sentinelRepository,
      pendingLabel: "Implementation repository unavailable",
    },
  ],
  technicalFacts: [
    { label: "Foundation", value: sentinelPreview.primaryFoundation },
    { label: "Training data", value: "Sentinel Garden v6" },
    { label: "Selected checkpoint", value: "Full-cohort E2 · step 200" },
  ],
  sources: [
    { label: "Foundation decision", url: evidence.sources.foundation.url },
    {
      label: "Training configuration",
      url: evidence.sources.trainingConfig.url,
    },
  ],
  inferenceSoftware: [],
  usageExample: null,
  researchContext:
    "Historical results are from development and training validation. Independent release qualification is pending.",
  limitations: [
    "The model can miss vulnerabilities and flag corrected code.",
    "A no-finding decision does not certify software security.",
  ],
  relatedResearchNoteIds: [],
  indexFacts: [
    sentinelRelease.status,
    "Approximately 9B text parameters",
    "Defensive source-code security analysis",
    "Weights pending release clearance",
  ],
  featured: false,
} as const satisfies ModelRecord;
