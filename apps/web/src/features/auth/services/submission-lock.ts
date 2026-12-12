/** Coalesces overlapping submit events into one in-flight operation. */
export function createSubmissionLock() {
  let isLocked = false;

  return {
    async run<T>(operation: () => Promise<T>): Promise<T | undefined> {
      if (isLocked) return undefined;
      isLocked = true;
      try {
        return await operation();
      } finally {
        isLocked = false;
      }
    },
  };
}
