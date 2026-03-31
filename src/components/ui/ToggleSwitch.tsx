"use client";

interface ToggleSwitchProps {
  value: boolean;
  onChange: (value: boolean) => void;
  labelLeft: string;
  labelRight: string;
}

export default function ToggleSwitch({ value, onChange, labelLeft, labelRight }: ToggleSwitchProps) {
  return (
    <div className="inline-flex rounded-xl border-2 border-brand-border overflow-hidden">
      <button
        type="button"
        onClick={() => onChange(false)}
        className={`
          px-6 py-3 text-sm font-semibold transition-all duration-200 cursor-pointer
          ${!value ? "bg-brand-red text-white" : "bg-white text-brand-muted hover:bg-brand-card-hover"}
        `}
      >
        {labelLeft}
      </button>
      <button
        type="button"
        onClick={() => onChange(true)}
        className={`
          px-6 py-3 text-sm font-semibold transition-all duration-200 cursor-pointer
          ${value ? "bg-brand-red text-white" : "bg-white text-brand-muted hover:bg-brand-card-hover"}
        `}
      >
        {labelRight}
      </button>
    </div>
  );
}
