import { createContext, useContext, useReducer, useRef, useCallback } from 'react';
import { VoiceState } from '../voice/types.js';
import { VoicePipeline } from '../voice/pipeline/VoicePipeline.js';
import { VOICE_ENABLED, VOICE_SETTINGS_DEFAULTS } from '../config/voice.js';

const VoiceContext = createContext(null);

const initialState = {
  pipelineState:     VoiceState.IDLE,
  interimTranscript: '',
  lastTranscript:    '',
  lastResponse:      null,
  error:             null,
  settings:          { ...VOICE_SETTINGS_DEFAULTS },
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_STATE':    return { ...state, pipelineState: action.payload, error: action.payload === VoiceState.ERROR ? state.error : null };
    case 'SET_INTERIM':  return { ...state, interimTranscript: action.payload };
    case 'SET_TRANSCRIPT': return { ...state, lastTranscript: action.payload, interimTranscript: '' };
    case 'SET_RESPONSE': return { ...state, lastResponse: action.payload };
    case 'SET_ERROR':    return { ...state, error: action.payload, pipelineState: VoiceState.ERROR };
    case 'UPDATE_SETTINGS': return { ...state, settings: { ...state.settings, ...action.payload } };
    case 'CLEAR':        return { ...state, lastTranscript: '', lastResponse: null, error: null };
    default:             return state;
  }
}

export function VoiceProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const pipelineRef       = useRef(null);

  const getPipeline = useCallback(() => {
    if (!pipelineRef.current) {
      pipelineRef.current = new VoicePipeline({
        onStateChange:       s   => dispatch({ type: 'SET_STATE',      payload: s }),
        onInterimTranscript: t   => dispatch({ type: 'SET_INTERIM',    payload: t }),
        onTranscript:        t   => dispatch({ type: 'SET_TRANSCRIPT', payload: t }),
        onResponse:          r   => dispatch({ type: 'SET_RESPONSE',   payload: r }),
        onError:             msg => dispatch({ type: 'SET_ERROR',      payload: msg }),
      });
    }
    return pipelineRef.current;
  }, []);

  // weatherContext + units now passed directly — no AI history needed
  const startListening = useCallback((weatherContext, units) => {
    if (!state.settings.enabled) return;
    getPipeline().run(weatherContext, units, state.settings.autoPlay);
  }, [state.settings.enabled, state.settings.autoPlay, getPipeline]);

  const stopListening = useCallback(() => {
    pipelineRef.current?.abort();
  }, []);

  const clearConversation = useCallback(() => {
    dispatch({ type: 'CLEAR' });
  }, []);

  const updateSettings = useCallback(patch => {
    dispatch({ type: 'UPDATE_SETTINGS', payload: patch });
    // Apply TTS settings live if pipeline is already running
    if (pipelineRef.current?._tts) {
      const tts = pipelineRef.current._tts;
      if (patch.rate    !== undefined) tts._config = { ...(tts._config || {}), rate:    patch.rate    };
      if (patch.volume  !== undefined) tts._config = { ...(tts._config || {}), volume:  patch.volume  };
    }
  }, []);

  const isListening = state.pipelineState === VoiceState.LISTENING;
  const isBusy      = state.pipelineState !== VoiceState.IDLE && state.pipelineState !== VoiceState.ERROR;

  return (
    <VoiceContext.Provider value={{ state, isListening, isBusy, startListening, stopListening, clearConversation, updateSettings }}>
      {children}
    </VoiceContext.Provider>
  );
}

export const useVoice = () => {
  const ctx = useContext(VoiceContext);
  if (!ctx) throw new Error('useVoice must be used inside VoiceProvider');
  return ctx;
};
