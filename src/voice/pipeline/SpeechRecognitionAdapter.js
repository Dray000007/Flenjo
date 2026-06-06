/**
 * Base STT Adapter interface.
 * All speech-to-text adapters must extend this class.
 *
 * NullSpeechRecognitionAdapter is the fallback when no real adapter is wired.
 * It satisfies the interface contract without doing anything.
 */

import { ok, err } from '../types.js';

export class BaseSpeechRecognitionAdapter {
  /** @returns {boolean} Whether the adapter can run in this browser/env */
  isAvailable() { return false; }

  /**
   * Start listening. Resolves when the user stops speaking.
   * @returns {Promise<VoiceResult<TranscriptResult>>}
   */
  async start() { return err('No STT adapter implemented'); }

  /** Abort any in-progress recognition */
  stop() {}

  /**
   * Register interim transcript callback (live feedback while user speaks).
   * @param {(transcript: string) => void} cb
   */
  onInterim(cb) { this._onInterim = cb; }
}

/** Used when VOICE_ENABLED=false or STT_PROVIDER is not configured */
export class NullSpeechRecognitionAdapter extends BaseSpeechRecognitionAdapter {
  isAvailable() { return false; }
  async start() { return err('Voice is not enabled'); }
  stop() {}
}
