import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { fontVariables } from "@/app/fonts";

test("toolchain renders JSX", () => {
  render(<p>hi</p>);
  expect(screen.getByText("hi")).toBeInTheDocument();
});

test("exposes the three font variables", () => {
  expect(fontVariables.split(" ")).toHaveLength(3);
});
