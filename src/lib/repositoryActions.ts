import type { RepoRow } from "../types";

/**
 * Returns why a repository must be skipped for pull, push, and sync actions.
 * A null result means the action is safe to attempt.
 */
export function repositoryActionSkipReason(row: RepoRow): string | null {
  if (row.hasConflicts) return "unresolved merge conflicts";
  if (row.isDirty) return "uncommitted changes";
  if (row.isDetached) return "detached HEAD";
  if (row.status === "Error") return row.error ?? "repository error";
  if (row.remote === "noUpstream") return "no upstream branch configured";
  return null;
}
