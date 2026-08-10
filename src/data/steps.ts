export const howItWorksSteps = [
  {
    number: "01",
    title: "Reach Out",
    description: "Contact the ministry and explain your situation.",
  },
  {
    number: "02",
    title: "Confirm Eligibility",
    description:
      "Assistance is intended for seniors on fixed incomes with no working air conditioner.",
  },
  {
    number: "03",
    title: "We Source the Unit",
    description:
      "Volunteers locate and purchase an appropriate air-conditioning unit.",
  },
  {
    number: "04",
    title: "Delivery and Installation",
    description:
      "The unit is personally delivered and installed at the senior’s home.",
  },
] as const;

export const assistanceProvided = [
  {
    title: "Sourcing",
    description: "Locating an appropriate air-conditioning unit for the home.",
  },
  {
    title: "Purchasing",
    description: "Purchasing the unit through the ministry’s volunteer process.",
  },
  {
    title: "Delivering",
    description: "Personally delivering the unit to the senior’s home.",
  },
  {
    title: "Installing",
    description: "Assisting with installation so the home can begin to cool.",
  },
] as const;

export const requestTimeline = [
  {
    id: "contact",
    title: "Contact the ministry",
    description: "Reach out by phone or email to begin the conversation.",
  },
  {
    id: "situation",
    title: "Share the household situation",
    description:
      "Tell us about the senior’s needs and current cooling circumstances.",
  },
  {
    id: "review",
    title: "Eligibility review",
    description:
      "The ministry reviews qualification based on senior status, fixed income, and cooling need.",
  },
  {
    id: "sourcing",
    title: "Unit sourcing",
    description:
      "Volunteers source and purchase an appropriate air-conditioning unit.",
  },
  {
    id: "delivery",
    title: "Delivery and installation",
    description:
      "The unit is personally delivered and installed with care and respect.",
  },
] as const;

export const missionActions = ["source", "purchase", "deliver", "install"] as const;

export const values = [
  {
    title: "Compassion",
    description:
      "We respond to real need with warmth, patience and genuine concern.",
  },
  {
    title: "Dignity",
    description:
      "Every visit and delivery is handled with respect for the senior and their home.",
  },
  {
    title: "Practical Action",
    description:
      "Relief means a working unit in place — sourced, delivered and installed.",
  },
  {
    title: "Community Care",
    description:
      "Neighbors helping neighbors so summers in Liberty County feel safer.",
  },
] as const;
