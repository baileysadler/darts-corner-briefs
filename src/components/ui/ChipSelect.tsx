"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

interface ChipSelectProps {
  options: string[];
  selected: string[];
  onChange: (selected: string[]) => void;
  allowCustom?: boolean;
  customValue?: string;
  onCustomChange?: (value: string) => void;
}

export default function ChipSelect({
  options,
  selected,
  onChange,
  allowCustom,
  customValue,
  onCustomChange,
}: ChipSelectProps) {
  const [showCustom, setShowCustom] = useState(false);

  const toggle = (option: string) => {
    if (selected.includes(option)) {
      onChange(selected.filter((s) => s !== option));
    } else {
      onChange([...selected, option]);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => toggle(option)}
          className={`
            px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer
            ${
              selected.includes(option)
                ? "bg-brand-red text-white shadow-sm"
                : "bg-brand-surface text-brand-dark hover:bg-gray-200"
            }
          `}
        >
          {option}
        </button>
      ))}
      {allowCustom && !showCustom && (
        <button
          type="button"
          onClick={() => setShowCustom(true)}
          className="px-4 py-2 rounded-full text-sm font-medium bg-brand-surface text-brand-muted
                     hover:bg-gray-200 transition-all duration-200 flex items-center gap-1 cursor-pointer"
        >
          <Plus size={14} />
          Other
        </button>
      )}
      {allowCustom && showCustom && (
        <input
          type="text"
          value={customValue || ""}
          onChange={(e) => onCustomChange?.(e.target.value)}
          placeholder="Type custom option..."
          autoFocus
          className="px-4 py-2 rounded-full text-sm border-2 border-brand-border bg-white
                     focus:border-brand-red focus:outline-none min-w-[160px]"
        />
      )}
    </div>
  );
}
