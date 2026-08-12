import { describe, expect, test } from "bun:test";
import { repositoryActionSkipReason } from "../src/lib/repositoryActions";
import type { RepoRow } from "../src/types";

function cleanRow(patch: Partial<RepoRow> = {}): RepoRow {
  return {
    folder: "/tmp/example",
    repo: "example",
    branch: "main",
    status: "Clean",
    remote: "upToDate",
    isDirty: false,
    hasConflicts: false,
    isDetached: false,
    error: null,
    loaded: true,
    refreshing: false,
    acting: false,
    actingVerb: null,
    note: null,
    ...patch,
  };
}

describe("repository action eligibility", () => {
  test("allows a clean repository with an upstream", () => {
    expect(repositoryActionSkipReason(cleanRow())).toBeNull();
  });

  test("skips a clean repository with no upstream", () => {
    expect(repositoryActionSkipReason(cleanRow({ remote: "noUpstream" }))).toBe(
      "no upstream branch configured",
    );
  });

  test("continues to skip other unsafe repository states", () => {
    expect(repositoryActionSkipReason(cleanRow({ isDirty: true, status: "Dirty" }))).toBe(
      "uncommitted changes",
    );
    expect(repositoryActionSkipReason(cleanRow({ hasConflicts: true, status: "Conflict" }))).toBe(
      "unresolved merge conflicts",
    );
    expect(repositoryActionSkipReason(cleanRow({ isDetached: true, status: "Detached" }))).toBe(
      "detached HEAD",
    );
    expect(repositoryActionSkipReason(cleanRow({ status: "Error", error: "not a repository" }))).toBe(
      "not a repository",
    );
  });
});
