import { describe, expect, it } from "vitest";
import {
  sentinelEvidence as e,
  sentinelRelease,
  sentinelPublicationPath,
} from "@/content/sentinel";
import { getModelBySlug, getModelsByFilter } from "@/content/models";
import { siteRoutes } from "@/content/routes";
import { metadataFor } from "@/lib/metadata";

describe("Sentinel release and evidence boundaries", () => {
  it("uses the frozen full-cohort checkpoint with weights still pending", () => {
    const model = getModelBySlug("quantum-sentinel-alpha")!;
    expect(model.name).toBe("Quantum Sentinel Alpha");
    expect(model.availability).toBe("not-released");
    expect(model.parameterCount?.value).toBe(8_953_803_264);
    expect(model.usageExample).toBeNull();
    expect(model.license).toBeNull();
    expect(sentinelRelease.revision).toBeNull();
    expect(e.reference).toMatchObject({
      cohort: "full",
      checkpointStep: 200,
      dataset: "Sentinel Garden v6",
    });
    expect(getModelsByFilter("available").map(({ slug }) => slug)).toEqual([
      "quantum-1-pilot",
      "quantum-1-6-pilot",
    ]);
  });

  it("keeps the approved aggregate counts and denominators internally consistent", () => {
    for (const split of [e.training.train, e.training.validation]) {
      expect(Object.values(split.languages).reduce((a, b) => a + b, 0)).toBe(
        split.detection,
      );
      expect(Object.values(split.decisions).reduce((a, b) => a + b, 0)).toBe(
        split.detection,
      );
    }
    const { counts, metrics } = e.generation;
    for (const arm of ["foundation", "e2"] as const) {
      expect(metrics.recall[arm]).toBeCloseTo(
        counts[arm].truePositives / e.splits.development.findings,
      );
      expect(metrics.falsePositiveRate[arm]).toBeCloseTo(
        counts[arm].falsePositives / e.splits.development.negatives,
      );
      expect(metrics.accuracy[arm]).toBeCloseTo(
        counts[arm].correct / e.splits.development.cases,
      );
    }
    expect(e.decisionScores.precision).toBe("BF16");
    expect(metrics.falsePositiveRate.e2).toBeGreaterThan(
      metrics.falsePositiveRate.foundation,
    );
  });

  it("preserves bilingual canonical routes and neutral homepage metadata", () => {
    expect(siteRoutes).toContain(sentinelPublicationPath);
    for (const locale of ["en", "de"] as const) {
      expect(metadataFor("/", locale).title).not.toContain("Sentinel");
      const metadata = metadataFor("/models/quantum-sentinel-alpha", locale);
      expect(metadata.alternates?.languages?.en).toBe(
        "https://www.rappidai-research.com/models/quantum-sentinel-alpha",
      );
      expect(metadata.alternates?.languages?.de).toBe(
        "https://www.rappidai-research.com/de/models/quantum-sentinel-alpha",
      );
      expect(metadataFor("/models/quantum-1-echelon", locale).title).toBe(
        "Quantum 1 Echelon — rappidAI Research",
      );
    }
    expect(getModelBySlug("quantum-sentinel-alpha", "de")?.statusLabel).toBe(
      "Forschungsvorschau",
    );
  });
});
