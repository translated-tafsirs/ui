// Tests the QUL data contract and clock-based word selection without live media.
import test from 'node:test';
import assert from 'node:assert/strict';
import {makeTrack, activeWord, withinTrack, canHighlightWords} from '../frontend/recitation/data.mjs';
const resolveAudio = url => '/media/' + url.split('/').at(-1);
const audio_url = 'https://example.invalid/001001.mp3';
const ayahs = {'1:1': {audio_url, surah_number: 1, ayah_number: 1, segments: [[1,0,1000],[2,1100,2000]]}};
const surahs = {'1': {audio_url, surah_number: 1}};
const segments = {'1:2': {timestamp_from: 3000, timestamp_to: 6000, segments: [[1,3100,4000],[2,4100,5900]]}};
test('ayah-relative timing and gaps', () => {
  const track = makeTrack({mode:'ayah',ayahs,resolveAudio},'1:1');
  assert.equal(track.audioUrl,'/media/001001.mp3');
  assert.equal(track.endMs,null);
  assert.equal(activeWord(track,999),1);
  assert.equal(activeWord(track,1000),null);
  assert.equal(activeWord(track,1100),2);
  assert.equal(canHighlightWords(track,[1,2]),true);
  assert.equal(canHighlightWords(track,[1,2,3]),false);
});
test('surah times stay absolute', () => {
  const track = makeTrack({mode:'surah',surahs,segments,resolveAudio},'1:2');
  assert.equal(track.startMs,3000);
  assert.equal(activeWord(track,3100),1);
  assert.equal(activeWord(track,100),null);
  assert.equal(withinTrack(track,5999),true);
  assert.equal(withinTrack(track,6000),false);
});
test('missing/overlapping timing falls back to audio only', () => {
  for (const timing of [undefined, [[1,0,500],[2,400,900]], [[1,0,-1]]]) {
    const track = makeTrack({mode:'ayah',ayahs:{'1:1':{audio_url,segments:timing}},resolveAudio},'1:1');
    assert.deepEqual(track.words,[]);
    assert.equal(activeWord(track,100),null);
  }
});
test('missing media, invalid identity and bounds fail', () => {
  assert.throws(()=>makeTrack({mode:'ayah',ayahs,resolveAudio},'1:2'));
  assert.throws(()=>makeTrack({mode:'ayah',ayahs,resolveAudio},'0:1'));
  assert.throws(()=>makeTrack({mode:'surah',surahs,segments:{'1:2':{timestamp_from:10,timestamp_to:5}},resolveAudio},'1:2'));
  assert.throws(()=>makeTrack({mode:'ayah',ayahs:{'1:1':{audio_url,ayah_number:2}},resolveAudio},'1:1'));
});

import {RecitationPlayer} from '../frontend/recitation/player.mjs';
class FakeAudio extends EventTarget {
  readyState=1; duration=10; paused=true; currentTime=0; src=''; ended=false;
  getAttribute() { return this.src; }
  load() {}
  pause() { this.paused=true; this.dispatchEvent(new Event('pause')); }
  async play() { this.paused=false; }
}
globalThis.requestAnimationFrame = () => 1;
globalThis.cancelAnimationFrame = () => {};
test('player seeks on media clock, advances contiguous surah intervals, then stops', async () => {
  const audio = new FakeAudio();
  const states = [];
  const player = new RecitationPlayer(audio, {onHighlight: (...args)=>states.push(args)});
  const first = {key:'1:1',mode:'surah',audioUrl:'/media/001.mp3',startMs:1000,endMs:3000,words:[{position:1,fromMs:1000,toMs:2000}]};
  const second = {key:'1:2',mode:'surah',audioUrl:first.audioUrl,startMs:3000,endMs:5000,words:[{position:1,fromMs:3000,toMs:4000}]};
  await player.play([first,second]);
  assert.equal(audio.currentTime,1);
  assert.deepEqual(states.at(-1),['1:1',1]);
  audio.currentTime=3.1; audio.dispatchEvent(new Event('timeupdate'));
  assert.equal(player.track.key,'1:2');
  assert.equal(audio.currentTime,3.1);
  assert.deepEqual(states.at(-1),['1:2',1]);
  audio.currentTime=5; audio.dispatchEvent(new Event('timeupdate'));
  assert.equal(audio.paused,true);
  assert.equal(player.track,null);
  assert.deepEqual(states.at(-1),[null,null]);
  player.destroy();
});
test('repeat restarts individual ayah and destroy clears state', async () => {
  const audio = new FakeAudio();
  const player = new RecitationPlayer(audio);
  const track = makeTrack({mode:'ayah',ayahs,resolveAudio},'1:1');
  await player.play([track],{repeat:true});
  audio.currentTime=10; audio.dispatchEvent(new Event('ended'));
  await Promise.resolve();
  assert.equal(audio.currentTime,0);
  assert.equal(player.track.key,'1:1');
  player.destroy();
  assert.equal(player.track,null);
  assert.equal(audio.paused,true);
});
