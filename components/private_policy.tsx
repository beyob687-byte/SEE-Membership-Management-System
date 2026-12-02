import React, { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

interface Question {
  id: string;
  pillar: string;
  text: string;
  description: string;
  points: number;
}

const ASSESSMENT_QUESTIONS: Question[] = [
  {
    id: "mission_primacy",
    pillar: "1. Primacy of Social/Environmental Mission",
    text: "Our primary organizational mandate is to solve a systemic social or environmental challenge (rather than maximizing shareholder wealth).",
    description:
      "Social impact is intentionally integrated into our core business model and legal charter.",
    points: 25,
  },
  {
    id: "market_revenue",
    pillar: "2. Market-Based Revenue Model",
    text: "We generate a significant portion of our operational income through commercial trading (selling goods or fee-for-service).",
    description:
      "Unlike traditional NGOs/charities, we do not rely 100% on donor aid or philanthropic grants.",
    points: 20,
  },
  {
    id: "profit_reinvestment",
    pillar: "3. Profit Reinvestment & Asset Locking",
    text: "We reinvest 50% or more of our net profits/surplus back into scaling our social mission and community initiatives.",
    description:
      "Shareholder dividend distributions are strictly capped or subordinated to mission fulfillment.",
    points: 30,
  },
  {
    id: "impact_measurement",
    pillar: "4. Impact Tracking & Accountability",
    text: "We actively track and measure verified social/environmental outputs (e.g., jobs created, beneficiaries served) alongside financial ROI.",
    description:
      "Our governance is accountable to both our board and our target beneficiaries.",
    points: 15,
  },
  {
    id: "legal_registration",
    pillar: "5. Legal Commercial Registration",
    text: "We are legally registered (or actively registering) as a trading entity in Ethiopia (e.g., PLC, Share Company, Sole Proprietorship, Cooperative).",
    description:
      "Operating with a valid Commercial Registration / TIN under the Ethiopian Commercial Code.",
    points: 10,
  },
];

function PrivacyPolicyText({ className }: { className: string }) {
  return (
    <div className={className}>
      <p className="font-semibold text-slate-900">
        Collection &amp; Use of Information
      </p>
      <p>
        Social Enterprise Ethiopia (SEE) collects organizational, operational, and
        personal contact details (including National ID, TIN, and Commercial
        Registration documents) strictly for the purpose of evaluating membership
        eligibility, verifying social impact claims, and managing member services.
      </p>
      <p className="font-semibold text-slate-900">
        Data Security &amp; Access Control
      </p>
      <p>
        All uploaded documents and personal data are encrypted and restricted
        exclusively to authorized SEE Reviewers, Finance Staff, and System
        Administrators. Your sensitive financial and registration records will never
        be sold or shared with unauthorized third parties.
      </p>
      <p className="font-semibold text-slate-900">
        Public Directory Visibility
      </p>
      <p>
        Only organizations that pass verification and are approved as{" "}
        <strong>Verified Social Enterprise Members</strong> will have their
        approved organization profile published in the public SEE Directory.
      </p>
    </div>
  );
}

export function PrivatePolicyModal({
  onCancel,
  onAgree,
}: {
  onCancel: () => void;
  onAgree: () => void;
}) {
  const [agreed, setAgreed] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="membership-privacy-title"
      aria-describedby="membership-privacy-description"
      onCancel={(event) => {
        event.preventDefault();
        onCancel();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-2xl rounded-2xl border-0 bg-transparent p-0 shadow-2xl backdrop:bg-slate-950/60"
    >
      <div className="max-h-[90vh] overflow-y-auto rounded-2xl bg-white">
        <header className="flex items-start justify-between gap-4 bg-emerald-800 px-6 py-5 text-white sm:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-200">
              Social Enterprise Ethiopia
            </p>
            <h2
              id="membership-privacy-title"
              className="mt-1 text-xl font-bold sm:text-2xl"
            >
              Data Privacy Policy
            </h2>
            <p
              id="membership-privacy-description"
              className="mt-2 text-sm text-emerald-100"
            >
              Review and accept this policy before continuing to registration.
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close privacy policy"
            className="rounded-lg p-2 text-emerald-100 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        <div className="space-y-5 p-5 sm:p-8">
          <PrivacyPolicyText className="max-h-[42vh] space-y-3 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm leading-relaxed text-slate-700" />

          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-4 transition hover:bg-slate-50">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(event) => setAgreed(event.target.checked)}
              className="mt-1 h-5 w-5 shrink-0 rounded border-slate-300 text-emerald-700 focus:ring-emerald-600"
            />
            <span className="text-sm leading-relaxed text-slate-700">
              I have read and agree to the{" "}
              <span className="font-semibold text-slate-900">
                SEE Data Privacy Policy
              </span>{" "}
              and consent to the processing of my information for membership
              registration and assessment.
            </span>
          </label>

          <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-4 sm:flex-row">
            <button
              type="button"
              onClick={onCancel}
              className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!agreed}
              onClick={() => {
                if (agreed) onAgree();
              }}
              className={`rounded-xl px-5 py-3 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 ${
                agreed
                  ? "bg-emerald-700 text-white shadow-sm hover:bg-emerald-800"
                  : "cursor-not-allowed bg-slate-200 text-slate-400"
              }`}
            >
              Agree &amp; Continue
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}

export default function SEEligibilityAssessmentPage() {
  const [step, setStep] = useState<"privacy" | "quiz">("privacy");
  const [agreedToPrivacy, setAgreedToPrivacy] = useState<boolean>(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, boolean>>({});

  const handleToggleQuestion = (id: string) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleSubmit = () => {
    const totalScore = ASSESSMENT_QUESTIONS.reduce((sum, question) => {
      return selectedAnswers[question.id] ? sum + question.points : sum;
    }, 0);

    const isSocialEnterprise = totalScore > 50;

    // Available for your next step (API call, state save, or router.push)
    const assessmentPayload = {
      agreedToPrivacy,
      selectedAnswers,
      totalScore,
      isSocialEnterprise,
    };

    console.log("Assessment submitted:", assessmentPayload);
    alert("Submission successful!");
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="bg-emerald-800 px-8 py-6 text-white">
          <p className="text-emerald-200 text-xs font-semibold uppercase tracking-wider">
            Social Enterprise Ethiopia (SEE)
          </p>
          <h1 className="text-2xl font-bold mt-1">
            Membership Pre-Qualification &amp; Classification
          </h1>
          <p className="text-emerald-100 text-sm mt-1">
            Complete the privacy agreement and checklist below.
          </p>
        </div>
[12/1/2026 11:13 PM] Eyob Ibt: {/* STEP 1: PRIVACY POLICY */}
        {step === "privacy" && (
          <div className="p-8 space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">
                1. Data Privacy &amp; Confidentiality Policy
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Please review and accept our data handling terms to continue.
              </p>
            </div>

            <PrivacyPolicyText className="bg-slate-50 border border-slate-200 rounded-xl p-5 h-64 overflow-y-auto text-sm text-slate-700 space-y-3 leading-relaxed" />

            <label className="flex items-start space-x-3 cursor-pointer p-4 rounded-xl border border-slate-200 hover:bg-slate-50 transition">
              <input
                type="checkbox"
                checked={agreedToPrivacy}
                onChange={(e) => setAgreedToPrivacy(e.target.checked)}
                className="mt-1 h-5 w-5 rounded border-slate-300 text-emerald-700 focus:ring-emerald-600"
              />
              <span className="text-sm text-slate-700">
                I have read and agree to the{" "}
                <span className="font-semibold text-slate-900">
                  SEE Data Privacy Policy
                </span>{" "}
                and consent to the processing of my organization&apos;s information for
                membership assessment.
              </span>
            </label>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setStep("quiz")}
                disabled={!agreedToPrivacy}
                className={`px-6 py-3 rounded-xl font-medium text-sm transition ${
                  agreedToPrivacy
                    ? "bg-emerald-700 text-white hover:bg-emerald-800 shadow-sm"
                    : "bg-slate-200 text-slate-400 cursor-not-allowed"
                }`}
              >
                Agree &amp; Continue &rarr;
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: CHECKBOX ASSESSMENT */}
        {step === "quiz" && (
          <div className="p-8 space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-xl font-semibold text-slate-900">
                2. Organization Checklist
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Check all statements that accurately describe your organization.
              </p>
            </div>
[12/1/2026 11:13 PM] Eyob Ibt: <div className="space-y-4">
              {ASSESSMENT_QUESTIONS.map((q) => {
                const isChecked = !!selectedAnswers[q.id];
                return (
                  <label
                    key={q.id}
                    className={`flex items-start space-x-4 p-4 rounded-xl border transition cursor-pointer ${
                      isChecked
                        ? "border-emerald-600 bg-emerald-50/40"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleToggleQuestion(q.id)}
                      className="mt-1 h-5 w-5 rounded border-slate-300 text-emerald-700 focus:ring-emerald-600"
                    />
                    <div className="flex-1">
                      <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                        {q.pillar}
                      </span>
                      <p className="text-sm font-medium text-slate-900 mt-1">
                        {q.text}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">{q.description}</p>
                    </div>
                  </label>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setStep("privacy")}
                className="text-sm text-slate-500 hover:text-slate-800"
              >
                &larr; Back to Privacy Policy
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                className="px-6 py-3 rounded-xl bg-emerald-700 text-white font-medium text-sm hover:bg-emerald-800 shadow-sm transition"
              >
                Submit
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}