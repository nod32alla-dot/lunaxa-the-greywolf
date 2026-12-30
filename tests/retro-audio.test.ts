import { test } from 'node:test';
import assert from 'node:assert/strict';
import { RetroAudio } from '../src/audio/retro-audio';

test('audio starts muted=false and toggleMute alternates state',()=>{
 const audio=new RetroAudio();
 assert.equal(audio.muted,false);
 assert.equal(audio.toggleMute(),true);
 assert.equal(audio.toggleMute(),false);
 audio.dispose();
});
test('tone and effect are safe before browser audio is available',()=>{
 const audio=new RetroAudio();
 assert.doesNotThrow(()=>audio.tone(440,.05));
 assert.doesNotThrow(()=>audio.effect('swing'));
 audio.dispose();
});