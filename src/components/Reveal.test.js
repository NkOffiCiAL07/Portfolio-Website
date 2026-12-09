import React, { useState } from "react";
import { act, fireEvent, render } from "@testing-library/react";
import { useReveal } from "../hooks";

/* Regression: a revealed element must stay revealed after React re-renders its className. */
function Row() {
  const [open, setOpen] = useState(false);
  return (
    <button type="button" data-testid="row" data-reveal className={open ? "job open" : "job"} onClick={() => setOpen((o) => !o)}>
      row
    </button>
  );
}
function App() {
  const ref = useReveal();
  return <div ref={ref}><Row /></div>;
}

test("a revealed row stays revealed after its className changes", () => {
  let fire;
  global.IntersectionObserver = class {
    constructor(cb) { fire = cb; }
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  const { getByTestId } = render(<App />);
  const row = getByTestId("row");
  act(() => { fire([{ isIntersecting: true, target: row }]); });
  expect(row.hasAttribute("data-in")).toBe(true);
  fireEvent.click(row);
  expect(row.className).toBe("job open");
  expect(row.hasAttribute("data-in")).toBe(true);
  fireEvent.click(row);
  expect(row.hasAttribute("data-in")).toBe(true);
});
