import { describe, it, expect } from "vitest";
import { caseStudies } from "../lib/case-studies";
import { careerEntries, coreStack, domains } from "../lib/experience";
import { locationSlugs } from "../lib/locations";

describe("experience", () => {
  it("has at least one career entry", () => {
    expect(careerEntries.length).toBeGreaterThan(0);
  });

  it("entries are sorted newest first", () => {
    for (let i = 1; i < careerEntries.length; i++) {
      expect(careerEntries[i - 1].startYear).toBeGreaterThanOrEqual(
        careerEntries[i].startYear
      );
    }
  });

  it("each entry has required fields", () => {
    for (const entry of careerEntries) {
      expect(entry.description).toBeTruthy();
      expect(entry.role).toBeTruthy();
      expect(entry.startYear).toBeGreaterThanOrEqual(2000);
      expect(entry.technologies.length).toBeGreaterThan(0);
      expect(entry.location).toBeTruthy();
    }
  });

  it("dates are valid (startYear < endYear or endYear is null)", () => {
    for (const entry of careerEntries) {
      if (entry.endYear !== null) {
        expect(entry.endYear).toBeGreaterThan(entry.startYear);
      }
    }
  });

  it("locationSlug values reference valid slugs from locations.ts", () => {
    for (const entry of careerEntries) {
      if (entry.locationSlug) {
        expect(locationSlugs).toContain(entry.locationSlug);
      }
    }
  });

  // Value: protects=the job where he built the $200M+ warehouse system says so and links the study, at every size;
  //   fails_when=the claim moves back to the highlights (hidden on older jobs), the slug stops matching a study, or the figure
  //   leaves the study; why_new=the claim sat in highlights the page never showed (buyer review, 2027-01-01); seam=none;
  //   no_claim=the figure itself, which Jason confirmed
  it("names the warehouse system in the 2018 job's summary and links its case study", () => {
    for (const entry of careerEntries) {
      if (entry.caseStudy) expect(caseStudies[entry.caseStudy], entry.description).toBeDefined();
    }
    const job = careerEntries.find((entry) => entry.startYear === 2018)!;
    expect(job.summary).toMatch(/^Built a warehouse management system that handles \$200M\+ a year/);
    expect(job.caseStudy).toBe("pharma-wms");
    expect(caseStudies["pharma-wms"].results.join()).toContain("$200M+");
  });

  it("core stack stays short enough to read as a choice", () => {
    expect(coreStack.length).toBeGreaterThan(0);
    expect(coreStack.length).toBeLessThanOrEqual(10);
  });

  it("domains array is non-empty", () => {
    expect(domains.length).toBeGreaterThan(0);
  });
});
