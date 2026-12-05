import { describe, expect, test } from "vitest";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { timeline } from "@/content/timeline";
import { clientLabel, getAllSlugs, getProject, getProjects } from "@/lib/projects";

describe("content rules", () => {
  test("no_chemistry: nothing anywhere mentions chemistry", () => {
    const all = JSON.stringify({ projects: getProjects(), site, services, timeline });
    expect(all).not.toMatch(/chemistry/i);
  });

  test("unique_slugs", () => {
    const slugs = getProjects().map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  test("featured_order", () => {
    expect(getProjects("case-study").map((p) => p.slug)).toEqual([
      "eg-tech",
      "hajz",
      "tabaq",
      "dalil",
      "parallax-commerce",
      "neocity",
      "mg-cyberster",
    ]);
  });

  test("proof_verbatim", () => {
    expect(site.proof).toEqual([
      "10+ shipped projects",
      "2 Saudi travel brands served",
      "4 years teaching & leading dev communities",
      "Speaker — Cairo Dev Summit 2024",
    ]);
  });

  test("client_label respects showClientNames", () => {
    const p = getProject("saudi-travel-campaigns")!;
    expect(clientLabel(p, true)).toBe("MyHotels.SA & ATTC");
    expect(clientLabel(p, false)).toBe("Saudi travel agency");
    expect(clientLabel(p)).toBe(site.showClientNames ? "MyHotels.SA & ATTC" : "Saudi travel agency");
  });

  test("get_unknown returns undefined", () => {
    expect(getProject("nope")).toBeUndefined();
  });

  test("slugs_exclude_lab", () => {
    const lab = getProjects("lab").map((p) => p.slug);
    expect(lab.length).toBeGreaterThan(0);
    for (const s of lab) expect(getAllSlugs()).not.toContain(s);
    expect(getAllSlugs()).toContain("saudi-travel-campaigns");
    expect(getAllSlugs()).toContain("diriyah-run");
  });

  test("contact details", () => {
    expect(site.whatsapp).toBe("https://wa.me/201507074279");
    expect(site.email).toBe("yassayassa16@gmail.com");
  });
});
