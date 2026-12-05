/**
 * Client reviews from Upwork, quoted word for word. Only five-star reviews of
 * development work. Upwork truncates long reviews; quotes end at the last
 * complete sentence shown.
 */
export const upwork = {
  url: "https://www.upwork.com/freelancers/~01b7b68a8df0b6485b",
  rating: 4.9,
  reviewCount: 11,
  jobSuccess: 100,
  jobs: 13,
} as const;

export interface Review {
  quote: string;
  project: string;
  /** What the job involved, from the job's listed skills. */
  context: string;
  rating: 5;
  date: string;
}

export const reviews: Review[] = [
  {
    quote:
      "Yassa delivered above and beyond expectations. He cleaned up a messy codebase, standardized the setup, and deployed a polished, production-ready app with clear communication throughout.",
    project: "DomainDrip app cleanup",
    context: "React, Tailwind CSS",
    rating: 5,
    date: "Sep 2025",
  },
  {
    quote:
      "It was a pleasure working with Yassa. He delivered excellent work ahead of schedule, maintained clear and friendly communication, and showed great skill and attention to detail. Highly recommended!",
    project: "Landing page",
    context: "Tailwind CSS landing page",
    rating: 5,
    date: "Jul 2025",
  },
  {
    quote: "On-time, great communication",
    project: "Core UX improvements",
    context: "Next.js, Supabase, Vercel AI SDK",
    rating: 5,
    date: "Oct 2025",
  },
  {
    quote: "It was a pleasure working with Yassa. He was a professional, understanding and very helpful.",
    project: "Diriyah Run (browser game)",
    context: "HTML, CSS, JavaScript",
    rating: 5,
    date: "Jul 2025",
  },
];
