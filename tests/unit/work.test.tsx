import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { ClientWork } from "@/components/sections/ClientWork";
import { ProjectImage } from "@/components/project/ProjectImage";

test("selected work: 6 case studies in order, linked, with platforms and stack", () => {
  const { container } = render(<SelectedWork />);
  expect(container.querySelector("section#work")).not.toBeNull();
  const articles = screen.getAllByRole("article");
  expect(articles).toHaveLength(6);
  const titles = articles.map((a) => within(a).getByRole("heading", { level: 3 }).textContent);
  expect(titles).toEqual(["EG TECH", "Hajz", "Tabaq", "Parallax Commerce", "NeoCity", "MG Cyberster Atelier"]);
  const first = articles[0];
  expect(within(first).getByRole("link", { name: /Read the EG TECH case study/ })).toHaveAttribute(
    "href",
    "/work/eg-tech",
  );
  expect(within(first).getByText("Desktop")).toBeInTheDocument();
  for (const s of ["Electron", "React", "TypeScript", "SQLite"]) {
    expect(within(first).getByText(s)).toBeInTheDocument();
  }
  expect(within(first).queryByText("Vite")).toBeNull(); // only first 4 stack items
});

test("client work shows client names and links to the case study", () => {
  const { container } = render(<ClientWork />);
  expect(container.querySelector("section#client-work")).not.toBeNull();
  expect(screen.getByText("MyHotels.SA & ATTC")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /Read the case study/ })).toHaveAttribute(
    "href",
    "/work/saudi-travel-campaigns",
  );
});

test("ProjectImage without src shows a titled placeholder", () => {
  render(<ProjectImage alt="EG TECH screenshot" title="EG TECH" />);
  const ph = screen.getByRole("img", { name: "EG TECH screenshot" });
  expect(ph.tagName).toBe("DIV");
  expect(ph).toHaveTextContent("EG TECH");
});

test("ProjectImage falls back to the placeholder when the image fails", () => {
  render(<ProjectImage src="/missing.webp" alt="NeoCity screenshot" title="NeoCity" />);
  fireEvent.error(screen.getByRole("img", { name: "NeoCity screenshot" }));
  const ph = screen.getByRole("img", { name: "NeoCity screenshot" });
  expect(ph.tagName).toBe("DIV");
  expect(ph).toHaveTextContent("NeoCity");
});
