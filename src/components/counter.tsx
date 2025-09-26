'use client';

import { useState } from 'react';
import { inngest } from '../inngest';

export const Counter = () => {
  const [count, setCount] = useState(0);

  const handleIncrement = () => setCount((c) => c + 1);

  const handleSendEvent = () => {
    inngest.send({
      name: "test/hello.world",
      data: { email: "test@test.com" },
    });
  };

  return (
    <section className="border-blue-400 -mx-4 mt-4 rounded-sm border border-dashed p-4">
      <div>Count: {count}</div>
      <button
        onClick={handleIncrement}
        className="rounded-xs bg-black px-2 py-0.5 text-sm text-white"
      >
        Increment
      </button>
      <button onClick={handleSendEvent}>
        Send event
      </button>
    </section>
  );
};
