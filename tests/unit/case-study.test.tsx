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
  expect(screen.getByRole("link", { name: /Next project: Hajz/ })).toHaveAttribute(
    "href",
    "/work/hajz",
  );
});

test("next link wraps from the last page to the first", () => {
  renderSlug("diriyah-run");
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

test("the Upwork game has a case study that says what the client received", () => {
  renderSlug("diriyah-run");
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Diriyah Run");
  expect(screen.getByText("Upwork client")).toBeInTheDocument();
  expect(screen.getByText(getProject("diriyah-run")!.note!)).toBeInTheDocument();
});

test("a product with a live demo lists how to try it", () => {
  const p = getProject("hajz")!;
  renderSlug("hajz");
  const steps = within(screen.getByRole("list", { name: "Try the demo" })).getAllByRole("listitem");
  expect(steps.map((li) => li.textContent)).toEqual(p.demo);
  expect(screen.getByRole("link", { name: "Open the live demo" })).toHaveAttribute("href", p.live);
});

test("a case study without demo steps shows no demo section", () => {
  renderSlug("neocity");
  expect(screen.queryByRole("list", { name: "Try the demo" })).not.toBeInTheDocument();
});

test("eg-tech has a screen recording with a poster, loaded only on play", () => {
  const { container } = renderSlug("eg-tech");
  expect(screen.getByRole("heading", { name: "See it running" })).toBeInTheDocument();
  const video = container.querySelector("video")!;
  expect(video).toHaveAttribute("poster", "/videos/eg-tech-demo-poster.webp");
  expect(video).toHaveAttribute("preload", "none");
  expect(video.querySelector("source")).toHaveAttribute("src", "/videos/eg-tech-demo.mp4");
});

test("a case study without a recording shows no video", () => {
  const { container } = renderSlug("hajz");
  expect(container.querySelector("video")).toBeNull();
});
