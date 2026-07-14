import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import { AUDIO } from './audioMap';
import { Word } from './types';

// Pronunciation ships as pre-generated eSpeak-NG (Eastern Armenian) clips,
// bundled and keyed by word id in AUDIO (see scripts/gen-audio.sh). iOS has no
// Armenian system TTS voice, so live synthesis produced nothing — bundling is
// the only way to have Armenian audio, and it works fully offline.

// Configure the audio session once so clips are heard even with the mute switch
// on or the screen locked (the default category silences both). Best-effort and
// idempotent; a failure clears the latch so the next tap retries.
let audioModeReady: Promise<void> | null = null;
function ensureAudioMode(): Promise<void> {
  if (!audioModeReady) {
    audioModeReady = setAudioModeAsync({ playsInSilentMode: true }).catch(() => {
      audioModeReady = null;
    });
  }
  return audioModeReady;
}

// One player at a time. Removing the previous one stops any clip still playing
// (so a fresh tap always restarts cleanly) and frees the native resource;
// recreating per tap without removing would leak players.
let player: AudioPlayer | null = null;

export async function playWord(word: Word): Promise<void> {
  const source = AUDIO[word.id];
  if (source == null) return; // every id has a clip (harness-guarded); no-op otherwise
  if (__DEV__) console.log('AUDIO_SRC', word.id, 'clip');
  await ensureAudioMode();
  if (player) player.remove();
  player = createAudioPlayer(source);
  player.play();
}
