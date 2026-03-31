"use client";

import { GeneratedBrief } from "@/lib/types";
import { downloadPdf } from "@/lib/downloadPdf";
import { Copy, Download, RotateCcw } from "lucide-react";
import { useState } from "react";

interface Props {
  brief: GeneratedBrief;
  onNewBrief: () => void;
}

export default function BriefOutput({ brief, onNewBrief }: Props) {
  const [copied, setCopied] = useState(false);
  const d = brief.formData;
  const allUsps = [...d.usps, ...(d.customUsp ? [d.customUsp] : [])];
  const allAvoid = [...d.contentToAvoid, ...(d.customAvoid ? [d.customAvoid] : [])];

  const buildPlainText = () => {
    let text = `DARTS CORNER CREATIVE BRIEF\n`;
    text += `Reference: ${brief.referenceNumber}\n`;
    text += `Generated: ${brief.generatedAt}\n\n`;
    text += `--- PRODUCT INFORMATION ---\n`;
    text += `Product: ${d.productName}\nBrand: ${d.brand}\nCategory: ${d.category}\n`;
    text += `Status: ${d.isNew ? "New" : "Existing"}\nUSPs: ${allUsps.join(", ") || "None"}\n\n`;
    text += `--- CAMPAIGN GOAL ---\n`;
    text += `Content Types: ${d.contentTypes.join(", ")}\nGoal: ${d.mainGoal}\n`;
    text += `Offer: ${d.hasOffer ? d.offerDetails : "None"}\n\n`;
    text += `--- AUDIENCE & TONE ---\n`;
    text += `Audience: ${d.targetAudience.join(", ")}\nTone: ${d.contentTone}\nAge: ${d.ageRange}\n\n`;
    text += `--- FORMAT & PLATFORM ---\n`;
    text += `Formats: ${d.contentFormats.join(", ")}\nPlatforms: ${d.platforms.join(", ")}\n`;
    text += `Ratios: ${d.aspectRatios.join(", ")}\nVideo Length: ${d.videoLength || "N/A"}\n\n`;
    text += `--- TIMELINE ---\n`;
    text += `Deadline: ${d.deadline}${d.deadlineDate ? ` (${d.deadlineDate})` : ""}\nPriority: ${d.priority}\n`;
    if (d.doneBefore) text += `Previous Work: ${d.previousWorkApproach}\n`;
    text += `\n--- ADDITIONAL DETAILS ---\n`;
    text += `Content to Avoid: ${allAvoid.join(", ") || "None"}\n`;
    text += `References: ${d.hasReferences ? d.referenceDetails : "None"}\n`;
    text += `Notes: ${d.finalNotes || "None"}\n`;
    return text;
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(buildPlainText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-brand-red rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-bold">Creative Brief</h2>
          <span className="px-4 py-2 bg-white/20 rounded-xl font-mono font-bold text-lg">
            {brief.referenceNumber}
          </span>
        </div>
        <p className="text-white/70 text-sm">{brief.generatedAt}</p>
      </div>

      {/* Brief Summary Cards */}
      <div className="grid grid-cols-2 gap-3">
        <SummaryCard label="Product" value={d.productName} />
        <SummaryCard label="Brand" value={d.brand} />
        <SummaryCard label="Category" value={d.category} />
        <SummaryCard label="Status" value={d.isNew ? "New Product" : "Existing Product"} />
        <SummaryCard label="Goal" value={d.mainGoal} />
        <SummaryCard label="Priority" value={d.priority} />
        <SummaryCard label="Tone" value={d.contentTone} />
        <SummaryCard label="Deadline" value={d.deadline + (d.deadlineDate ? ` (${d.deadlineDate})` : "")} />
      </div>

      {/* USPs */}
      {allUsps.length > 0 && (
        <BriefSection title="Key USPs">
          <div className="flex flex-wrap gap-1.5">
            {allUsps.map((u) => (
              <span key={u} className="px-3 py-1.5 bg-brand-red-light rounded-full text-xs font-medium text-brand-red">{u}</span>
            ))}
          </div>
        </BriefSection>
      )}

      {/* Content Types & Formats */}
      <BriefSection title="Content">
        <div className="flex flex-wrap gap-1.5">
          {d.contentTypes.map((t) => (
            <span key={t} className="px-3 py-1.5 bg-brand-surface rounded-full text-xs font-medium text-brand-dark">{t}</span>
          ))}
        </div>
        {d.hasOffer && (
          <p className="text-sm text-brand-dark mt-2"><span className="font-semibold">Offer:</span> {d.offerDetails}</p>
        )}
      </BriefSection>

      {/* Audience */}
      <BriefSection title="Audience">
        <div className="flex flex-wrap gap-1.5">
          {d.targetAudience.map((a) => (
            <span key={a} className="px-3 py-1.5 bg-brand-surface rounded-full text-xs font-medium text-brand-dark">{a}</span>
          ))}
        </div>
        <p className="text-sm text-brand-muted mt-2">Age range: {d.ageRange}</p>
      </BriefSection>

      {/* Platforms & Formats */}
      <BriefSection title="Platforms & Formats">
        <div className="flex flex-wrap gap-1.5">
          {d.platforms.map((p) => (
            <span key={p} className="px-3 py-1.5 bg-brand-surface rounded-full text-xs font-medium text-brand-dark">{p}</span>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5 mt-2">
          {d.contentFormats.map((f) => (
            <span key={f} className="px-3 py-1.5 bg-brand-red-light rounded-full text-xs font-medium text-brand-red">{f}</span>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5 mt-2">
          {d.aspectRatios.map((r) => (
            <span key={r} className="px-3 py-1.5 bg-gray-100 rounded-full text-xs font-medium text-brand-dark">{r}</span>
          ))}
        </div>
        {d.videoLength && d.videoLength !== "N/A" && (
          <p className="text-sm text-brand-muted mt-2">Video length: {d.videoLength}</p>
        )}
      </BriefSection>

      {/* Timeline */}
      <BriefSection title="Timeline">
        {d.doneBefore && (
          <p className="text-sm text-brand-dark"><span className="font-semibold">Previous work:</span> {d.previousWorkApproach}</p>
        )}
      </BriefSection>

      {/* Additional Details */}
      {(allAvoid.length > 0 || d.hasReferences || d.finalNotes) && (
        <BriefSection title="Additional Details">
          {allAvoid.length > 0 && (
            <div>
              <span className="text-xs text-brand-muted">Content to avoid:</span>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {allAvoid.map((a) => (
                  <span key={a} className="px-3 py-1.5 bg-red-50 rounded-full text-xs font-medium text-red-600">{a}</span>
                ))}
              </div>
            </div>
          )}
          {d.hasReferences && (
            <p className="text-sm text-brand-dark mt-2"><span className="font-semibold">References:</span> {d.referenceDetails}</p>
          )}
          {d.finalNotes && (
            <p className="text-sm text-brand-dark mt-2"><span className="font-semibold">Notes for Bailey:</span> {d.finalNotes}</p>
          )}
        </BriefSection>
      )}

      {/* Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center justify-center gap-2 py-3.5 rounded-xl border-2 border-brand-border
                     bg-white text-brand-dark font-semibold text-sm hover:bg-brand-card-hover
                     transition-colors cursor-pointer"
        >
          <Copy size={16} />
          {copied ? "Copied!" : "Copy Brief"}
        </button>
        <button
          type="button"
          onClick={() => downloadPdf(brief)}
          className="flex items-center justify-center gap-2 py-3.5 rounded-xl border-2 border-brand-border
                     bg-white text-brand-dark font-semibold text-sm hover:bg-brand-card-hover
                     transition-colors cursor-pointer"
        >
          <Download size={16} />
          Download PDF
        </button>
        <button
          type="button"
          onClick={onNewBrief}
          className="flex items-center justify-center gap-2 py-3.5 rounded-xl bg-brand-red
                     text-white font-semibold text-sm hover:bg-brand-red-hover
                     transition-colors cursor-pointer"
        >
          <RotateCcw size={16} />
          Start New Brief
        </button>
      </div>
    </div>
  );
}

function SummaryCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white rounded-xl border border-brand-border p-3">
      <span className="text-xs text-brand-muted">{label}</span>
      <p className="text-sm font-semibold text-brand-dark mt-0.5">{value || "—"}</p>
    </div>
  );
}

function BriefSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl border border-brand-border p-5 space-y-2">
      <h3 className="text-sm font-bold text-brand-dark">{title}</h3>
      {children}
    </div>
  );
}
