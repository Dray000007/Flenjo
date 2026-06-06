import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic } from 'lucide-react';
import { useVoice } from '@/context/VoiceContext';
import { useApp } from '@/context/AppContext';
import { VOICE_ENABLED } from '@/config/voice';
import { VoiceState } from '@/voice/types';
import VoiceAssistantPanel from './VoiceAssistantPanel';

export default function VoiceFAB({ weatherContext }) {
  const [panelOpen, setPanelOpen] = useState(false);
  const { state } = useVoice();
  const { state: appState } = useApp();

  if (!VOICE_ENABLED) return null;

  const isActive = state.pipelineState !== VoiceState.IDLE && state.pipelineState !== VoiceState.ERROR;

  return (
    <>
      <motion.button
        onClick={() => setPanelOpen(o => !o)}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center cursor-pointer shadow-xl transition-all duration-300"
        style={{
          background: isActive ? 'var(--accent-2)' : 'var(--accent-1)',
          boxShadow:  `0 0 32px var(--accent-glow)`,
        }}
        aria-label="Open voice assistant"
      >
        {isActive && (
          <motion.div
            className="absolute inset-0 rounded-full border-2"
            style={{ borderColor: 'var(--accent-2)' }}
            animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        )}
        <Mic className="w-6 h-6 text-white" />
      </motion.button>

      <VoiceAssistantPanel
        isOpen={panelOpen}
        onClose={() => setPanelOpen(false)}
        weatherContext={weatherContext}
        units={appState.units}
      />
    </>
  );
}
