import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { Hero } from "@/components/sections/Hero";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { site } from "@/content/site";

test("headline reads as one full sentence for assistive tech", () => {
  render(<Hero />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveAccessibleName(
    "I build web apps, desktop apps, online stores and 3D experiences that businesses run on.",
  );
});

test("rotating words are all rendered (CSS cycles them)", () => {
  const { container } = render(<Hero />);
  const words = [...container.querySelectorAll("[data-rotator] > span")].map((s) => s.textContent);
  expect(words).toEqual(site.buildWords);
});

test("no giant name block any more; name shown once as a small label", () => {
  const { container } = render(<Hero />);
  expect(container.querySelector(".hero-name")).toBeNull();
  expect(screen.getByText("Yassa Fouad, full-stack developer in Cairo")).toBeInTheDocument();
});

test("CTAs, availability and portrait", () => {
  render(<Hero />);
  expect(screen.getByText("Available for new projects")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Start a project" })).toHaveAttribute("href", site.whatsapp);
  expect(screen.getByRole("link", { name: "See my work" })).toHaveAttribute("href", "#work");
  const img = screen.getByRole("img", { name: "Portrait of Yassa Fouad" });
  expect(img).toHaveAttribute("src", "/images/yassa.webp");
  expect(img).toHaveAttribute("loading", "eager");
});

test("showcase chips link to their case studies", () => {
  render(<Hero />);
  const list = screen.getByRole("list", { name: "Featured projects" });
  const links = within(list).getAllByRole("link");
  expect(links.map((a) => a.getAttribute("href"))).toEqual([
    "/work/eg-tech",
    "/work/neocity",
    "/work/saudi-travel-campaigns",
  ]);
  expect(within(list).getByText("Running in a real shop")).toBeInTheDocument();
});

test("proof strip lists the 4 facts", () => {
  render(<ProofStrip />);
  const items = within(screen.getByRole("list", { name: "Highlights" })).getAllByRole("listitem");
  expect(items.map((li) => li.textContent)).toEqual([...site.proof]);
});
