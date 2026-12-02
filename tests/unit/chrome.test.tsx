import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test } from "vitest";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";

describe("Nav", () => {
  test("has section links and a Hire me button", () => {
    render(<Nav />);
    const nav = screen.getByRole("navigation", { name: "Main" });
    const expected: [string, string][] = [
      ["Work", "/#work"],
      ["Services", "/#services"],
      ["About", "/#about"],
      ["Contact", "/#contact"],
    ];
    for (const [name, href] of expected) {
      expect(within(nav).getAllByRole("link", { name })[0]).toHaveAttribute("href", href);
    }
    expect(within(nav).getAllByRole("link", { name: "Hire me" })[0]).toHaveAttribute(
      "href",
      "https://wa.me/201203160430",
    );
  });

  test("tab order: logo, then the 4 links, then Hire me", async () => {
    render(<Nav />);
    const user = userEvent.setup();
    const order = ["Yassa Fouad, home", "Work", "Services", "About", "Contact", "Hire me"];
    for (const name of order) {
      await user.tab();
      expect(document.activeElement).toHaveAccessibleName(name);
    }
  });
});

test("WhatsApp button", () => {
  render(<WhatsAppFab />);
  const fab = screen.getByRole("link", { name: "Chat on WhatsApp" });
  expect(fab).toHaveAttribute("href", "https://wa.me/201203160430");
});

test("footer external links are safe", () => {
  render(<Footer />);
  const external = screen
    .getAllByRole("link")
    .filter((a) => a.getAttribute("href")?.startsWith("http"));
  expect(external.length).toBeGreaterThanOrEqual(3);
  for (const a of external) {
    expect(a).toHaveAttribute("target", "_blank");
    expect(a).toHaveAttribute("rel", "noopener noreferrer");
  }
});
