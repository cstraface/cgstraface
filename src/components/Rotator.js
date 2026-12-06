import { useEffect, useState } from "react";

// Cycles through words with a short fade. Screen readers get the full list once.
export default function Rotator({ words, interval = 2600 }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  return (
    <span className="rotator">
      <span className="sr-only">{words.join(", ")}</span>
      <span key={i} className="rotator__word" aria-hidden="true">
        {words[i]}
      </span>
    </span>
  );
}
