"use client";

interface TextAreaProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  rows?: number;
}

export default function TextArea({
  value,
  onChange,
  placeholder,
  label,
  rows = 3,
}: TextAreaProps) {
  return (
    <div className="space-y-1.5">
      {label && <label className="text-sm font-medium text-brand-dark">{label}</label>}
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full px-4 py-3 rounded-xl border-2 border-brand-border bg-white text-sm
                   placeholder:text-brand-muted focus:border-brand-red focus:outline-none
                   transition-colors duration-200 resize-none"
      />
    </div>
  );
}
