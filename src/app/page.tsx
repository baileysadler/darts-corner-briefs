"use client";

import { useBriefForm } from "@/hooks/useBriefForm";
import Header from "@/components/Header";
import ProgressBar from "@/components/ProgressBar";
import StepContainer from "@/components/StepContainer";
import ReviewScreen from "@/components/ReviewScreen";
import BriefOutput from "@/components/BriefOutput";
import Step1ProductInfo from "@/components/steps/Step1ProductInfo";
import Step2CampaignGoal from "@/components/steps/Step2CampaignGoal";
import Step3AudienceTone from "@/components/steps/Step3AudienceTone";
import Step4FormatPlatform from "@/components/steps/Step4FormatPlatform";
import Step5Timeline from "@/components/steps/Step5Timeline";
import Step6FinalDetails from "@/components/steps/Step6FinalDetails";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Home() {
  const {
    formData,
    updateField,
    currentStep,
    direction,
    totalSteps,
    validationMessage,
    nextStep,
    prevStep,
    goToStep,
    showReview,
    showOutput,
    generatedBrief,
    generateBrief,
    resetForm,
  } = useBriefForm();

  const renderStep = () => {
    const props = { formData, updateField };
    switch (currentStep) {
      case 0: return <Step1ProductInfo {...props} />;
      case 1: return <Step2CampaignGoal {...props} />;
      case 2: return <Step3AudienceTone {...props} />;
      case 3: return <Step4FormatPlatform {...props} />;
      case 4: return <Step5Timeline {...props} />;
      case 5: return <Step6FinalDetails {...props} />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-brand-surface">
      <Header />

      <main className="max-w-3xl mx-auto px-6 py-8">
        {/* Show brief output */}
        {showOutput && generatedBrief ? (
          <BriefOutput brief={generatedBrief} onNewBrief={resetForm} />
        ) : showReview ? (
          /* Show review screen */
          <div className="space-y-6">
            <ReviewScreen
              formData={formData}
              onEdit={goToStep}
              onSubmit={generateBrief}
            />
            {validationMessage && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-sm text-amber-800">
                {validationMessage}
              </div>
            )}
            <button
              type="button"
              onClick={prevStep}
              className="flex items-center gap-1 text-sm text-brand-muted hover:text-brand-dark
                         transition-colors cursor-pointer"
            >
              <ChevronLeft size={16} />
              Back to form
            </button>
          </div>
        ) : (
          /* Show form steps */
          <div className="space-y-8">
            <ProgressBar currentStep={currentStep} totalSteps={totalSteps} />

            <StepContainer stepKey={currentStep} direction={direction}>
              {renderStep()}
            </StepContainer>

            {/* Validation message */}
            {validationMessage && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-sm text-amber-800 animate-pulse">
                {validationMessage}
              </div>
            )}

            {/* Navigation buttons */}
            <div className="flex items-center justify-between pt-4">
              <button
                type="button"
                onClick={prevStep}
                disabled={currentStep === 0}
                className={`flex items-center gap-1 px-5 py-3 rounded-xl text-sm font-semibold
                           transition-all cursor-pointer
                  ${
                    currentStep === 0
                      ? "opacity-0 pointer-events-none"
                      : "text-brand-muted hover:text-brand-dark hover:bg-white border border-transparent hover:border-brand-border"
                  }
                `}
              >
                <ChevronLeft size={16} />
                Back
              </button>

              <button
                type="button"
                onClick={nextStep}
                className="flex items-center gap-1 px-8 py-3 rounded-xl bg-brand-red text-white
                           text-sm font-semibold hover:bg-brand-red-hover transition-colors cursor-pointer"
              >
                {currentStep === totalSteps - 1 ? "Review Brief" : "Continue"}
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
