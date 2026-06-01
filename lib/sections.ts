export const sectionIds = {
  workflows: "workflows",
  sprint: "sprint",
  testimonials: "testimonials",
  security: "security",
  pricing: "pricing",
  faq: "faq",
  contact: "contact"
} as const;

export type SectionId = (typeof sectionIds)[keyof typeof sectionIds];

export const sections = [
  { id: sectionIds.workflows, label: "Solutions" },
  { id: sectionIds.sprint, label: "Process" },
  { id: sectionIds.testimonials, label: "Results" },
  { id: sectionIds.security, label: "Security" },
  { id: sectionIds.pricing, label: "Pricing" },
  { id: sectionIds.faq, label: "FAQ" },
  { id: sectionIds.contact, label: "Contact" }
] as const;
