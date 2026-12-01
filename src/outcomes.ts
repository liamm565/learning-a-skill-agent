/**
 * Learning reads a finished piece of work as a problem plus a before and an after.
 * The sample is text. It is not a photo archive.
 */

export type Outcome = {
  topic: string;
  problem: string;
  before: string;
  after: string;
};

export function sampleOutcome(outcomes: Outcome[], topic: string): Outcome | null {
  const key = topic.trim().toLowerCase();
  return outcomes.find((item) => item.topic === key) ?? null;
}
