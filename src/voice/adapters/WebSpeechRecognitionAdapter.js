/**
 * Web Speech API — Speech Recognition Adapter
 * Uses the browser's built-in SpeechRecognition (Chrome, Edge, Safari).
 */

import { BaseSpeechRecognitionAdapter } from '../pipeline/SpeechRecognitionAdapter.js';
import { ok, err } from '../types.js';
import { STT_CONFIG } from '../../config/voice.js';

export class WebSpeechRecognitionAdapter extends BaseSpeechRecognitionAdapter {
  constructor() {
    super();
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    this._SpeechRecognition = SpeechRecognition || null;
    this._recognition = null;
  }

  isAvailable() {
    return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  async start() {
    if (!this.isAvailable()) {
      return err('Speech recognition is not supported in this browser. Try Chrome or Edge.');
    }

    return new Promise((resolve) => {
      const cfg = STT_CONFIG['web-speech'];
      const recognition = new this._SpeechRecognition();
      this._recognition = recognition;

      recognition.lang             = cfg.lang;
      recognition.continuous       = cfg.continuous;
      recognition.interimResults   = cfg.interimResults;
      recognition.maxAlternatives  = cfg.maxAlternatives;

      recognition.onresult = (event) => {
        let interimText = '';
        let finalText   = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i];
          if (result.isFinal) {
            finalText += result[0].transcript;
          } else {
            interimText += result[0].transcript;
            // Fire interim callback for live UI feedback
            if (this._onInterim) this._onInterim(interimText);
          }
        }

        if (finalText) {
          resolve(ok({
            transcript: finalText.trim(),
            confidence: event.results[event.results.length - 1]?.[0]?.confidence ?? 1,
            isFinal: true,
          }));
        }
      };

      recognition.onerror = (event) => {
        const messages = {
          'not-allowed':    'Microphone access was denied. Please allow microphone permissions.',
          'no-speech':      'No speech was detected. Please try again.',
          'network':        'Network error during speech recognition.',
          'aborted':        'Listening was stopped.',
          'audio-capture':  'No microphone found.',
        };
        resolve(err(messages[event.error] || `Speech error: ${event.error}`));
      };

      recognition.onend = () => {
        // If resolved already (via onresult), this is a no-op.
        // Otherwise handle unexpected end.
        resolve(err('Listening ended without detecting speech.'));
      };

      try {
        recognition.start();
      } catch (e) {
        resolve(err(e.message));
      }
    });
  }

  stop() {
    try { this._recognition?.stop(); } catch {}
    this._recognition = null;
  }
}
