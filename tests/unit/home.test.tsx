import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import Home from "@/app/page";
import { About } from "@/components/sections/About";
import { ContactCta } from "@/components/sections/ContactCta";
import { Lab } from "@/components/sections/Lab";
import { timeline } from "@/content/timeline";

test("home renders sections in order", () => {
  const { container } = render(<Home />);
  const ids = [...container.querySelectorAll("section[id]")].map((s) => s.id);
  expect(ids).toEqual(["work", "client-work", "services", "process", "lab", "about", "reviews", "contact"]);
});

test("about: timeline verbatim and CV link", () => {
  render(<About />);
  const items = within(screen.getByRole("list", { name: "Community & teaching" })).getAllByRole("listitem");
  expect(items).toHaveLength(6);
  timeline.forEach((t, i) => {
    expect(items[i]).toHaveTextContent(t.role);
    expect(items[i]).toHaveTextContent(t.org);
    expect(items[i]).toHaveTextContent(t.period);
  });
  expect(screen.getByRole("link", { name: "Download CV" })).toHaveAttribute("href", "/cv.pdf");
});

test("lab lists the 4 experiments; live ones link out safely", () => {
  render(<Lab />);
  const items = screen.getAllByRole("article");
  expect(items).toHaveLength(4);
  const open = screen.getByRole("link", { name: "Open Admin Dashboard" });
  expect(open).toHaveAttribute("href", "https://dashboard-lake-alpha-60.vercel.app");
  expect(open).toHaveAttribute("rel", "noopener noreferrer");
});

test("contact CTA", () => {
  render(<ContactCta />);
  expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Let's build something.");
  const brief = screen.getByRole("list", { name: "What to send me" });
  expect(within(brief).getAllByRole("listitem").map((li) => li.textContent)).toEqual([
    "What you're building",
    "Who it's for",
    "When you need it",
  ]);
  const wa = screen.getByRole("link", { name: /WhatsApp/ });
  expect(wa).toHaveAttribute("href", "https://wa.me/201203160430");
  expect(wa).toHaveAttribute("rel", "noopener noreferrer");
  expect(screen.getByRole("link", { name: /yassayassa16@gmail\.com/ })).toHaveAttribute(
    "href",
    "mailto:yassayassa16@gmail.com",
  );
  // Social profiles live in the footer, right below; no duplicates here.
  expect(screen.queryByRole("link", { name: /LinkedIn|GitHub/ })).toBeNull();
});
