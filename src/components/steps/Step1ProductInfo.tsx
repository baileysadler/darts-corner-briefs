"use client";

import { BriefFormData } from "@/lib/types";
import { BRANDS, CATEGORIES, USPS } from "@/lib/constants";
import TextInput from "@/components/ui/TextInput";
import ButtonCard from "@/components/ui/ButtonCard";
import ToggleSwitch from "@/components/ui/ToggleSwitch";
import ChipSelect from "@/components/ui/ChipSelect";

interface Props {
  formData: BriefFormData;
  updateField: <K extends keyof BriefFormData>(field: K, value: BriefFormData[K]) => void;
}

export default function Step1ProductInfo({ formData, updateField }: Props) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-brand-dark mb-1">Product Information</h2>
        <p className="text-brand-muted text-sm">Tell us about the product for this brief</p>
      </div>

      <TextInput
        label="Product Name"
        value={formData.productName}
        onChange={(v) => updateField("productName", v)}
        placeholder="e.g. Winmau Blade 6 Triple Core"
        suggestions={BRANDS}
      />

      <div className="space-y-2">
        <label className="text-sm font-medium text-brand-dark">Brand</label>
        <div className="flex flex-wrap gap-2">
          {BRANDS.map((brand) => (
            <button
              key={brand}
              type="button"
              onClick={() => updateField("brand", brand)}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium border-2 transition-all duration-200 cursor-pointer
                ${
                  formData.brand === brand
                    ? "border-brand-red bg-brand-red-light text-brand-red"
                    : "border-brand-border bg-white text-brand-dark hover:border-brand-border-hover"
                }
              `}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-brand-dark">Product Category</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {CATEGORIES.map((cat) => (
            <ButtonCard
              key={cat.label}
              label={cat.label}
              icon={cat.icon}
              selected={formData.category === cat.label}
              onClick={() => updateField("category", cat.label)}
            />
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <label className="block text-sm font-medium text-brand-dark">New or Existing Product?</label>
        <ToggleSwitch
          value={formData.isNew}
          onChange={(v) => updateField("isNew", v)}
          labelLeft="EXISTING"
          labelRight="NEW"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-brand-dark">Key USPs to Highlight</label>
        <ChipSelect
          options={USPS}
          selected={formData.usps}
          onChange={(v) => updateField("usps", v)}
          allowCustom
          customValue={formData.customUsp}
          onCustomChange={(v) => updateField("customUsp", v)}
        />
      </div>
    </div>
  );
}
