import type { App } from "../type.js";

/** What waits for the owner: assumptions, recommendations and gaps that are still written in the code, and the use cases that are only skeletons (`Planned`). */
export type Queue = { assumptions: number; recommendations: number; gaps: number; planned: number };

export function countQueue(app: App): Queue {
  const count = (kind: string): number => app.markers.filter((marker) => marker.kind === kind).length;
  return { assumptions: count("Assumption"), recommendations: count("Recommendation"), gaps: count("Gap"), planned: count("Planned") };
}

export function printQueue(queue: Queue): string {
  return `waiting for the owner: ${queue.assumptions} assumption(s), ${queue.recommendations} recommendation(s), ${queue.gaps} gap(s); ${queue.planned} planned skeleton(s)\n`;
}
