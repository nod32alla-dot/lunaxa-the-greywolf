/** Small, lazy Web Audio synthesizer. No external audio files. */
export class RetroAudio {
  private context: AudioContext | null = null;
  muted = false;
  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    const Ctor = window.AudioContext || (window as any).webkitAudioContext;
    if (!Ctor) return null;
    try { this.context ??= new Ctor(); if (this.context.state === 'suspended') void this.context.resume(); return this.context; }
    catch { return null; }
  }
  toggleMute(): boolean { this.muted = !this.muted; return this.muted; }
  tone(frequency: number, duration = .08, type: OscillatorType = 'triangle', volume = .035): void {
    const c=this.getContext(); if(!c || !Number.isFinite(frequency) || duration<=0) return;
    const osc=c.createOscillator(), gain=c.createGain();
    osc.type=type; osc.frequency.setValueAtTime(Math.max(30,frequency),c.currentTime);
    gain.gain.setValueAtTime(Math.max(.001,volume),c.currentTime);
    gain.gain.exponentialRampToValueAtTime(.0001,c.currentTime+Math.max(.025,duration));
    osc.connect(gain);gain.connect(c.destination);osc.start();osc.stop(c.currentTime+duration+.01);
  }
  effect(name:'swing'|'hit'|'hurt'|'pickup'|'level'|'dialogue'|'chest'): void {
    const notes:Record<string,number[]>={swing:[240,150],hit:[115,75],hurt:[145,90],pickup:[660,880],level:[440,587,784,1046],dialogue:[520],chest:[330,494,740]};
    const sequence=notes[name]; if(!sequence)return;
    sequence.forEach((f,i)=>setTimeout(()=>this.tone(f,name==='level'?.12:.07,name==='swing'?'sawtooth':'square',.025),i*75));
  }
  dispose(): void { if(this.context){void this.context.close();this.context=null;} }
}