export const sectionIds = {
  workflows: "workflows",
  sprint: "sprint",
  proof: "proof",
  security: "security",
  pricing: "pricing",
  faq: "faq",
  contact: "contact"
} as const;

export type SectionId = (typeof sectionIds)[keyof typeof sectionIds];

export const sections = [
  { id: sectionIds.workflows, label: "Services" },
  { id: sectionIds.sprint, label: "Process" },
  { id: sectionIds.proof, label: "Proof" },
  { id: sectionIds.security, label: "Security" },
  { id: sectionIds.pricing, label: "Pricing" },
  { id: sectionIds.faq, label: "FAQ" },
  { id: sectionIds.contact, label: "Contact" }
] as const;
