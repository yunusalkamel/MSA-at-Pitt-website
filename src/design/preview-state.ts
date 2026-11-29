import { createContext, useContext } from "react";
import { useLocation } from "react-router-dom";

export type ReviewChoices = Record<string, boolean>;
export const REVIEW_STORAGE = "msa-balanced-preview-v1";
export const reviewKey = (path: string, section: string) => `${path}::${section}`;
export const reviewOn = (choices: ReviewChoices, path: string, section: string) =>
  choices[reviewKey(path, section)] ?? choices["*::default"] ?? true;

export function readReviewChoices(raw: string | null): ReviewChoices {
  try {
    const value = JSON.parse(raw || "{}");
    if (!value || typeof value !== "object" || Array.isArray(value)) return {};
    const choices: ReviewChoices = {};
    for (const [key, on] of Object.entries(value)) {
      if (key.length < 180 && key.includes("::") && typeof on === "boolean") choices[key] = on;
    }
    return choices;
  } catch { return {}; }
}

export const DesignReview = createContext<{ enabled: boolean; further: boolean; campus?: boolean; agenda?: boolean; on: (path: string, section: string) => boolean }>({
  enabled: false,
  further: false,
  on: (_path: string, _section: string) => false,
});
export const useDesignReview = () => useContext(DesignReview);
export function useSectionReview(section: string) {
  const review = useDesignReview();
  const { pathname } = useLocation();
  return review.enabled && review.on(pathname, section);
}
export function useFurtherReview(section: string) {
  const review = useDesignReview();
  const { pathname } = useLocation();
  return review.enabled && review.further && review.on(pathname, section);
}
