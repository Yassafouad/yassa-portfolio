import { render, screen, within } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { Footer } from "@/components/layout/Footer";
import { Services } from "@/components/sections/Services";
import { ContactCta } from "@/components/sections/ContactCta";
import { Hero } from "@/components/sections/Hero";
import { SelectedWork } from "@/components/sections/SelectedWork";

/** Every icon is decorative: it sits next to visible text. */
function expectDecorativeIcons(root: HTMLElement, min: number) {
  const svgs = root.querySelectorAll("svg");
  expect(svgs.length).toBeGreaterThanOrEqual(min);
  svgs.forEach((svg) => expect(svg).toHaveAttribute("aria-hidden", "true"));
}

describe("Footer", () => {
  test("has three link groups", () => {
    render(<Footer />);
    const nav = screen.getByRole("navigation", { name: "Footer" });
    for (const h of ["Explore", "Case studies", "Connect"]) {
      expect(within(nav).getByRole("heading", { name: h })).toBeInTheDocument();
    }
  });

  test("explore links point at home sections", () => {
    render(<Footer />);
    const nav = screen.getByRole("navigation", { name: "Footer" });
    for (const [name, href] of [
      ["Work", "/#work"],
      ["Services", "/#services"],
      ["Lab", "/#lab"],
      ["About", "/#about"],
      ["Contact", "/#contact"],
    ]) {
      expect(within(nav).getByRole("link", { name })).toHaveAttribute("href", href);
    }
  });

  test("case study links", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: "EG TECH" })).toHaveAttribute("href", "/work/eg-tech");
    expect(screen.getByRole("link", { name: "MG Cyberster Atelier" })).toHaveAttribute("href", "/work/mg-cyberster");
  });

  test("connect links with icons, safe external links", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", "https://github.com/Yassafouad");
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", "https://linkedin.com/in/yassa-fouad");
    expect(screen.getByRole("link", { name: "WhatsApp" })).toHaveAttribute("href", "https://wa.me/201203160430");
    expect(screen.getByRole("link", { name: "Email" })).toHaveAttribute("href", "mailto:yassayassa16@gmail.com");
    expect(screen.getByRole("link", { name: "Download CV" })).toHaveAttribute("href", "/cv.pdf");
    for (const a of screen.getAllByRole("link").filter((l) => l.getAttribute("href")?.startsWith("http"))) {
      expect(a).toHaveAttribute("rel", "noopener noreferrer");
    }
  });

  test("back to top and copyright", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: "Back to top" })).toHaveAttribute("href", "#top");
    expect(screen.getByText(/© 2026 Yassa Fouad/)).toBeInTheDocument();
  });

  test("icons are decorative", () => {
    const { container } = render(<Footer />);
    expectDecorativeIcons(container, 6);
  });
});

test("each service has an icon", () => {
  const { container } = render(<Services />);
  const rows = within(screen.getByRole("tabpanel")).getAllByRole("listitem");
  for (const row of rows) expect(row.querySelector("svg")).not.toBeNull();
  expectDecorativeIcons(container, rows.length);
});

test("contact block links carry icons", () => {
  const { container } = render(<ContactCta />);
  expectDecorativeIcons(container, 3);
});

test("hero showcase chips carry icons", () => {
  render(<Hero />);
  const list = screen.getByRole("list", { name: "Featured projects" });
  expectDecorativeIcons(list, 3);
});

test("project platforms are shown with icons", () => {
  render(<SelectedWork />);
  const first = screen.getAllByRole("article")[0];
  expect(within(first).getByText("Desktop").closest("span")?.querySelector("svg")).not.toBeNull();
});
