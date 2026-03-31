import jsPDF from "jspdf";
import { GeneratedBrief } from "./types";

export function downloadPdf(brief: GeneratedBrief) {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;
  let y = 20;

  const checkPage = (needed: number) => {
    if (y + needed > doc.internal.pageSize.getHeight() - 20) {
      doc.addPage();
      y = 20;
    }
  };

  const addSectionTitle = (title: string) => {
    checkPage(20);
    y += 4;
    doc.setFontSize(13);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(220, 38, 38);
    doc.text(title.toUpperCase(), margin, y);
    y += 2;
    doc.setDrawColor(220, 38, 38);
    doc.setLineWidth(0.5);
    doc.line(margin, y, pageWidth - margin, y);
    y += 8;
  };

  const addField = (label: string, value: string) => {
    checkPage(18);
    // Label
    doc.setFontSize(9);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(107, 114, 128);
    doc.text(label.toUpperCase(), margin, y);
    y += 5;
    // Value
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(17, 24, 39);
    const lines = doc.splitTextToSize(value || "—", contentWidth);
    doc.text(lines, margin, y);
    y += lines.length * 5.5 + 8;
  };

  // ===== HEADER =====
  doc.setFillColor(220, 38, 38);
  doc.rect(0, 0, pageWidth, 40, "F");
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(255, 255, 255);
  doc.text("DARTS CORNER", margin, 18);
  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.text("Creative Brief", margin, 28);
  // Reference & date on the right
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text(brief.referenceNumber, pageWidth - margin, 18, { align: "right" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text(brief.generatedAt, pageWidth - margin, 28, { align: "right" });
  y = 52;

  const d = brief.formData;
  const allUsps = [...d.usps, ...(d.customUsp ? [d.customUsp] : [])];
  const allAvoid = [...d.contentToAvoid, ...(d.customAvoid ? [d.customAvoid] : [])];

  // ===== PRODUCT INFORMATION =====
  addSectionTitle("Product Information");
  addField("Product", d.productName);
  addField("Brand", d.brand);
  addField("Category", d.category);
  addField("Status", d.isNew ? "New Product" : "Existing Product");
  if (allUsps.length > 0) addField("Key USPs", allUsps.join("  •  "));

  // ===== CAMPAIGN GOAL =====
  addSectionTitle("Campaign Goal");
  addField("Content Types", d.contentTypes.join("  •  "));
  addField("Main Goal", d.mainGoal);
  addField("Offer", d.hasOffer ? d.offerDetails : "No specific offer");

  // ===== AUDIENCE & TONE =====
  addSectionTitle("Audience & Tone");
  addField("Target Audience", d.targetAudience.join("  •  "));
  addField("Tone", d.contentTone);
  addField("Age Range", d.ageRange);

  // ===== FORMAT & PLATFORM =====
  addSectionTitle("Format & Platform");
  addField("Formats", d.contentFormats.join("  •  "));
  addField("Platforms", d.platforms.join("  •  "));
  addField("Aspect Ratios", d.aspectRatios.join("  •  "));
  if (d.videoLength && d.videoLength !== "N/A") addField("Video Length", d.videoLength);

  // ===== TIMELINE & PRIORITY =====
  addSectionTitle("Timeline & Priority");
  addField("Deadline", d.deadline + (d.deadlineDate ? ` (${d.deadlineDate})` : ""));
  addField("Priority", d.priority);
  if (d.doneBefore) addField("Previous Work", d.previousWorkApproach);

  // ===== ADDITIONAL DETAILS =====
  addSectionTitle("Additional Details");
  if (allAvoid.length > 0) addField("Content to Avoid", allAvoid.join("  •  "));
  if (d.hasReferences) addField("References", d.referenceDetails);
  addField("Notes for Bailey", d.finalNotes || "None");

  // ===== FOOTER ON EVERY PAGE =====
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(107, 114, 128);
    doc.text(
      `Darts Corner Creative Brief  —  ${brief.referenceNumber}  —  Page ${i} of ${pageCount}`,
      pageWidth / 2,
      doc.internal.pageSize.getHeight() - 10,
      { align: "center" }
    );
  }

  doc.save(`${brief.referenceNumber}-creative-brief.pdf`);
}
