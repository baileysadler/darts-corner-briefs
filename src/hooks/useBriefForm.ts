"use client";

import { useState, useCallback } from "react";
import { BriefFormData, GeneratedBrief, initialFormData } from "@/lib/types";
import { generateRef } from "@/lib/generateRef";

const TOTAL_STEPS = 6;

interface ValidationResult {
  valid: boolean;
  message: string;
}

function validateStep(step: number, data: BriefFormData): ValidationResult {
  switch (step) {
    case 0:
      if (!data.productName.trim()) return { valid: false, message: "Please enter a product name" };
      if (!data.brand) return { valid: false, message: "Please select a brand" };
      if (!data.category) return { valid: false, message: "Please select a product category" };
      return { valid: true, message: "" };
    case 1:
      if (data.contentTypes.length === 0) return { valid: false, message: "Please select at least one content type" };
      if (!data.mainGoal) return { valid: false, message: "Please select a main goal" };
      if (data.hasOffer && !data.offerDetails.trim()) return { valid: false, message: "Please describe the offer or toggle it off" };
      return { valid: true, message: "" };
    case 2:
      if (data.targetAudience.length === 0) return { valid: false, message: "Please select at least one target audience" };
      if (!data.contentTone) return { valid: false, message: "Please select a content tone" };
      if (!data.ageRange) return { valid: false, message: "Please select an age range" };
      return { valid: true, message: "" };
    case 3:
      if (data.contentFormats.length === 0) return { valid: false, message: "Please select at least one content format" };
      if (data.platforms.length === 0) return { valid: false, message: "Please select at least one platform" };
      if (data.aspectRatios.length === 0) return { valid: false, message: "Please select at least one aspect ratio" };
      return { valid: true, message: "" };
    case 4:
      if (!data.deadline) return { valid: false, message: "Please select a deadline" };
      if (!data.priority) return { valid: false, message: "Please select a priority level" };
      if (data.deadline === "Custom Date" && !data.deadlineDate) return { valid: false, message: "Please select a date" };
      return { valid: true, message: "" };
    case 5:
      if (!data.finalNotes.trim()) return { valid: false, message: "Please add some details about what you'd like this content to look and feel like" };
      return { valid: true, message: "" };
    default:
      return { valid: true, message: "" };
  }
}

export function useBriefForm() {
  const [formData, setFormData] = useState<BriefFormData>(initialFormData);
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [validationMessage, setValidationMessage] = useState("");
  const [generatedBrief, setGeneratedBrief] = useState<GeneratedBrief | null>(null);
  const [showReview, setShowReview] = useState(false);
  const [showOutput, setShowOutput] = useState(false);

  const updateField = useCallback(<K extends keyof BriefFormData>(field: K, value: BriefFormData[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setValidationMessage("");
  }, []);

  const nextStep = useCallback(() => {
    const result = validateStep(currentStep, formData);
    if (!result.valid) {
      setValidationMessage(result.message);
      return;
    }
    setValidationMessage("");
    if (currentStep === TOTAL_STEPS - 1) {
      setDirection(1);
      setShowReview(true);
    } else {
      setDirection(1);
      setCurrentStep((prev) => prev + 1);
    }
  }, [currentStep, formData]);

  const prevStep = useCallback(() => {
    setValidationMessage("");
    if (showReview) {
      setShowReview(false);
      return;
    }
    if (currentStep > 0) {
      setDirection(-1);
      setCurrentStep((prev) => prev - 1);
    }
  }, [currentStep, showReview]);

  const goToStep = useCallback((step: number) => {
    setShowReview(false);
    setDirection(-1);
    setCurrentStep(step);
    setValidationMessage("");
  }, []);

  const generateBrief = useCallback(() => {
    const brief: GeneratedBrief = {
      referenceNumber: generateRef(),
      formData: { ...formData },
      generatedAt: new Date().toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setGeneratedBrief(brief);
    setShowOutput(true);
    setShowReview(false);
  }, [formData]);

  const resetForm = useCallback(() => {
    setFormData(initialFormData);
    setCurrentStep(0);
    setDirection(1);
    setValidationMessage("");
    setGeneratedBrief(null);
    setShowReview(false);
    setShowOutput(false);
  }, []);

  return {
    formData,
    updateField,
    currentStep,
    direction,
    totalSteps: TOTAL_STEPS,
    validationMessage,
    nextStep,
    prevStep,
    goToStep,
    showReview,
    showOutput,
    generatedBrief,
    generateBrief,
    resetForm,
  };
}
