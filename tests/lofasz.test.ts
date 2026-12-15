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

test("Lofasz.insert logs the YouTube URL once", ({ onTestFinished }) => {
  const log = vi.spyOn(console, "log").mockImplementation(() => {});
  onTestFinished(() => {
    log.mockRestore();
  });
  new Lofasz().insert();
  expect(log).toHaveBeenCalledExactlyOnceWith(
    "https://www.youtube.com/watch?v=uFil9Vrzo9Y",
  );
});
