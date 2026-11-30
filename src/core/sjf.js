import { runEngine } from './engine.js';
export function simulateSJF(processes) {
  return runEngine(processes, { preemptive: false, key: (p) => p.burst });
}
