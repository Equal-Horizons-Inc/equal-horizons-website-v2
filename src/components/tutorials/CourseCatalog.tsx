"use client";

import { Children, useState, type ReactNode } from "react";

export default function CourseCatalog({ categories, children }: { categories: string[]; children: ReactNode }) {
  const [selected, setSelected] = useState<string | null>(null);
  const choices = [...new Set(categories)].sort((a, b) => a.localeCompare(b));
  const showFilter = categories.length > 4 && choices.length > 1;

  return (
    <>
      {showFilter && (
        <div className="course-filter" role="group" aria-label="Filter courses by category">
          <span className="course-filter__label">Category</span>
          <button type="button" aria-pressed={selected === null} onClick={() => setSelected(null)}>All courses</button>
          {choices.map((category) => (
            <button key={category} type="button" aria-pressed={selected === category} onClick={() => setSelected(category)}>
              {category}
            </button>
          ))}
        </div>
      )}
      <div className="course-grid">
        {Children.toArray(children).filter((_, index) => selected === null || categories[index] === selected)}
      </div>
    </>
  );
}
