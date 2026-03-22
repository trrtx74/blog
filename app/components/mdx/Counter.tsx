"use client";

import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div className="widget-counter">
      <span className="widget-counter__value">{count}</span>
      <div className="widget-counter__controls">
        <button onClick={() => setCount((c) => c - 1)}>−</button>
        <button onClick={() => setCount((c) => c + 1)}>+</button>
      </div>
    </div>
  );
}
