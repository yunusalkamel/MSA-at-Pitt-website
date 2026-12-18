import { describe, it, expect } from "vitest";
import { cleanEventBlurb } from "@/hooks/useCalendarEvents";

describe("calendar copy", () => {
  it("keeps substantive details and links while dropping standalone filler", () => {
    expect(cleanEventBlurb("More details coming soon.\nFriday at 2 PM\n#msa #pitt\nRegister: https://example.com")).toBe("Friday at 2 PM\nRegister: https://example.com");
  });
});
