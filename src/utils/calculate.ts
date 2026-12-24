/** Answers a two-number sum such as `404 + 1`. Returns `undefined` when the text isn't one. */
export function calculate(text: string): number | undefined {
  const match = text
    .trim()
    .match(/^(-?\d+(?:\.\d+)?)\s*([+\-*/×÷])\s*(-?\d+(?:\.\d+)?)$/);
  if (!match) return undefined;
  const a = Number(match[1]);
  const b = Number(match[3]);
  if (match[2] === "+") return a + b;
  if (match[2] === "-") return a - b;
  if (match[2] === "*" || match[2] === "×") return a * b;
  return a / b;
}
