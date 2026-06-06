/**
 * Flenjo Voice — Shared Types & Constants
 *
 * All pipeline steps share these contracts.
 * When implementing real adapters, conform to these shapes exactly
 * so the VoicePipeline orchestrator needs zero changes.
 */

// ─── Pipeline states ───────────────────────────────────────────────
export const VoiceState = Object.freeze({
  IDLE:       'idle',
  LISTENING:  'listening',
  PROCESSING: 'processing',
  FETCHING:   'fetching',
  THINKING:   'thinking',
  SPEAKING:   'speaking',
  ERROR:      'error',
});

// ─── Result wrapper ────────────────────────────────────────────────
/**
 * Every adapter method returns a VoiceResult.
 * This avoids try/catch spreading through calling code.
 *
 * @template T
 * @param {T}      data
 * @param {string} [error]
 * @returns {{ ok: boolean, data: T|null, error: string|null }}
 */
export function ok(data)    { return { ok: true,  data,  error: null }; }
export function err(msg)    { return { ok: false, data: null, error: msg }; }

// ─── STT result shape ──────────────────────────────────────────────
/**
 * @typedef {Object} TranscriptResult
 * @property {string}  transcript   - Final recognised text
 * @property {number}  confidence   - 0–1 confidence score
 * @property {boolean} isFinal      - Whether this is a final result
 */

// ─── AI conversation message shape ────────────────────────────────
/**
 * @typedef {Object} ConversationMessage
 * @property {'user'|'assistant'} role
 * @property {string}             content
 * @property {number}             [timestamp]
 */

// ─── AI response shape ─────────────────────────────────────────────
/**
 * @typedef {Object} AIResponse
 * @property {string} text          - Response text for TTS
 * @property {string} [displayText] - Optional richer text for UI
 * @property {ConversationMessage[]} history - Updated conversation history
 */

// ─── Weather context payload ───────────────────────────────────────
/**
 * Structured weather data passed to the AI adapter.
 * Keeps the AI prompt deterministic and testable.
 *
 * @typedef {Object} WeatherContext
 * @property {string} locationName
 * @property {number} temperature
 * @property {string} unit            - 'celsius' | 'fahrenheit'
 * @property {number} feelsLike
 * @property {string} description
 * @property {number} humidity
 * @property {number} windSpeed
 * @property {string} windUnit
 * @property {number} precipProbability  - next 6h max
 * @property {number} uvIndex
 * @property {string|null} aqiLabel
 * @property {Array}  recommendations   - top 3 recommendation texts
 * @property {Array}  scores            - top 3 activity scores
 */

// ─── Adapter interface documentation ──────────────────────────────
/**
 * Every adapter must implement these methods.
 * The VoicePipeline calls them by this contract — never directly.
 *
 * STT Adapter:
 *   start()  → Promise<VoiceResult<TranscriptResult>>
 *   stop()   → void
 *   isAvailable() → boolean
 *
 * AI Adapter:
 *   respond(transcript, weatherContext, history) → Promise<VoiceResult<AIResponse>>
 *   isAvailable() → boolean
 *
 * TTS Adapter:
 *   speak(text) → Promise<VoiceResult<void>>
 *   stop()      → void
 *   isAvailable() → boolean
 */

export const ADAPTER_INTERFACE = {
  stt: ['start', 'stop', 'isAvailable'],
  ai:  ['respond', 'isAvailable'],
  tts: ['speak', 'stop', 'isAvailable'],
};
