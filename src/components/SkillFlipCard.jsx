import React, { useState } from 'react';

export default function SkillFlipCard({ group, index }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      className={`skill-flip ${flipped ? 'is-flipped' : ''}`}
      onClick={() => setFlipped((prev) => !prev)}
      aria-expanded={flipped}
      aria-label={`${group.category}: ${group.items.join(', ')}`}
    >
      <span className="skill-flip-inner">
        <span className="skill-flip-face skill-flip-front">
          <span className="skill-flip-top">
            <span className="skill-flip-index">0{index + 1}</span>
            <svg
              className="skill-flip-icon"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 12a9 9 0 1 1-2.64-6.36" />
              <polyline points="21 3 21 9 15 9" />
            </svg>
          </span>

          <span className="skill-flip-name">{group.category}</span>

          <span className="skill-flip-meta">
            <span>{group.items.length} tools</span>
            <span className="skill-flip-hint">Flip</span>
          </span>
        </span>

        <span className="skill-flip-face skill-flip-back">
          <span className="skill-flip-back-title">{group.category}</span>
          <span className="skill-flip-pills">
            {group.items.map((item) => (
              <span key={item} className="skill-flip-pill">
                {item}
              </span>
            ))}
          </span>
        </span>
      </span>
    </button>
  );
}
