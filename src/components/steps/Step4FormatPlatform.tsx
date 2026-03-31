"use client";

import { BriefFormData } from "@/lib/types";
import { CONTENT_FORMATS, PLATFORMS, ASPECT_RATIOS, VIDEO_LENGTHS } from "@/lib/constants";
import ButtonCard from "@/components/ui/ButtonCard";
import SegmentedControl from "@/components/ui/SegmentedControl";

interface Props {
  formData: BriefFormData;
  updateField: <K extends keyof BriefFormData>(field: K, value: BriefFormData[K]) => void;
}

export default function Step4FormatPlatform({ formData, updateField }: Props) {
  const toggleArray = (field: "contentFormats" | "platforms" | "aspectRatios", value: string) => {
    const current = formData[field];
    if (current.includes(value)) {
      updateField(field, current.filter((v) => v !== value));
    } else {
      updateField(field, [...current, value]);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-brand-dark mb-1">Format & Platform</h2>
        <p className="text-brand-muted text-sm">What formats do you need and where will it go?</p>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-brand-dark">
          Content Format <span className="text-brand-muted font-normal">(select all that apply)</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {CONTENT_FORMATS.map((fmt) => (
            <ButtonCard
              key={fmt.label}
              label={fmt.label}
              icon={fmt.icon}
              selected={formData.contentFormats.includes(fmt.label)}
              onClick={() => toggleArray("contentFormats", fmt.label)}
            />
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-brand-dark">
          Platform <span className="text-brand-muted font-normal">(select all that apply)</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {PLATFORMS.map((p) => (
            <ButtonCard
              key={p.label}
              label={p.label}
              colorDot={p.color}
              selected={formData.platforms.includes(p.label)}
              onClick={() => toggleArray("platforms", p.label)}
            />
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-brand-dark">
          Aspect Ratio <span className="text-brand-muted font-normal">(select all that apply)</span>
        </label>
        <div className="flex flex-wrap gap-3">
          {ASPECT_RATIOS.map((ratio) => (
            <button
              key={ratio}
              type="button"
              onClick={() => toggleArray("aspectRatios", ratio)}
              className={`px-5 py-3 rounded-xl text-sm font-semibold border-2 transition-all duration-200 cursor-pointer
                ${
                  formData.aspectRatios.includes(ratio)
                    ? "border-brand-red bg-brand-red-light text-brand-red"
                    : "border-brand-border bg-white text-brand-dark hover:border-brand-border-hover"
                }
              `}
            >
              {ratio}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-brand-dark">Approximate Length (if video)</label>
        <SegmentedControl
          options={VIDEO_LENGTHS}
          selected={formData.videoLength}
          onChange={(v) => updateField("videoLength", v)}
        />
      </div>
    </div>
  );
}
