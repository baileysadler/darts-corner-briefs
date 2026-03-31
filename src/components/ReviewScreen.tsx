"use client";

import { BriefFormData } from "@/lib/types";
import { Pencil } from "lucide-react";

interface Props {
  formData: BriefFormData;
  onEdit: (step: number) => void;
  onSubmit: () => void;
}

function ReviewChip({ label, variant = "default" }: { label: string; variant?: "default" | "red" }) {
  return (
    <span
      className={`inline-flex px-3 py-1.5 rounded-full text-xs font-medium ${
        variant === "red"
          ? "bg-brand-red text-white"
          : "bg-brand-surface text-brand-dark"
      }`}
    >
      {label}
    </span>
  );
}

function ReviewSection({
  title,
  step,
  onEdit,
  children,
}: {
  title: string;
  step: number;
  onEdit: (step: number) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-2xl border border-brand-border p-5 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-brand-dark">{title}</h3>
        <button
          type="button"
          onClick={() => onEdit(step)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
                     text-brand-red hover:bg-brand-red-light transition-colors cursor-pointer"
        >
          <Pencil size={12} />
          Edit
        </button>
      </div>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function ReviewRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <span className="text-xs text-brand-muted">{label}</span>
      <div className="flex flex-wrap gap-1.5 mt-1">{children}</div>
    </div>
  );
}

export default function ReviewScreen({ formData, onEdit, onSubmit }: Props) {
  const d = formData;
  const allUsps = [...d.usps, ...(d.customUsp ? [d.customUsp] : [])];
  const allAvoid = [...d.contentToAvoid, ...(d.customAvoid ? [d.customAvoid] : [])];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-brand-dark mb-1">Review Your Brief</h2>
        <p className="text-brand-muted text-sm">Check everything looks good before generating</p>
      </div>

      <div className="space-y-4">
        {/* Step 1 */}
        <ReviewSection title="Product Information" step={0} onEdit={onEdit}>
          <ReviewRow label="Product">
            <ReviewChip label={d.productName || "Not set"} variant="red" />
          </ReviewRow>
          <ReviewRow label="Brand">
            <ReviewChip label={d.brand || "Not set"} />
          </ReviewRow>
          <ReviewRow label="Category">
            <ReviewChip label={d.category || "Not set"} />
          </ReviewRow>
          <ReviewRow label="Status">
            <ReviewChip label={d.isNew ? "New Product" : "Existing Product"} />
          </ReviewRow>
          {allUsps.length > 0 && (
            <ReviewRow label="USPs">
              {allUsps.map((u) => <ReviewChip key={u} label={u} />)}
            </ReviewRow>
          )}
        </ReviewSection>

        {/* Step 2 */}
        <ReviewSection title="Campaign Goal" step={1} onEdit={onEdit}>
          <ReviewRow label="Content Types">
            {d.contentTypes.map((t) => <ReviewChip key={t} label={t} />)}
          </ReviewRow>
          <ReviewRow label="Main Goal">
            <ReviewChip label={d.mainGoal || "Not set"} variant="red" />
          </ReviewRow>
          {d.hasOffer && (
            <ReviewRow label="Offer">
              <ReviewChip label={d.offerDetails} />
            </ReviewRow>
          )}
        </ReviewSection>

        {/* Step 3 */}
        <ReviewSection title="Audience & Tone" step={2} onEdit={onEdit}>
          <ReviewRow label="Target Audience">
            {d.targetAudience.map((a) => <ReviewChip key={a} label={a} />)}
          </ReviewRow>
          <ReviewRow label="Tone">
            <ReviewChip label={d.contentTone || "Not set"} />
          </ReviewRow>
          <ReviewRow label="Age Range">
            <ReviewChip label={d.ageRange || "Not set"} />
          </ReviewRow>
        </ReviewSection>

        {/* Step 4 */}
        <ReviewSection title="Format & Platform" step={3} onEdit={onEdit}>
          <ReviewRow label="Formats">
            {d.contentFormats.map((f) => <ReviewChip key={f} label={f} />)}
          </ReviewRow>
          <ReviewRow label="Platforms">
            {d.platforms.map((p) => <ReviewChip key={p} label={p} />)}
          </ReviewRow>
          <ReviewRow label="Aspect Ratios">
            {d.aspectRatios.map((r) => <ReviewChip key={r} label={r} />)}
          </ReviewRow>
          {d.videoLength && (
            <ReviewRow label="Video Length">
              <ReviewChip label={d.videoLength} />
            </ReviewRow>
          )}
        </ReviewSection>

        {/* Step 5 */}
        <ReviewSection title="Timeline & Priority" step={4} onEdit={onEdit}>
          <ReviewRow label="Deadline">
            <ReviewChip label={d.deadline + (d.deadlineDate ? ` (${d.deadlineDate})` : "") || "Not set"} />
          </ReviewRow>
          <ReviewRow label="Priority">
            <ReviewChip label={d.priority || "Not set"} variant="red" />
          </ReviewRow>
          {d.doneBefore && (
            <ReviewRow label="Previous Work">
              <ReviewChip label={d.previousWorkApproach} />
            </ReviewRow>
          )}
        </ReviewSection>

        {/* Step 6 */}
        <ReviewSection title="Final Details" step={5} onEdit={onEdit}>
          {allAvoid.length > 0 && (
            <ReviewRow label="Content to Avoid">
              {allAvoid.map((a) => <ReviewChip key={a} label={a} />)}
            </ReviewRow>
          )}
          {d.hasReferences && (
            <ReviewRow label="References">
              <span className="text-sm text-brand-dark">{d.referenceDetails}</span>
            </ReviewRow>
          )}
          {d.finalNotes && (
            <ReviewRow label="Notes">
              <span className="text-sm text-brand-dark">{d.finalNotes}</span>
            </ReviewRow>
          )}
          {!allAvoid.length && !d.hasReferences && !d.finalNotes && (
            <span className="text-sm text-brand-muted">No additional details</span>
          )}
        </ReviewSection>
      </div>

      <button
        type="button"
        onClick={onSubmit}
        className="w-full py-4 rounded-2xl bg-brand-red text-white font-bold text-lg
                   hover:bg-brand-red-hover transition-colors cursor-pointer"
      >
        Generate Creative Brief
      </button>
    </div>
  );
}
