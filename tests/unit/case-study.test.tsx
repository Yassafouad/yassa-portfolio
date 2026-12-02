import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { CaseStudy } from "@/components/project/CaseStudy";
import { getNextProject, getProject } from "@/lib/projects";

function renderSlug(slug: string) {
  const project = getProject(slug)!;
  return render(<CaseStudy project={project} next={getNextProject(slug)} />);
}

test("eg-tech: story, highlights, stack and next link", () => {
  const p = getProject("eg-tech")!;
  renderSlug("eg-tech");
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("EG TECH");
  expect(screen.getByText(p.problem!)).toBeInTheDocument();
  expect(screen.getByText(p.solution!)).toBeInTheDocument();
  const hl = within(screen.getByRole("list", { name: "Highlights" })).getAllByRole("listitem");
  expect(hl.map((li) => li.textContent)).toEqual(p.highlights);
  const stack = within(screen.getByRole("list", { name: "Built with" })).getAllByRole("listitem");
  expect(stack.map((li) => li.textContent)).toEqual(p.stack);
  expect(screen.getByRole("link", { name: /Next project: Parallax Commerce/ })).toHaveAttribute(
    "href",
    "/work/parallax-commerce",
  );
});

test("next link wraps from the last page to the first", () => {
  renderSlug("saudi-travel-campaigns");
  expect(screen.getByRole("link", { name: /Next project: EG TECH/ })).toHaveAttribute("href", "/work/eg-tech");
});

test("neocity shows its disclaimer", () => {
  renderSlug("neocity");
  expect(screen.getByText(getProject("neocity")!.note!)).toBeInTheDocument();
});

test("client case study shows the client and a live link", () => {
  renderSlug("saudi-travel-campaigns");
  expect(screen.getByText("MyHotels.SA & ATTC")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "View live" })).toHaveAttribute("href", "https://taashira.vercel.app");
});
