"use client";

import { BriefFormData } from "@/lib/types";
import { AUDIENCES, TONES, AGE_RANGES } from "@/lib/constants";
import ButtonCard from "@/components/ui/ButtonCard";
import SegmentedControl from "@/components/ui/SegmentedControl";

interface Props {
  formData: BriefFormData;
  updateField: <K extends keyof BriefFormData>(field: K, value: BriefFormData[K]) => void;
}

export default function Step3AudienceTone({ formData, updateField }: Props) {
  const toggleAudience = (label: string) => {
    if (formData.targetAudience.includes(label)) {
      updateField("targetAudience", formData.targetAudience.filter((a) => a !== label));
    } else {
      updateField("targetAudience", [...formData.targetAudience, label]);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-brand-dark mb-1">Audience & Tone</h2>
        <p className="text-brand-muted text-sm">Who is this for and how should it feel?</p>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-brand-dark">
          Who is this aimed at? <span className="text-brand-muted font-normal">(select all that apply)</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {AUDIENCES.map((aud) => (
            <ButtonCard
              key={aud.label}
              label={aud.label}
              icon={aud.icon}
              selected={formData.targetAudience.includes(aud.label)}
              onClick={() => toggleAudience(aud.label)}
            />
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-brand-dark">Content Tone</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {TONES.map((tone) => (
            <ButtonCard
              key={tone.label}
              label={tone.label}
              description={tone.description}
              selected={formData.contentTone === tone.label}
              onClick={() => updateField("contentTone", tone.label)}
            />
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-brand-dark">Age Range</label>
        <SegmentedControl
          options={AGE_RANGES}
          selected={formData.ageRange}
          onChange={(v) => updateField("ageRange", v)}
        />
      </div>
    </div>
  );
}
