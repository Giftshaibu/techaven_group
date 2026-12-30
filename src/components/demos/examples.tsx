"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
const rand = (n: number) =>
  "R" + n.toLocaleString("en-ZA", { maximumFractionDigits: 0 });
export function Estimator() {
  const [area, set] = useState(12),
    [finish, pick] = useState(3500);
  return (
    <>
      <div className="inputs">
        <label>
          Floor area in m²
          <input
            type="number"
            min="1"
            max="500"
            defaultValue="12"
            onChange={(e) => set(e.target.valueAsNumber)}
          />
        </label>
        <label>
          Finish
          <select onChange={(e) => pick(+e.target.value)}>
            <option value="3500">Standard</option>
            <option value="5500">Premium</option>
          </select>
        </label>
      </div>
      <output>
        {Number.isInteger(area) && area >= 1 && area <= 500
          ? rand(area * finish)
          : "Use 1–500 m²"}
      </output>
    </>
  );
}
export function Tracker() {
  const [won, set] = useState([false, false, false]);
  const amounts = [35000, 48000, 15000];
  return (
    <>
      <div className="cards">
        {["Kitchen remodel", "Solar installation", "Office rewiring"].map(
          (name, i) => (
            <article key={name}>
              <h3>{name}</h3>
              <p>{rand(amounts[i])}</p>
              <label>
                Stage
                <select
                  onChange={(e) =>
                    set(
                      won.map((value, j) =>
                        i === j ? e.target.value === "Won" : value,
                      ),
                    )
                  }
                >
                  <option>New</option>
                  <option>Quoted</option>
                  <option>Won</option>
                </select>
              </label>
            </article>
          ),
        )}
      </div>
      <output>
        Won jobs · {rand(amounts.reduce((n, v, i) => n + (won[i] ? v : 0), 0))}
      </output>
    </>
  );
}
export function Audit() {
  const [done, set] = useState(0);
  return (
    <>
      {[
        "Read the homepage without zooming",
        "Find the service area and prices",
        "Send a test enquiry successfully",
        "Receive a notification in the right inbox",
        "Identify the source of an enquiry",
      ].map((label) => (
        <label key={label}>
          <input
            type="checkbox"
            onChange={(e) => set(done + (e.target.checked ? 1 : -1))}
          />{" "}
          {label}
        </label>
      ))}
      <output>
        {done} of 5 complete ·{" "}
        {done === 5 ? "Review monthly" : "Start with the first unchecked task"}
      </output>
    </>
  );
}
export function Campaign() {
  const [count, set] = useState(15);
  return (
    <>
      <label>
        Qualified enquiries
        <input
          type="range"
          min="1"
          max="30"
          value={count}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
      <output>
        {count} qualified · {rand(3000 / count)} each
      </output>
    </>
  );
}
export function Trial() {
  const [stage, set] = useState(0);
  return (
    <div aria-live="polite">
      <h3>
        {["Quotation prepared", "Deposit invoice", "Deposit paid"][stage]}
      </h3>
      <p>Project value R24,900 · 40% deposit R9,960</p>
      <p>
        {
          [
            "Review the agreed corporate website scope before billing.",
            "Balance due R9,960",
            "Balance due R0 · R14,940 remains for later stages.",
          ][stage]
        }
      </p>
      <Button onClick={() => set((stage + 1) % 3)}>
        {["Create deposit invoice", "Simulate payment", "Reset demo"][stage]}
      </Button>
    </div>
  );
}
