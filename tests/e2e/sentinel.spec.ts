import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

for (const locale of ["en", "de"] as const) {
  const home = locale === "en" ? "/" : "/de";
  const models = locale === "en" ? "/models" : "/de/models";
  const model = `${models}/quantum-sentinel-alpha`;
  test(`${locale}: company homepage keeps Sentinel and Echelon reachable`, async ({
    page,
    request,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    await page.goto(home);
    await expect(page.locator("h1")).toHaveText(
      locale === "en"
        ? "AI research, openly documented"
        : "KI-Forschung, offen dokumentiert",
    );
    await expect(page.locator("#introduction")).not.toContainText("Sentinel");
    await expect(page.locator("#work article")).toHaveCount(3);
    await expect(
      page.locator("main #architecture, main #capabilities, main #roadmap"),
    ).toHaveCount(0);
    await page
      .getByRole("link", {
        name: locale === "en" ? "Explore our work" : "Unsere Arbeit entdecken",
        exact: true,
      })
      .click();
    await expect(page).toHaveURL(`${home}#work`);
    await expect(page.locator("#work-title")).toBeInViewport();
    await page
      .getByRole("link", {
        name: locale === "en" ? "Explore our models" : "Modelle ansehen",
        exact: true,
      })
      .first()
      .click();
    await expect(page).toHaveURL(models);
    await expect(
      page.getByRole("row").filter({ hasText: "Quantum Sentinel Alpha" }),
    ).toContainText(
      locale === "en" ? "Research Preview" : "Forschungsvorschau",
    );
    await page
      .getByRole("link", { name: "Quantum Sentinel Alpha", exact: true })
      .first()
      .click();
    await expect(page).toHaveURL(model);
    await expect(page.locator("#foundation")).toContainText("Ornith-1.5-9B");
    await expect(page.locator("#roadmap")).toContainText("Sentinel Garden v7");
    await expect(
      page.getByRole("link", { name: /download|herunterladen/i }),
    ).toHaveCount(0);
    const hrefs = await page
      .locator('main a[href^="#"]')
      .evaluateAll((links) => links.map((link) => link.getAttribute("href")!));
    for (const href of hrefs) await expect(page.locator(href)).toHaveCount(1);
    await page
      .getByRole("link", {
        name: locale === "en" ? "All models" : "Alle Modelle",
        exact: true,
      })
      .first()
      .click();
    await expect(page.locator(".model-catalog article")).toHaveCount(4);
    await expect(page.locator(".model-catalog article").first()).toContainText(
      "Quantum Sentinel Alpha",
    );
    await expect(page.locator(".model-catalog article").nth(1)).toContainText(
      "quantum-1-echelon",
    );
    await page.locator(".model-index-featured a").click();
    await expect(page).toHaveURL(`${models}/quantum-1-echelon`);
    await expect(page.locator("h1")).toHaveText("Quantum 1 Echelon");
    for (const route of [home, models, model, `${models}/quantum-1-echelon`])
      expect((await request.get(route)).ok()).toBe(true);
    expect(errors).toEqual([]);
  });
}

for (const width of [320, 375, 414, 768, 1280]) {
  test(`Sentinel responsive layout and accessibility at ${width}px`, async ({
    page,
  }, testInfo) => {
    await page.setViewportSize({ width, height: width <= 375 ? 812 : 1000 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const route of [
      "/",
      "/de",
      "/models/quantum-sentinel-alpha",
      "/de/models/quantum-sentinel-alpha",
    ]) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator("html")).toHaveAttribute(
        "lang",
        route.startsWith("/de") ? "de" : "en",
      );
      expect(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth -
            document.documentElement.clientWidth,
        ),
      ).toBeLessThanOrEqual(0);
      await expect(page.locator("h1")).toHaveCount(1);
      const alignment = await page
        .locator("section")
        .first()
        .evaluate((hero) => {
          const title = hero.querySelector("h1")!;
          const actions = hero.querySelector("a[href]")!;
          const facts = hero.querySelector("dl.facts")!;
          return {
            textAlign: getComputedStyle(title).textAlign,
            titleX: title.getBoundingClientRect().left,
            factsX: facts?.getBoundingClientRect().left,
            actionX: actions.getBoundingClientRect().left,
          };
        });
      expect(["left", "start"]).toContain(alignment.textAlign);
      if (route.includes("quantum-sentinel-alpha")) {
        expect(Math.abs(alignment.titleX - alignment.factsX!)).toBeLessThan(1);
        expect(Math.abs(alignment.titleX - alignment.actionX)).toBeLessThan(1);
      } else {
        await expect(page.locator("#work article")).toHaveCount(3);
        expect(
          await page
            .locator("#introduction")
            .evaluate((hero) => hero.getAnimations({ subtree: true }).length),
        ).toBe(0);
      }
      const violations = (
        await new AxeBuilder({ page }).analyze()
      ).violations.filter(({ impact }) =>
        ["serious", "critical"].includes(impact ?? ""),
      );
      expect(violations, `${route} at ${width}px`).toEqual([]);
      if (process.env.SENTINEL_QA_SCREENSHOTS)
        await page.screenshot({
          path: testInfo.outputPath(
            `${route.replaceAll("/", "-") || "home"}-${width}.png`,
          ),
          fullPage: true,
        });
    }
  });
}

for (const locale of ["en", "de"] as const) {
  test(`${locale}: publication and model page agree on the evidence suite`, async ({
    page,
    request,
  }) => {
    const prefix = locale === "de" ? "/de" : "";
    const evidence = await request.get(
      "/research/quantum-sentinel-alpha/evidence.v1.json",
    );
    expect(evidence.ok()).toBe(true);
    const data = await evidence.json();
    expect(data.reference.checkpointStep).toBe(200);
    const recall = new Intl.NumberFormat(locale, {
      style: "percent",
      maximumFractionDigits: 1,
    }).format(data.generation.metrics.recall.e2);
    const falsePositive = new Intl.NumberFormat(locale, {
      style: "percent",
      maximumFractionDigits: 1,
    }).format(data.generation.metrics.falsePositiveRate.e2);
    await page.goto(`${prefix}/models/quantum-sentinel-alpha`);
    await expect(page.locator("#performance")).toContainText(recall);
    await expect(page.locator("#performance")).toContainText(falsePositive);
    await page
      .getByRole("link", {
        name:
          locale === "en" ? "Read the research note" : "Forschungsnotiz lesen",
      })
      .click();
    await expect(page.locator("#generation")).toContainText(recall);
    await expect(page.locator("#generation")).toContainText(falsePositive);
    await expect(page.locator("#progression figure")).toHaveCount(1);
    expect(
      (await new AxeBuilder({ page }).analyze()).violations.filter(
        ({ impact }) => ["serious", "critical"].includes(impact ?? ""),
      ),
    ).toEqual([]);
  });
}
