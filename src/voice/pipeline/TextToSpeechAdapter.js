/**
 * Base Text-to-Speech Adapter interface.
 */

import { err } from '../types.js';

export class BaseTextToSpeechAdapter {
  isAvailable() { return false; }

  /**
   * Speak the given text. Resolves when audio finishes.
   * @param {string} text
   * @returns {Promise<VoiceResult<void>>}
   */
  async speak(text) { return err('No TTS adapter implemented'); }

  /** Interrupt current speech */
  stop() {}
}

export class NullTextToSpeechAdapter extends BaseTextToSpeechAdapter {
  isAvailable() { return false; }
  async speak() { return err('Voice is not enabled'); }
  stop() {}
}
