import { expect, test, vi } from "vitest";
import { Lofasz, LofaszSize } from "../src/index";

test("Lofasz defaults to BIG when no size is provided", () => {
  expect(new Lofasz().getSize()).toBe(LofaszSize.BIG);
});

test("Lofasz uses the size provided to its constructor", () => {
  expect(new Lofasz(LofaszSize.VERY_BIG).getSize()).toBe(LofaszSize.VERY_BIG);
});

test("Lofasz.setSize replaces the current size", () => {
  const lofasz = new Lofasz(LofaszSize.VERY_BIG);
  lofasz.setSize(LofaszSize.BIG);
  expect(lofasz.getSize()).toBe(LofaszSize.BIG);
});

test("Lofasz.insert logs the horse-themed message with the URL on its own line", ({
  onTestFinished,
}) => {
  const info = vi.spyOn(console, "info").mockImplementation(() => {});
  onTestFinished(() => {
    info.mockRestore();
  });
  new Lofasz().insert();
  expect(info).toHaveBeenCalledExactlyOnceWith(
    "🐴 Very? \nhttps://www.youtube.com/watch?v=uFil9Vrzo9Y",
  );
});
