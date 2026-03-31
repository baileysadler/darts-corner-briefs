export interface BriefFormData {
  // Step 1 — Product Info
  productName: string;
  brand: string;
  category: string;
  isNew: boolean;
  usps: string[];
  customUsp: string;

  // Step 2 — Campaign Goal
  contentTypes: string[];
  mainGoal: string;
  hasOffer: boolean;
  offerDetails: string;

  // Step 3 — Audience & Tone
  targetAudience: string[];
  contentTone: string;
  ageRange: string;

  // Step 4 — Format & Platform
  contentFormats: string[];
  platforms: string[];
  aspectRatios: string[];
  videoLength: string;

  // Step 5 — Timeline & Priority
  deadline: string;
  deadlineDate: string;
  priority: string;
  doneBefore: boolean;
  previousWorkApproach: string;

  // Step 6 — Final Details
  contentToAvoid: string[];
  customAvoid: string;
  hasReferences: boolean;
  referenceDetails: string;
  finalNotes: string;
}

export interface GeneratedBrief {
  referenceNumber: string;
  formData: BriefFormData;
  generatedAt: string;
}

export const initialFormData: BriefFormData = {
  productName: "",
  brand: "",
  category: "",
  isNew: true,
  usps: [],
  customUsp: "",
  contentTypes: [],
  mainGoal: "",
  hasOffer: false,
  offerDetails: "",
  targetAudience: [],
  contentTone: "",
  ageRange: "",
  contentFormats: [],
  platforms: [],
  aspectRatios: [],
  videoLength: "",
  deadline: "",
  deadlineDate: "",
  priority: "",
  doneBefore: false,
  previousWorkApproach: "",
  contentToAvoid: [],
  customAvoid: "",
  hasReferences: false,
  referenceDetails: "",
  finalNotes: "",
};
