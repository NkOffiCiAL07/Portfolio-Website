import React from "react";
import { act, render } from "@testing-library/react";
import CountUp from "./CountUp";

function mockObserver() {
  global.IntersectionObserver = class {
    constructor(cb) { this.cb = cb; }
    observe() { this.cb([{ isIntersecting: true }]); }
    disconnect() {}
  };
}

const shown = (container) => container.querySelector("[aria-hidden='true']").textContent;

describe("CountUp", () => {
  beforeEach(() => {
    jest.useFakeTimers("modern");
    window.matchMedia = window.matchMedia || (() => ({ matches: false, addListener() {}, removeListener() {} }));
    mockObserver();
  });
  afterEach(() => jest.useRealTimers());

  test("starts at zero, then finishes at the real value", () => {
    const { container } = render(<CountUp value="6.5 h → 30 min" />);
    expect(shown(container)).toBe("0.0 h → 0 min");
    act(() => { jest.advanceTimersByTime(3000); });
    expect(shown(container)).toBe("6.5 h → 30 min");
  });

  test("keeps thousands separators and a trailing plus", () => {
    const { container } = render(<CountUp value="10,000+" />);
    act(() => { jest.advanceTimersByTime(3000); });
    expect(shown(container)).toBe("10,000+");
  });

  test("moves forward on every frame instead of restarting", () => {
    const { container } = render(<CountUp value="20%" />);
    const seen = [];
    for (let i = 0; i < 8; i += 1) {
      act(() => { jest.advanceTimersByTime(160); });
      seen.push(parseInt(shown(container), 10));
    }
    for (let i = 1; i < seen.length; i += 1) expect(seen[i]).toBeGreaterThanOrEqual(seen[i - 1]);
    expect(seen[seen.length - 1]).toBeGreaterThan(10);
  });

  test("finishes when frames arrive one at a time, as in a real browser", () => {
    const { container } = render(<CountUp value="6.5 h → 30 min" />);
    for (let i = 0; i < 120; i += 1) {
      act(() => { jest.advanceTimersByTime(16); });
    }
    expect(shown(container)).toBe("6.5 h → 30 min");
  });
});
