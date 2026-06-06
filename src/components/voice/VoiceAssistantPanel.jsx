import { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mic, RotateCcw, Sparkles } from 'lucide-react';
import { useVoice } from '@/context/VoiceContext';
import { VoiceState } from '@/voice/types';
import { VOICE_ENABLED, PIPELINE_STEPS as CONFIG_STEPS } from '@/config/voice';
import VoiceButton from './VoiceButton';

function WaveformBars() {
  return (
    <div className="flex items-end gap-0.5 h-4">
      {[0.4, 0.8, 1, 0.6, 0.9, 0.5, 0.7].map((h, i) => (
        <motion.div key={i} className="w-1 rounded-full"
          style={{ background: 'var(--accent-1)', height: '100%' }}
          animate={{ scaleY: [h, 1, h * 0.5, h] }}
          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.08 }}
        />
      ))}
    </div>
  );
}

export default function VoiceAssistantPanel({ isOpen, onClose, weatherContext, units }) {
  const { state, isListening, clearConversation } = useVoice();
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [state.lastResponse]);

  if (!VOICE_ENABLED) return null;

  const stepLabel = CONFIG_STEPS.find(s => s.id === state.pipelineState)?.label || '';

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 lg:hidden"
            style={{ background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)' }}
          />

          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.97 }}
            animate={{ opacity: 1, x: 0,  scale: 1    }}
            exit={{ opacity: 0, x: 40, scale: 0.97 }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="fixed right-4 bottom-24 z-50 w-[340px] glass-card flex flex-col overflow-hidden"
            style={{ maxHeight: '480px' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3"
              style={{ borderBottom: '1px solid var(--border-subtle)' }}>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg flex items-center justify-center"
                  style={{ background: 'color-mix(in srgb, var(--accent-1) 20%, transparent)',
                           border: '1px solid color-mix(in srgb, var(--accent-1) 30%, transparent)' }}>
                  <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--accent-1)' }} />
                </div>
                <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                  Flenjo Voice
                </span>
                {isListening && <WaveformBars />}
                {state.pipelineState !== VoiceState.IDLE && state.pipelineState !== VoiceState.ERROR && (
                  <span className="text-xs" style={{ color: 'var(--accent-1)' }}>{stepLabel}</span>
                )}
              </div>
              <div className="flex items-center gap-1">
                {(state.lastTranscript || state.lastResponse) && (
                  <button onClick={clearConversation} className="p-1.5 rounded-lg cursor-pointer transition-colors"
                    style={{ color: 'var(--text-muted)' }} title="Clear">
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
                <button onClick={onClose} className="p-1.5 rounded-lg cursor-pointer transition-colors"
                  style={{ color: 'var(--text-muted)' }}>
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3" style={{ minHeight: '140px' }}>
              {!state.lastTranscript && !state.lastResponse && !state.error && (
                <div className="flex flex-col items-center justify-center h-full py-6 gap-3 text-center">
                  <Mic className="w-8 h-8" style={{ color: 'var(--text-muted)' }} />
                  <div>
                    <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                      Ask me about the weather
                    </p>
                    <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                      "Do I need an umbrella?" · "What should I wear?"
                    </p>
                  </div>
                </div>
              )}

              {/* Live interim transcript */}
              {state.interimTranscript && (
                <div className="rounded-xl px-3 py-2 text-sm italic"
                  style={{ background: 'var(--bg-card)', color: 'var(--text-muted)' }}>
                  {state.interimTranscript}…
                </div>
              )}

              {/* Final transcript */}
              {state.lastTranscript && !state.interimTranscript && (
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-tr-sm px-3.5 py-2.5 text-sm"
                    style={{ background: 'color-mix(in srgb, var(--accent-1) 18%, transparent)',
                             color: 'var(--text-primary)',
                             border: '1px solid color-mix(in srgb, var(--accent-1) 25%, transparent)' }}>
                    {state.lastTranscript}
                  </div>
                </div>
              )}

              {/* Response */}
              {state.lastResponse && (
                <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                  className="flex gap-2.5">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                    style={{ background: 'color-mix(in srgb, var(--accent-2) 20%, transparent)',
                             border: '1px solid color-mix(in srgb, var(--accent-2) 30%, transparent)' }}>
                    <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--accent-2)' }} />
                  </div>
                  <div className="max-w-[85%] rounded-2xl rounded-tl-sm px-3.5 py-2.5 text-sm leading-relaxed"
                    style={{ background: 'var(--bg-card)', border: '1px solid var(--border-card)',
                             color: 'var(--text-secondary)' }}>
                    {state.lastResponse.displayText}
                  </div>
                </motion.div>
              )}

              {/* Error */}
              {state.error && (
                <div className="text-xs rounded-xl px-3 py-2"
                  style={{ background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.2)',
                           color: '#f87171' }}>
                  {state.error}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-4 py-3 flex items-center justify-center gap-3"
              style={{ borderTop: '1px solid var(--border-subtle)' }}>
              <VoiceButton weatherContext={weatherContext} units={units} />
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Tap to speak
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
