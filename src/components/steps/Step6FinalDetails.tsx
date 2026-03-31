"use client";

import { BriefFormData } from "@/lib/types";
import { CONTENT_TO_AVOID } from "@/lib/constants";
import ChipSelect from "@/components/ui/ChipSelect";
import ToggleSwitch from "@/components/ui/ToggleSwitch";
import RevealField from "@/components/ui/RevealField";
import TextInput from "@/components/ui/TextInput";
import TextArea from "@/components/ui/TextArea";

interface Props {
  formData: BriefFormData;
  updateField: <K extends keyof BriefFormData>(field: K, value: BriefFormData[K]) => void;
}

export default function Step6FinalDetails({ formData, updateField }: Props) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-brand-dark mb-1">Final Details</h2>
        <p className="text-brand-muted text-sm">Anything else the content team should know?</p>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-brand-dark">Content to Avoid</label>
        <ChipSelect
          options={CONTENT_TO_AVOID}
          selected={formData.contentToAvoid}
          onChange={(v) => updateField("contentToAvoid", v)}
          allowCustom
          customValue={formData.customAvoid}
          onCustomChange={(v) => updateField("customAvoid", v)}
        />
      </div>

      <div className="space-y-4">
        <label className="block text-sm font-medium text-brand-dark">References or Inspiration?</label>
        <ToggleSwitch
          value={formData.hasReferences}
          onChange={(v) => {
            updateField("hasReferences", v);
            if (!v) updateField("referenceDetails", "");
          }}
          labelLeft="NO"
          labelRight="YES"
        />
        <RevealField show={formData.hasReferences}>
          <TextInput
            value={formData.referenceDetails}
            onChange={(v) => updateField("referenceDetails", v)}
            placeholder="Paste links or describe the reference..."
          />
        </RevealField>
      </div>

      <TextArea
        label="Additional Details for Bailey (required)"
        value={formData.finalNotes}
        onChange={(v) => updateField("finalNotes", v)}
        placeholder="Please describe what you'd like this content to look and feel like. Include any specific visual ideas, messaging, mood, colours, or references that will help Bailey create exactly what you need..."
        rows={5}
      />
    </div>
  );
}
