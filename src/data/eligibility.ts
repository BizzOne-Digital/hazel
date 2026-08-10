export const eligibilityCriteria = [
  {
    id: "senior",
    title: "Senior resident",
    description: "The applicant must be a senior.",
  },
  {
    id: "fixed-income",
    title: "Living on a fixed income",
    description: "The applicant must live on a fixed income.",
  },
  {
    id: "no-ac",
    title: "No working air conditioner",
    description: "The applicant must have no working air conditioner.",
  },
] as const;

export const eligibilityNotice =
  "Only one unit may be provided per household. Assistance is subject to qualification and unit availability.";

export const eligibilityFinalNote =
  "Final eligibility and assistance depend on confirmation by Operation Air Ministry and available resources.";

export const eligibilitySummary =
  "To qualify, the applicant must be a senior living on a fixed income and must not have a working air conditioner. Only one unit may be given per household.";
