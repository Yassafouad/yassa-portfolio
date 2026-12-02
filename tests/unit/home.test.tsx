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
  expect(ids).toEqual(["work", "client-work", "services", "process", "lab", "about", "contact"]);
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

test("lab lists the 5 experiments; live ones link out safely", () => {
  render(<Lab />);
  const items = screen.getAllByRole("article");
  expect(items).toHaveLength(5);
  const play = screen.getByRole("link", { name: "Play Desert Runner" });
  expect(play).toHaveAttribute("href", "https://camel-game-one.vercel.app");
  expect(play).toHaveAttribute("rel", "noopener noreferrer");
});

test("contact CTA", () => {
  render(<ContactCta />);
  expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Let's build something.");
  expect(screen.getByRole("link", { name: "yassayassa16@gmail.com" })).toHaveAttribute(
    "href",
    "mailto:yassayassa16@gmail.com",
  );
});
