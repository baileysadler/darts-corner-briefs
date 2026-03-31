"use client";

import { BriefFormData } from "@/lib/types";
import { DEADLINE_PRESETS, PRIORITIES, PREVIOUS_WORK_OPTIONS } from "@/lib/constants";
import DatePicker from "@/components/ui/DatePicker";
import ButtonCard from "@/components/ui/ButtonCard";
import ToggleSwitch from "@/components/ui/ToggleSwitch";
import RevealField from "@/components/ui/RevealField";

interface Props {
  formData: BriefFormData;
  updateField: <K extends keyof BriefFormData>(field: K, value: BriefFormData[K]) => void;
}

export default function Step5Timeline({ formData, updateField }: Props) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-brand-dark mb-1">Timeline & Priority</h2>
        <p className="text-brand-muted text-sm">When do you need this and how urgent is it?</p>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-brand-dark">Deadline</label>
        <DatePicker
          presets={DEADLINE_PRESETS}
          selectedPreset={formData.deadline}
          onPresetChange={(v) => updateField("deadline", v)}
          dateValue={formData.deadlineDate}
          onDateChange={(v) => updateField("deadlineDate", v)}
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-brand-dark">Priority Level</label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {PRIORITIES.map((p) => (
            <ButtonCard
              key={p.label}
              label={`${p.emoji} ${p.label}`}
              selected={formData.priority === p.label}
              onClick={() => updateField("priority", p.label)}
              colorDot={p.color}
            />
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <label className="block text-sm font-medium text-brand-dark">Has this been done before?</label>
        <ToggleSwitch
          value={formData.doneBefore}
          onChange={(v) => {
            updateField("doneBefore", v);
            if (!v) updateField("previousWorkApproach", "");
          }}
          labelLeft="NO"
          labelRight="YES"
        />
        <RevealField show={formData.doneBefore}>
          <div className="space-y-2">
            <label className="text-sm text-brand-muted">How should we handle it?</label>
            <div className="flex flex-wrap gap-2">
              {PREVIOUS_WORK_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => updateField("previousWorkApproach", opt)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium border-2 transition-all duration-200 cursor-pointer
                    ${
                      formData.previousWorkApproach === opt
                        ? "border-brand-red bg-brand-red-light text-brand-red"
                        : "border-brand-border bg-white text-brand-dark hover:border-brand-border-hover"
                    }
                  `}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </RevealField>
      </div>
    </div>
  );
}
