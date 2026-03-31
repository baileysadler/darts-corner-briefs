"use client";

import { STEP_LABELS } from "@/lib/constants";

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

export default function ProgressBar({ currentStep, totalSteps }: ProgressBarProps) {
  const progress = ((currentStep + 1) / totalSteps) * 100;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold text-brand-dark">
          Step {currentStep + 1} of {totalSteps}
        </span>
        <span className="text-brand-muted">{STEP_LABELS[currentStep]}</span>
      </div>
      <div className="h-2 bg-brand-surface rounded-full overflow-hidden">
        <div
          className="h-full bg-brand-red rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      {/* Step dots */}
      <div className="flex justify-between">
        {Array.from({ length: totalSteps }).map((_, i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i <= currentStep ? "bg-brand-red" : "bg-brand-border"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
