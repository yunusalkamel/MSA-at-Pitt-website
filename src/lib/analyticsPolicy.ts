import { isPublicSiteOrigin } from "@/config/site";
import { safePage } from "../../shared/traffic.js";

export const consentKey = "msa-analytics";
export const clarityConsentKey = "msa-clarity-consent";
export const clarityId = import.meta.env.VITE_CLARITY_PROJECT_ID || "zjhbwa68n4";

export const productionPublic = import.meta.env.PROD && isPublicSiteOrigin(location.origin) &&
  !/^\/(?:admin|owner|auth)(?:\/|$)/i.test(location.pathname) &&
  !new URLSearchParams(location.search).has("code") &&
  !/(?:access_token|error_description)=/.test(location.hash);

let optInRequired: boolean | null = null;
const preferenceListeners = new Set<() => void>();

export function getOptInRequirement() { return optInRequired; }
export function setOptInRequirement(required: boolean) {
  if (required === optInRequired) return;
  optInRequired = required;
  preferenceListeners.forEach(listener => listener());
}
export function subscribeOptInRequirement(listener: () => void) {
  preferenceListeners.add(listener);
  return () => { preferenceListeners.delete(listener); };
}

export function consentGiven(key = consentKey) {
  try {
    const preference = localStorage.getItem(key);
    return preference === "yes" || (preference === null && optInRequired === false);
  } catch { return false; }
}

export function clarityPage(url: URL | Location) {
  return !!safePage(url.pathname) && !["/gallery/album", "/join"].includes(safePage(url.pathname) || "") && ![...new URLSearchParams(url.search).keys()].some(key =>
    /^(?:code|token|access_token|id_token|email|password|error_description)$/i.test(key)) &&
    !/(?:access_token|error_description)=/.test(url.hash);
}
