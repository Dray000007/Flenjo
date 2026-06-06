import { BaseTextToSpeechAdapter } from '../pipeline/TextToSpeechAdapter.js';
import { ok, err } from '../types.js';
import { TTS_CONFIG } from '../../config/voice.js';

export class WebSpeechTTSAdapter extends BaseTextToSpeechAdapter {
  constructor() {
    super();
    this._audio  = null;
    this._config = { ...TTS_CONFIG['web-speech'] };
  }

  isAvailable() {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  async speak(text, overrides = {}) {
    if (!this.isAvailable()) return err('Text-to-speech not supported in this browser.');

    window.speechSynthesis.cancel();
    const cfg = { ...this._config, ...overrides };

    return new Promise((resolve) => {
      const utt    = new SpeechSynthesisUtterance(text);
      utt.lang     = cfg.lang   || 'en-GB';
      utt.rate     = cfg.rate   ?? 0.95;
      utt.pitch    = cfg.pitch  ?? 1.0;
      utt.volume   = cfg.volume ?? 1.0;

      // Voice selection: prefer natural-sounding voices, respect gender pref
      const voices = window.speechSynthesis.getVoices();
      const enVoices = voices.filter(v => v.lang.startsWith('en'));

      let chosen = null;
      if (cfg.preferFemale) {
        chosen = enVoices.find(v => /female|woman|girl|samantha|karen|victoria|fiona|moira/i.test(v.name))
              || enVoices.find(v => v.name.includes('Google UK English Female'))
              || enVoices[0];
      } else {
        chosen = enVoices.find(v => /male|man|daniel|arthur|james|thomas/i.test(v.name))
              || enVoices.find(v => v.name.includes('Google UK English Male'))
              || enVoices[0];
      }
      if (chosen) utt.voice = chosen;

      utt.onend   = () => resolve(ok(undefined));
      utt.onerror = e  => resolve(err(`TTS error: ${e.error}`));

      window.speechSynthesis.speak(utt);

      // Chrome 15s pause bug fix
      this._keepAlive = setInterval(() => {
        if (!window.speechSynthesis.speaking) clearInterval(this._keepAlive);
        else { window.speechSynthesis.pause(); window.speechSynthesis.resume(); }
      }, 10000);
    });
  }

  stop() {
    clearInterval(this._keepAlive);
    try { window.speechSynthesis.cancel(); } catch {}
  }
}
