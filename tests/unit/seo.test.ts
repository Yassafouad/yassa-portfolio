import { expect, test } from "vitest";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import { metadata } from "@/app/layout";
import { getAllSlugs, getProjects } from "@/lib/projects";
import { siteUrl } from "@/lib/url";

test("sitemap has home + every page slug, no lab", () => {
  const urls = sitemap().map((e) => e.url);
  expect(urls).toContain(`${siteUrl()}/`);
  for (const s of getAllSlugs()) expect(urls).toContain(`${siteUrl()}/work/${s}`);
  for (const p of getProjects("lab")) expect(urls).not.toContain(`${siteUrl()}/work/${p.slug}`);
  expect(urls).toHaveLength(getAllSlugs().length + 1);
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
