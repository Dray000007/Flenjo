import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Square, Loader2 } from 'lucide-react';
import { useVoice } from '@/context/VoiceContext';
import { VoiceState } from '@/voice/types';
import { VOICE_ENABLED } from '@/config/voice';

export default function VoiceButton({ weatherContext, units, className = '' }) {
  const { state, isListening, isBusy, startListening, stopListening } = useVoice();
  const { pipelineState } = state;

  if (!VOICE_ENABLED) return null;

  const handleClick = () =>
    (isListening || isBusy) ? stopListening() : startListening(weatherContext, units);

  const isProcessing = pipelineState === VoiceState.PROCESSING;
  const isSpeaking   = pipelineState === VoiceState.SPEAKING;

  return (
    <motion.button
      onClick={handleClick}
      whileTap={{ scale: 0.9 }}
      className={`relative w-14 h-14 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 ${className}`}
      style={{
        background: isListening ? '#ef4444' : isSpeaking ? 'var(--accent-2)' : 'var(--accent-1)',
        boxShadow:  `0 0 24px var(--accent-glow)`,
      }}
      aria-label={isListening ? 'Stop' : 'Speak'}
    >
      {isListening && (
        <>
          <motion.div className="absolute inset-0 rounded-full border-2 border-red-400"
            animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
            transition={{ duration: 1.2, repeat: Infinity }} />
          <motion.div className="absolute inset-0 rounded-full border border-red-400"
            animate={{ scale: [1, 2.1], opacity: [0.4, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: 0.3 }} />
        </>
      )}

      <AnimatePresence mode="wait">
        {isProcessing ? (
          <motion.div key="spin" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Loader2 className="w-6 h-6 text-white animate-spin" />
          </motion.div>
        ) : isListening ? (
          <motion.div key="stop" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
            <Square className="w-5 h-5 text-white fill-white" />
          </motion.div>
        ) : (
          <motion.div key="mic" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Mic className="w-6 h-6 text-white" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
