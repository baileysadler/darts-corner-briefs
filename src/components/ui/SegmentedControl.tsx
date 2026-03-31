"use client";

interface SegmentedControlProps {
  options: string[];
  selected: string;
  onChange: (value: string) => void;
}

export default function SegmentedControl({ options, selected, onChange }: SegmentedControlProps) {
  return (
    <div className="inline-flex flex-wrap gap-1 p-1 bg-brand-surface rounded-xl">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          className={`
            px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap
            ${
              selected === option
                ? "bg-brand-red text-white shadow-sm"
                : "text-brand-muted hover:text-brand-dark hover:bg-white"
            }
          `}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
