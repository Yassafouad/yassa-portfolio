import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { Reviews } from "@/components/sections/Reviews";
import { Footer } from "@/components/layout/Footer";
import { ContactCta } from "@/components/sections/ContactCta";
import { reviews, upwork } from "@/content/reviews";

const PROFILE = "https://www.upwork.com/freelancers/~01b7b68a8df0b6485b";

test("upwork stats are the real profile numbers", () => {
  expect(upwork).toEqual({ url: PROFILE, rating: 4.9, reviewCount: 11, jobSuccess: 100, jobs: 13 });
});

test("only five-star reviews of development work, quoted verbatim", () => {
  expect(reviews.map((r) => r.project)).toEqual([
    "DomainDrip app cleanup",
    "Landing page",
    "Core UX improvements",
    "Diriyah Run (browser game)",
  ]);
  expect(reviews[0].quote).toBe(
    "Yassa delivered above and beyond expectations. He cleaned up a messy codebase, standardized the setup, and deployed a polished, production-ready app with clear communication throughout.",
  );
  expect(reviews[2].quote).toBe("On-time, great communication");
  reviews.forEach((r) => expect(r.rating).toBe(5));
  expect(JSON.stringify(reviews)).not.toMatch(/Arabic|Self Tape|PDF/);
});

test("reviews section shows rating, stats, quotes and a safe profile link", () => {
  render(<Reviews />);
  const section = screen.getByRole("region", { name: "What clients say on Upwork" });
  expect(within(section).getByRole("img", { name: "Rated 4.9 out of 5" })).toBeInTheDocument();
  expect(section).toHaveTextContent("100% Job Success");
  expect(section).toHaveTextContent("11 reviews");
  expect(section).toHaveTextContent("13 jobs");
  const quotes = section.querySelectorAll("blockquote");
  expect(quotes).toHaveLength(4);
  expect(quotes[1]).toHaveTextContent(reviews[1].quote);
  const link = within(section).getByRole("link", { name: "See my Upwork profile" });
  expect(link).toHaveAttribute("href", PROFILE);
  expect(link).toHaveAttribute("rel", "noopener noreferrer");
});

test("footer and contact link to Upwork", () => {
  render(<Footer />);
  expect(screen.getByRole("link", { name: "Upwork" })).toHaveAttribute("href", PROFILE);
});

test("contact offers Upwork as an option", () => {
  render(<ContactCta />);
  expect(screen.getByRole("link", { name: /Upwork/ })).toHaveAttribute("href", PROFILE);
});
