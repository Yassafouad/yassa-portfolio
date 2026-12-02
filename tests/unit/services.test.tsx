import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { services } from "@/content/services";

const titlesFor = (aud: string) =>
  services.filter((s) => s.audiences.includes(aud as never)).map((s) => s.title);

const shownTitles = () =>
  within(screen.getByRole("tabpanel"))
    .getAllByRole("heading", { level: 3 })
    .map((h) => h.textContent);

test("defaults to clients and filters by audience", async () => {
  const { container } = render(<Services />);
  expect(container.querySelector("section#services")).not.toBeNull();
  expect(screen.getByRole("tab", { name: "For clients" })).toHaveAttribute("aria-selected", "true");
  expect(shownTitles()).toEqual(titlesFor("clients"));

  await userEvent.click(screen.getByRole("tab", { name: "For companies" }));
  expect(shownTitles()).toEqual(titlesFor("companies"));
});

test("arrow keys move between tabs", async () => {
  render(<Services />);
  const user = userEvent.setup();
  screen.getByRole("tab", { name: "For clients" }).focus();
  await user.keyboard("{ArrowRight}");
  const companies = screen.getByRole("tab", { name: "For companies" });
  expect(companies).toHaveAttribute("aria-selected", "true");
  expect(companies).toHaveFocus();
  await user.keyboard("{ArrowLeft}{ArrowLeft}");
  expect(screen.getByRole("tab", { name: "For partners" })).toHaveAttribute("aria-selected", "true");
});

test("process lists 4 steps in order", () => {
  render(<Process />);
  const steps = within(screen.getByRole("list", { name: "How we work together" }))
    .getAllByRole("heading", { level: 3 })
    .map((h) => h.textContent);
  expect(steps).toEqual(["Discover", "Design", "Build", "Launch & support"]);
});
