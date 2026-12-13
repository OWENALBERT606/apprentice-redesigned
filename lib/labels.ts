export const opportunityKinds = {
  JOB: { label: "Job", plural: "Jobs" },
  TENDER: { label: "Tender", plural: "Tenders" },
  FUNDING: { label: "Funding", plural: "Funding" },
  OTHER: { label: "Opportunity", plural: "Other opportunities" },
} as const;

export const applicationKinds = {
  FUNDING: "Funding request",
  VOLUNTEER: "Volunteer",
  OPPORTUNITY: "Listing",
} as const;

export const applicationStatuses = {
  NEW: "New",
  REVIEWING: "Reviewing",
  ACCEPTED: "Accepted",
  DECLINED: "Declined",
} as const;

export const offerStatuses = {
  NEW: "New",
  CONTACTED: "Contacted",
  CONFIRMED: "Sponsoring",
  DECLINED: "Not going ahead",
} as const;

export const frequencies = {
  monthly: "Every month",
  yearly: "Once a year",
  once: "A single gift",
  unsure: "Not sure yet",
} as const;

/** "Age 9". Approximate, since only the year of birth is kept. */
export const ageFrom = (birthYear: number) =>
  `Age ${new Date().getUTCFullYear() - birthYear}`;

export const donationStatuses = {
  PLEDGED: "Pledged",
  RECEIVED: "Received",
  CANCELLED: "Cancelled",
} as const;

/** "April 22, 2026". Dates are stored without a time, so UTC is right. */
export const formatDate = (date: Date) =>
  date.toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });

/** "1,250" or "1,250.50". */
export const formatMoney = (amount: { toString(): string }) =>
  Number(amount).toLocaleString("en-US", {
    trailingZeroDisplay: "stripIfInteger",
    minimumFractionDigits: 2,
  } as Intl.NumberFormatOptions);

/** The value a date field in a form expects: "2026-04-22". */
export const dateValue = (date?: Date | null) =>
  date ? date.toISOString().slice(0, 10) : "";
