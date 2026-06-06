/**
 * Flenjo VoicePipeline — No AI version
 *
 * Flow:
 *  1. Listen  (Web Speech API STT)
 *  2. Transcript received
 *  3. Local recommendation engine generates response
 *  4. Speak   (Web Speech API TTS)
 */

import { VoiceState } from '../types.js';
import { VOICE_ENABLED } from '../../config/voice.js';
import { generateVoiceResponse } from '../../utils/voiceResponseEngine.js';

export class VoicePipeline {
  constructor({ onStateChange, onInterimTranscript, onTranscript, onResponse, onError }) {
    this.onStateChange       = onStateChange       || (() => {});
    this.onInterimTranscript = onInterimTranscript || (() => {});
    this.onTranscript        = onTranscript        || (() => {});
    this.onResponse          = onResponse          || (() => {});
    this.onError             = onError             || (() => {});

    this._stt      = null;
    this._tts      = null;
    this._aborted  = false;
  }

  setState(s) { this.onStateChange(s); }

  async _getStt() {
    if (!this._stt) {
      const mod  = await import('../adapters/WebSpeechRecognitionAdapter.js');
      this._stt  = new mod.WebSpeechRecognitionAdapter();
    }
    return this._stt;
  }

  async _getTts() {
    if (!this._tts) {
      const mod  = await import('../adapters/WebSpeechTTSAdapter.js');
      this._tts  = new mod.WebSpeechTTSAdapter();
    }
    return this._tts;
  }

  async run(weatherContext, units, autoPlay = true) {
    if (!VOICE_ENABLED) { this.onError('Voice is not enabled.'); return; }

    this._aborted = false;

    // ── Step 1: Listen ────────────────────────────────────────────
    this.setState(VoiceState.LISTENING);
    const stt = await this._getStt();

    if (!stt.isAvailable()) {
      this.onError('Speech recognition is not supported. Please use Chrome or Edge.');
      this.setState(VoiceState.ERROR);
      return;
    }

    stt.onInterim(text => this.onInterimTranscript(text));
    const sttResult = await stt.start();

    if (this._aborted) { this.setState(VoiceState.IDLE); return; }
    if (!sttResult.ok) {
      this.onError(sttResult.error);
      this.setState(VoiceState.ERROR);
      return;
    }

    // ── Step 2: Process transcript locally ────────────────────────
    this.setState(VoiceState.PROCESSING);
    const { transcript } = sttResult.data;
    this.onTranscript(transcript);

    // ── Step 3: Generate response from local engine ───────────────
    const responseText = generateVoiceResponse(transcript, weatherContext, units, weatherContext?.daily || null);
    this.onResponse({ text: responseText, displayText: responseText });

    // ── Step 4: Speak ─────────────────────────────────────────────
    if (autoPlay) {
      this.setState(VoiceState.SPEAKING);
      const tts = await this._getTts();
      if (tts.isAvailable()) {
        const result = await tts.speak(responseText);
        if (!result.ok) console.warn('[Flenjo Voice] TTS failed:', result.error);
      }
    }

    this.setState(VoiceState.IDLE);
  }

  abort() {
    this._aborted = true;
    this._stt?.stop();
    this._tts?.stop();
    this.setState(VoiceState.IDLE);
  }
}
