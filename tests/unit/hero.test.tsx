import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { Hero } from "@/components/sections/Hero";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { site } from "@/content/site";

test("hero copy, CTAs and portrait", () => {
  render(<Hero />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "I build fast, reliable products for the web, desktop and 3D.",
  );
  expect(
    screen.getByText(
      "Full-stack developer in Cairo, working with startups, agencies and businesses across the GCC and beyond.",
    ),
  ).toBeInTheDocument();
  expect(screen.getByText("Available for new projects")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Start a project" })).toHaveAttribute("href", site.whatsapp);
  expect(screen.getByRole("link", { name: "See my work" })).toHaveAttribute("href", "#work");
  const img = screen.getByRole("img", { name: "Portrait of Yassa Fouad" });
  expect(img).toHaveAttribute("src", "/images/yassa.webp");
  expect(img).toHaveAttribute("loading", "eager");
});

test("proof strip lists the 4 facts", () => {
  render(<ProofStrip />);
  const items = within(screen.getByRole("list", { name: "Highlights" })).getAllByRole("listitem");
  expect(items.map((li) => li.textContent)).toEqual([...site.proof]);
});
