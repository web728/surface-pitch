"use client";
import { useState } from "react";

export default function Faq({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="faq">
      {items.map((f, i) => {
        const isOpen = openIndex === i;
        return (
          <div className="faq-item" key={f.q}>
            <button
              className="faq-q"
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : i)}
            >
              <span>{f.q}</span>
              <span className="faq-icon">{isOpen ? "−" : "+"}</span>
            </button>
            {isOpen && <p>{f.a}</p>}
          </div>
        );
      })}
    </div>
  );
}
