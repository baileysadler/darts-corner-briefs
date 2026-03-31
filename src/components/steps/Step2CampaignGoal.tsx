"use client";

import { BriefFormData } from "@/lib/types";
import { CONTENT_TYPES, GOALS } from "@/lib/constants";
import ButtonCard from "@/components/ui/ButtonCard";
import ToggleSwitch from "@/components/ui/ToggleSwitch";
import RevealField from "@/components/ui/RevealField";
import TextInput from "@/components/ui/TextInput";

interface Props {
  formData: BriefFormData;
  updateField: <K extends keyof BriefFormData>(field: K, value: BriefFormData[K]) => void;
}

export default function Step2CampaignGoal({ formData, updateField }: Props) {
  const toggleContentType = (label: string) => {
    if (formData.contentTypes.includes(label)) {
      updateField("contentTypes", formData.contentTypes.filter((t) => t !== label));
    } else {
      updateField("contentTypes", [...formData.contentTypes, label]);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-brand-dark mb-1">Campaign Goal</h2>
        <p className="text-brand-muted text-sm">What are you trying to achieve?</p>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-brand-dark">
          What is this content for? <span className="text-brand-muted font-normal">(select all that apply)</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {CONTENT_TYPES.map((ct) => (
            <ButtonCard
              key={ct.label}
              label={ct.label}
              icon={ct.icon}
              selected={formData.contentTypes.includes(ct.label)}
              onClick={() => toggleContentType(ct.label)}
            />
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-brand-dark">Main Goal</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {GOALS.map((goal) => (
            <ButtonCard
              key={goal}
              label={goal}
              selected={formData.mainGoal === goal}
              onClick={() => updateField("mainGoal", goal)}
            />
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <label className="block text-sm font-medium text-brand-dark">Is there a specific offer?</label>
        <ToggleSwitch
          value={formData.hasOffer}
          onChange={(v) => {
            updateField("hasOffer", v);
            if (!v) updateField("offerDetails", "");
          }}
          labelLeft="NO"
          labelRight="YES"
        />
        <RevealField show={formData.hasOffer}>
          <TextInput
            value={formData.offerDetails}
            onChange={(v) => updateField("offerDetails", v)}
            placeholder="e.g. 20% off all Winmau products this weekend"
          />
        </RevealField>
      </div>
    </div>
  );
}
