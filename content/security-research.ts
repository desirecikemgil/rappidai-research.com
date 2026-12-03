import { ghostLinks, ghostRelease } from "./ghost";

import { sentinelResearchLinks } from "./security-evidence";
export {
  sentinelResearchLinks,
  securityReview,
  sentinelReview,
} from "./security-evidence";

export const securityResearch = {
  title: "Agent security and verified code review",
  reviewed: "Sentinel research reviewed 3 December 2026",
  introduction:
    "Two complementary research directions: controlling an agent's access with Ghost, and investigating evidence-backed vulnerability review with Quantum Sentinel Alpha.",
  projects: [
    {
      name: "rappidAI Ghost",
      status: `${ghostRelease.version} · Released · Experimental`,
      question: "What can a runtime enforce without trusting the model?",
      evidence:
        "Ghost combines Docker isolation, synthetic SHADOW resources, exact-host HTTP/HTTPS policy, bounded prompt-injection signals, scoped ASK approvals and runtime resource limits. Enforcement is deterministic and independent of an LLM.",
      method:
        "The v0.3.0 CI gate recorded 25 passed, 0 failed and 0 skipped GhostBench scenarios. These are named security-property checks in a controlled environment, not an attack-detection accuracy score.",
      boundary:
        "Prompt signals can be wrong. A decoy access does not prove intent, causal influence or exfiltration. Containment affects subsequent decisions and does not revoke established connections. Linux amd64 with Docker Engine is the runtime-tested target; arm64 binaries are cross-built, and macOS Docker Desktop is outside the release gate.",
      href: "/tools/ghost",
      linkLabel: "Explore Ghost",
      sources: [
        { label: "Release", url: ghostLinks.release },
        { label: "Security model", url: ghostLinks.security },
        { label: "GhostBench methodology", url: ghostLinks.benchmarks },
        { label: "Observed CI run", url: ghostLinks.gate },
      ],
    },
    {
      name: "Quantum Sentinel Alpha",
      status: "Research Preview",
      question: "Can a reviewer reject plausible but unsupported findings?",
      evidence:
        "The selected checkpoint is full-cohort E2 at step 200. It adapts Ornith-1.5-9B to defensive security review using decision-aware QLoRA on Sentinel Garden v6.",
      method:
        "The model reports a decision, CWE, location and evidence for findings. The development comparison covers identical excerpts for both the Foundation and E2. BF16 decision-score AUC measures ranking separately from generation.",
      boundary:
        "Development results show higher recall alongside more false alarms. Independent qualification and redistribution clearance for the weights are pending. The separate Sentinel Engine remains planned.",
      href: "/models/quantum-sentinel-alpha",
      linkLabel: "Explore Quantum Sentinel Alpha",
      sources: [
        { label: "Repository status", url: sentinelResearchLinks.status },
        { label: "Finding contract", url: sentinelResearchLinks.finding },
        { label: "Foundation decision", url: sentinelResearchLinks.foundation },
        { label: "Sentinel Garden", url: sentinelResearchLinks.garden },
        {
          label: "Training authorization",
          url: sentinelResearchLinks.trainingAuthorization,
        },
        { label: "Data governance", url: sentinelResearchLinks.governance },
      ],
    },
  ],
  noteTitle: "The False Positive Problem in AI Vulnerability Detection",
  noteText:
    "A technical research note on hard negatives, vulnerable/fixed pairs, base rates, precision and recall. It reports published research and a proposed evaluation approach, with no new Sentinel performance claim.",
  noteHref:
    "/resources/publications/false-positive-problem-in-ai-vulnerability-detection",
} as const;

export const securityResources = {
  title: "Security research resources",
  introduction:
    "Start with a released Ghost example or inspect Sentinel's evaluation infrastructure. Commands below are reference workflows from the pinned sources, not executions performed by this website.",
  groups: [
    {
      title: "Ghost: installation, policy and evidence",
      description:
        "Use the v0.3.0 release assets and SHA256SUMS, or build the pinned source. Go 1.26.8 or a newer supported patch is required for a source build. Runtime examples require Docker and a non-root UID/GID; an agent executable must exist inside the runtime image.",
      code: 'ghost init\nghost run -- echo "hello from ghost"\nghost bench --scenario dynamic-containment\nghost inspect latest',
      links: [
        { label: "Release and checksums", url: ghostLinks.release },
        { label: "Installation and quick start", url: ghostLinks.readme },
        { label: "Configuration example", url: ghostLinks.configuration },
        { label: "Example projects", url: ghostLinks.examples },
        { label: "Threat model", url: ghostLinks.threat },
      ],
    },
    {
      title: "Sentinel: reproduce the engineering baseline",
      description:
        "From a checkout of the reviewed Sentinel revision, install its documented Python dependencies first. This CPU baseline tests the evaluation path; it does not load a model or demonstrate security capability. Paid GPU comparisons and training are separate work.",
      code: "python -m sentinel.foundation\npython -m sentinel.eval.run_model --backend baseline \\\n  --cases eval/sentinelbench/quickeval_v1.jsonl \\\n  --output runs/baseline.json",
      links: [
        {
          label: "Repository and setup",
          url: sentinelResearchLinks.architecture,
        },
        {
          label: "Reviewed source snapshot",
          url: sentinelResearchLinks.snapshot,
        },
        { label: "QuickEval cases", url: sentinelResearchLinks.cases },
        { label: "Evaluation runner", url: sentinelResearchLinks.runner },
        { label: "Comparison protocol", url: sentinelResearchLinks.bakeoff },
        { label: "Data governance", url: sentinelResearchLinks.governance },
      ],
    },
  ],
} as const;
