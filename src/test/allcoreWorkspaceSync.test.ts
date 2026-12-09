import { describe, expect, it } from "vitest";
import { createRecordBaseline, getChangedRecords, parseWorkspaceRecords } from "@/lib/allcoreWorkspaceSync";

describe("ALLCORE shared workspace synchronization", () => {
  it("starts with no client or document records when Cloud is empty", () => {
    expect(parseWorkspaceRecords("[]")).toEqual([]);
    expect(parseWorkspaceRecords(null)).toEqual([]);
  });

  it("sends only new or changed records to Cloud", () => {
    const baseline = createRecordBaseline([{ id: "CL-001", name: "North office" }]);
    const current = [
      { id: "CL-001", name: "North office" },
      { id: "CL-002", name: "East office" },
    ];

    expect(getChangedRecords(current, baseline).map((record) => record.id)).toEqual(["CL-002"]);
  });
});