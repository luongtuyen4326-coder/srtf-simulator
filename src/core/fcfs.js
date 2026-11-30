import { runEngine } from './engine.js';
export function simulateFCFS(processes) {
  return runEngine(processes, { preemptive: false, key: (p) => p.arrival });
}
