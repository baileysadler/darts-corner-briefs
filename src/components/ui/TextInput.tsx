"use client";

interface TextInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  suggestions?: string[];
}

export default function TextInput({
  value,
  onChange,
  placeholder,
  label,
  suggestions,
}: TextInputProps) {
  return (
    <div className="space-y-1.5">
      {label && <label className="text-sm font-medium text-brand-dark">{label}</label>}
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        list={suggestions ? "suggestions-list" : undefined}
        className="w-full px-4 py-3 rounded-xl border-2 border-brand-border bg-white text-sm
                   placeholder:text-brand-muted focus:border-brand-red focus:outline-none
                   transition-colors duration-200"
      />
      {suggestions && (
        <datalist id="suggestions-list">
          {suggestions.map((s) => (
            <option key={s} value={s} />
          ))}
        </datalist>
      )}
    </div>
  );
}
