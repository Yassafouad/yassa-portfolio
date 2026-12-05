import { expect, test } from "vitest";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import { metadata } from "@/app/(en)/layout";
import { metadata as arMetadata } from "@/app/(ar)/ar/layout";
import { getAllSlugs, getProjects } from "@/lib/projects";
import { siteUrl } from "@/lib/url";
import { workMetadata } from "@/components/pages/WorkPage";

test("sitemap has home + every page slug in both languages, no lab", () => {
  const entries = sitemap();
  const urls = entries.map((e) => e.url);
  expect(urls).toContain(`${siteUrl()}/`);
  expect(urls).toContain(`${siteUrl()}/ar`);
  for (const s of getAllSlugs()) {
    expect(urls).toContain(`${siteUrl()}/work/${s}`);
    expect(urls).toContain(`${siteUrl()}/ar/work/${s}`);
  }
  for (const p of getProjects("lab")) expect(urls).not.toContain(`${siteUrl()}/work/${p.slug}`);
  expect(urls).toHaveLength((getAllSlugs().length + 1) * 2);
  const home = entries.find((e) => e.url === `${siteUrl()}/`);
  expect(home?.alternates?.languages).toEqual({ en: `${siteUrl()}/`, ar: `${siteUrl()}/ar` });
});

test("robots allows all and points to the sitemap", () => {
  const r = robots();
  expect(r.rules).toMatchObject({ userAgent: "*", allow: "/" });
  expect(r.sitemap).toBe(`${siteUrl()}/sitemap.xml`);
});

test("default metadata", () => {
  expect(metadata.title).toEqual({
    default: "Yassa Fouad — Full-Stack Developer",
    template: "%s — Yassa Fouad",
  });
  expect(typeof metadata.description).toBe("string");
  expect(String(metadata.description).length).toBeGreaterThan(50);
});

test("Arabic metadata is in Arabic", () => {
  expect(arMetadata.title).toEqual({ default: "يسى فؤاد — مطوّر Full-Stack", template: "%s — يسى فؤاد" });
});

test("every page links the share image", () => {
  const image = expect.objectContaining({ url: "/opengraph-image", width: 1200, height: 630 });
  for (const m of [metadata, arMetadata, workMetadata("hajz", "en"), workMetadata("hajz", "ar")]) {
    expect((m.openGraph as { images?: unknown[] })?.images).toEqual([image]);
  }
  expect((metadata.twitter as { images?: unknown[] })?.images).toEqual(["/opengraph-image"]);
});
