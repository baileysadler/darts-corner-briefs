"use client";

interface DatePickerProps {
  presets: string[];
  selectedPreset: string;
  onPresetChange: (preset: string) => void;
  dateValue: string;
  onDateChange: (date: string) => void;
}

export default function DatePicker({
  presets,
  selectedPreset,
  onPresetChange,
  dateValue,
  onDateChange,
}: DatePickerProps) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {presets.map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => onPresetChange(preset)}
            className={`
              px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer border-2
              ${
                selectedPreset === preset
                  ? "border-brand-red bg-brand-red-light text-brand-red"
                  : "border-brand-border bg-white text-brand-dark hover:border-brand-border-hover"
              }
            `}
          >
            {preset}
          </button>
        ))}
      </div>
      {selectedPreset === "Custom Date" && (
        <input
          type="date"
          value={dateValue}
          onChange={(e) => onDateChange(e.target.value)}
          className="px-4 py-2.5 rounded-xl border-2 border-brand-border bg-white text-sm
                     focus:border-brand-red focus:outline-none"
        />
      )}
    </div>
  );
}
