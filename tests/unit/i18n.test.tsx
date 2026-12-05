import { render, screen, within } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { projects } from "@/content/projects";
import { processAr, projectsAr, servicesAr, timelineAr } from "@/content/ar";
import { processSteps, services } from "@/content/services";
import { timeline } from "@/content/timeline";
import { localeHref, switchLocalePath } from "@/i18n/config";
import { formatMonth } from "@/i18n/ui";
import { getNextProject, getProject } from "@/lib/projects";
import { HomePage } from "@/components/pages/HomePage";
import { CaseStudy } from "@/components/project/CaseStudy";

const arabic = /[؀-ۿ]/;

describe("Arabic content is complete", () => {
  test.each(projects.map((p) => [p.slug, p] as const))("%s", (slug, en) => {
    const ar = projectsAr[slug];
    expect(ar, `no Arabic text for ${slug}`).toBeDefined();
    expect(ar.summary).toMatch(arabic);
    for (const key of ["problem", "solution", "note"] as const) {
      if (en[key]) expect(ar[key], `${slug}.${key}`).toMatch(arabic);
    }
    if (en.highlights) expect(ar.highlights).toHaveLength(en.highlights.length);
    if (en.demo) expect(ar.demo).toHaveLength(en.demo.length);
  });

  test("services, process and timeline line up with English", () => {
    expect(servicesAr).toHaveLength(services.length);
    expect(processAr).toHaveLength(processSteps.length);
    expect(timelineAr).toHaveLength(timeline.length);
  });
});

describe("URLs", () => {
  test("English keeps its URLs; Arabic lives under /ar", () => {
    expect(localeHref("en", "/work/hajz")).toBe("/work/hajz");
    expect(localeHref("ar", "/")).toBe("/ar");
    expect(localeHref("ar", "/#work")).toBe("/ar#work");
    expect(localeHref("ar", "/work/hajz")).toBe("/ar/work/hajz");
  });

  test("the switch points to the same page in the other language", () => {
    expect(switchLocalePath("/")).toEqual({ locale: "ar", href: "/ar" });
    expect(switchLocalePath("/work/tabaq")).toEqual({ locale: "ar", href: "/ar/work/tabaq" });
    expect(switchLocalePath("/ar")).toEqual({ locale: "en", href: "/" });
    expect(switchLocalePath("/ar/work/tabaq")).toEqual({ locale: "en", href: "/work/tabaq" });
  });

  test("Arabic month names", () => {
    expect(formatMonth("ar", "Sep 2025")).toBe("سبتمبر 2025");
    expect(formatMonth("en", "Sep 2025")).toBe("Sep 2025");
  });
});

describe("Arabic pages", () => {
  test("home: Arabic sections and links that stay under /ar", () => {
    render(<HomePage locale="ar" />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveAccessibleName(/^أبني /);
    expect(screen.getByRole("heading", { name: "أعمال مختارة" })).toBeInTheDocument();
    const caseLinks = screen.getAllByRole("link", { name: /^اقرأ دراسة حالة/ });
    expect(caseLinks.length).toBeGreaterThan(0);
    for (const a of caseLinks) expect(a.getAttribute("href")).toMatch(/^\/ar\/work\//);
    // Client quotes stay in the words the clients wrote.
    const quote = document.querySelector("blockquote");
    expect(quote).toHaveAttribute("lang", "en");
  });

  test("case study: Arabic headings, demo steps and next link", () => {
    render(<CaseStudy project={getProject("hajz", "ar")!} next={getNextProject("hajz", "ar")} locale="ar" />);
    expect(screen.getByRole("heading", { name: "المشكلة" })).toBeInTheDocument();
    const steps = within(screen.getByRole("list", { name: "جرّب النسخة التجريبية" })).getAllByRole("listitem");
    expect(steps.map((li) => li.textContent)).toEqual(projectsAr.hajz.demo);
    expect(screen.getByRole("link", { name: /^المشروع التالي/ })).toHaveAttribute("href", "/ar/work/tabaq");
  });
});
