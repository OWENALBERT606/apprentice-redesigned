/** Campaigns and stories share the same dashboard pages. */
export const postSections = {
  campaigns: { kind: "CAMPAIGN", title: "Campaigns", one: "campaign" },
  stories: { kind: "STORY", title: "Stories", one: "story" },
} as const;

export const findSection = (name: string) =>
  Object.hasOwn(postSections, name)
    ? postSections[name as keyof typeof postSections]
    : undefined;
