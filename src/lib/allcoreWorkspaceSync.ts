export type WorkspaceRecord = { id: string; [key: string]: unknown };

export function parseWorkspaceRecords(value: string | null): WorkspaceRecord[] {
  if (!value) return [];

  try {
    const parsed: unknown = JSON.parse(value);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (record): record is WorkspaceRecord =>
        typeof record === "object" &&
        record !== null &&
        "id" in record &&
        typeof record.id === "string",
    );
  } catch {
    return [];
  }
}

export function createRecordBaseline(records: WorkspaceRecord[]): Map<string, string> {
  return new Map(records.map((record) => [record.id, JSON.stringify(record)]));
}

export function getChangedRecords(
  records: WorkspaceRecord[],
  baseline: ReadonlyMap<string, string>,
): WorkspaceRecord[] {
  return records.filter((record) => baseline.get(record.id) !== JSON.stringify(record));
}