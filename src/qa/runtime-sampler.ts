export type RuntimeSample = Readonly<{ frameMs: number; activeEntities: number; enemies: number; effects: number }>;
export type RuntimeReport = Readonly<{
  sampleCount: number;
  averageFrameMs: number;
  p50FrameMs: number;
  p95FrameMs: number;
  p99FrameMs: number;
  estimatedFps: number;
  peakEntities: number;
  peakEnemies: number;
  peakEffects: number;
}>;
const percentile = (values: readonly number[], p: number): number => {
  if (!values.length) return 0;
  const sorted = [...values].sort((a,b)=>a-b);
  return sorted[Math.min(sorted.length-1, Math.max(0, Math.ceil(p*sorted.length)-1))];
};

/** Small bounded sampler. It stores numeric snapshots only, never Phaser objects. */
export class RuntimeSampler {
  private samples: RuntimeSample[] = [];
  constructor(readonly capacity = 180) {
    if (!Number.isInteger(capacity) || capacity < 1) throw new RangeError('capacity must be a positive integer');
  }
  record(sample: RuntimeSample): void {
    const safe: RuntimeSample = {
      frameMs: Math.max(0, Number.isFinite(sample.frameMs) ? sample.frameMs : 0),
      activeEntities: Math.max(0, Math.floor(Number.isFinite(sample.activeEntities) ? sample.activeEntities : 0)),
      enemies: Math.max(0, Math.floor(Number.isFinite(sample.enemies) ? sample.enemies : 0)),
      effects: Math.max(0, Math.floor(Number.isFinite(sample.effects) ? sample.effects : 0))
    };
    this.samples.push(safe);
    if (this.samples.length > this.capacity) this.samples.shift();
  }
  snapshot(): RuntimeReport {
    const frames = this.samples.map(sample=>sample.frameMs);
    const averageFrameMs = frames.length ? frames.reduce((sum,value)=>sum+value,0)/frames.length : 0;
    return {
      sampleCount: this.samples.length,
      averageFrameMs,
      p50FrameMs: percentile(frames,.5),
      p95FrameMs: percentile(frames,.95),
      p99FrameMs: percentile(frames,.99),
      estimatedFps: averageFrameMs > 0 ? 1000/averageFrameMs : 0,
      peakEntities: Math.max(0,...this.samples.map(sample=>sample.activeEntities)),
      peakEnemies: Math.max(0,...this.samples.map(sample=>sample.enemies)),
      peakEffects: Math.max(0,...this.samples.map(sample=>sample.effects))
    };
  }
  clear(): void { this.samples = []; }
}
