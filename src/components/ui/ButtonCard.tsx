"use client";

interface ButtonCardProps {
  label: string;
  icon?: string;
  description?: string;
  selected: boolean;
  onClick: () => void;
  colorDot?: string;
}

export default function ButtonCard({
  label,
  icon,
  description,
  selected,
  onClick,
  colorDot,
}: ButtonCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        relative flex flex-col items-center justify-center gap-1.5 p-4 rounded-xl border-2
        transition-all duration-200 cursor-pointer min-h-[80px] text-center
        ${
          selected
            ? "border-brand-red bg-brand-red-light shadow-sm"
            : "border-brand-border bg-white hover:border-brand-border-hover hover:bg-brand-card-hover"
        }
      `}
    >
      {colorDot && (
        <span
          className="w-3 h-3 rounded-full absolute top-3 right-3"
          style={{ backgroundColor: colorDot }}
        />
      )}
      {icon && <span className="text-2xl">{icon}</span>}
      <span className={`text-sm font-semibold ${selected ? "text-brand-red" : "text-brand-dark"}`}>
        {label}
      </span>
      {description && (
        <span className="text-xs text-brand-muted leading-tight">{description}</span>
      )}
      {selected && (
        <span className="absolute top-2 left-2 w-5 h-5 bg-brand-red rounded-full flex items-center justify-center">
          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </span>
      )}
    </button>
  );
}
