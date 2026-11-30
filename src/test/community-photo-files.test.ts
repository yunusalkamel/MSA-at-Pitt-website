import { existsSync } from "node:fs";
import { expect, it } from "vitest";
import { communityPhoto, fullCommunityLibrary } from "@/data/communityPhotos";

it("resolves every community photo ID to a published image", () => {
  for (const id of fullCommunityLibrary) {
    const { src } = communityPhoto(id);
    expect(existsSync("public" + src), src).toBe(true);
  }
});
