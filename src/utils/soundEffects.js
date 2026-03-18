import {Platform} from 'react-native';
import Sound from 'react-native-sound';

export const SOUND_KEYS = {
  bottleSpin: 'bottleSpin',
  coinFlip: 'coinFlip',
  guessHint: 'guessHint',
  guessWin: 'guessWin',
  rpsRound: 'rpsRound',
};

const SOUND_FILES = {
  [SOUND_KEYS.bottleSpin]: 'bottle_spin.wav',
  [SOUND_KEYS.coinFlip]: 'coin_flip.wav',
  [SOUND_KEYS.guessHint]: 'guess_hint.wav',
  [SOUND_KEYS.guessWin]: 'guess_win.wav',
  [SOUND_KEYS.rpsRound]: 'rps_round.wav',
};

const soundCache = {};
const loadingCache = {};

Sound.setCategory('Playback');

const getBasePath = () => (Platform.OS === 'ios' ? Sound.MAIN_BUNDLE : undefined);

const createSound = (key, onReady) => {
  const filename = SOUND_FILES[key];

  if (!filename) {
    return;
  }

  const listeners = loadingCache[key] || [];
  listeners.push(onReady);
  loadingCache[key] = listeners;

  if (listeners.length > 1) {
    return;
  }

  const sound = new Sound(filename, getBasePath(), error => {
    if (!error) {
      soundCache[key] = sound;
    }

    const queuedListeners = loadingCache[key] || [];
    delete loadingCache[key];
    queuedListeners.forEach(listener => listener(error, sound));
  });
};

export const preloadSounds = () => {
  Object.keys(SOUND_FILES).forEach(key => {
    if (!soundCache[key] && !loadingCache[key]) {
      createSound(key, () => {});
    }
  });
};

export const playSound = (key, options = {}) => {
  const play = sound => {
    sound.setCurrentTime(0);

    if (typeof options.volume === 'number') {
      sound.setVolume(options.volume);
    }

    if (typeof options.speed === 'number') {
      sound.setSpeed(options.speed);
    }

    sound.play();
  };

  if (soundCache[key]) {
    play(soundCache[key]);
    return;
  }

  createSound(key, error => {
    if (!error && soundCache[key]) {
      play(soundCache[key]);
    }
  });
};

export const releaseSounds = () => {
  Object.values(soundCache).forEach(sound => sound.release());
  Object.keys(soundCache).forEach(key => delete soundCache[key]);
};
