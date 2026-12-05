import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

afterEach(() => cleanup());

// next/font only works inside the Next compiler.
vi.mock("next/font/google", () => {
  const font = (opts: { variable?: string }) => ({
    variable: opts?.variable ?? "",
    className: "font",
    style: { fontFamily: "test" },
  });
  return { Bricolage_Grotesque: font, Instrument_Sans: font, IBM_Plex_Sans_Arabic: font };
});

// next/image renders a plain <img> in tests.
vi.mock("next/image", async () => {
  const React = await import("react");
  return {
    default: ({ priority, fill, ...props }: Record<string, unknown>) =>
      React.createElement("img", {
        ...props,
        loading: priority ? "eager" : "lazy",
        "data-fill": fill ? "true" : undefined,
      }),
  };
});
