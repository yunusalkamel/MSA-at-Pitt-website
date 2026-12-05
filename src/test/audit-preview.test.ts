import { describe, it, expect } from "vitest";
import { auditDefaults, auditIds } from "@/design/audit-state";
import { auditReplacement } from "@/design/audit-copy";
import { cleanEventBlurb } from "@/hooks/useCalendarEvents";

describe("audit comparison", () => {
  it("has independent, unique change IDs with a complete all-on/off state", () => {
    expect(new Set(auditIds).size).toBe(auditIds.length);
    expect(Object.values(auditDefaults(true)).every(Boolean)).toBe(true);
    expect(Object.values(auditDefaults(false)).every(v => !v)).toBe(true);
  });
  it("changes only the selected copy treatment", () => {
    expect(auditReplacement("Contact_14", "Say Salam", {})).toBeUndefined();
    expect(auditReplacement("Contact_14", "Say Salam", {"faq-copy":true})).toBeUndefined();
    expect(auditReplacement("Contact_14", "Say Salam", {"contact-copy":true})).toBe("General questions");
  });
  it("keeps substantive details and links while dropping standalone filler", () => {
    expect(cleanEventBlurb("More details coming soon.\nFriday at 2 PM\n#msa #pitt\nRegister: https://example.com")).toBe("Friday at 2 PM\nRegister: https://example.com");
  });
});
