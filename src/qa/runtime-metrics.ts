export type RuntimeSample = Readonly<{ frameMs: number; activeEnemies: number; activeNpcs: number; activeEffects: number }>;
export type RuntimeSummary = Readonly<{ samples: number; averageFrameMs: number; p95FrameMs: number; maxFrameMs: number; averageActiveEntities: number; overBudgetFrames: number }>;

export function summarizeRuntime(samples: readonly RuntimeSample[], frameBudgetMs=16.67): RuntimeSummary {
  if (!Number.isFinite(frameBudgetMs) || frameBudgetMs<=0) throw new Error('frame budget must be positive');
  if (samples.length===0) return {samples:0,averageFrameMs:0,p95FrameMs:0,maxFrameMs:0,averageActiveEntities:0,overBudgetFrames:0};
  const frames=samples.map(s=>Math.max(0,Number.isFinite(s.frameMs)?s.frameMs:0)).sort((a,b)=>a-b);
  const totalEntities=samples.reduce((sum,s)=>sum+Math.max(0,s.activeEnemies)+Math.max(0,s.activeNpcs)+Math.max(0,s.activeEffects),0);
  return {samples:frames.length,averageFrameMs:frames.reduce((a,b)=>a+b,0)/frames.length,p95FrameMs:frames[Math.min(frames.length-1,Math.ceil(frames.length*.95)-1)],maxFrameMs:frames[frames.length-1],averageActiveEntities:totalEntities/frames.length,overBudgetFrames:frames.filter(v=>v>frameBudgetMs).length};
}
