'use client';

import { useApp } from '@/lib/context';
import Navbar from '@/components/Navbar';
import ItinerarioTab from '@/components/ItinerarioTab';
import GymTab from '@/components/GymTab';
import ProyectosTab from '@/components/ProyectosTab';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';

const tabVariants = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.28, ease: 'easeOut' as const } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.18 } },
};

export default function Home() {
  const { activeTab, printMode } = useApp();

  useEffect(() => {
    document.body.classList.toggle('print-mode', printMode);
    return () => document.body.classList.remove('print-mode');
  }, [printMode]);

  return (
    <main className="min-h-screen" style={{ position: 'relative', zIndex: 1 }}>
      <Navbar />

      {/* ── Page content: centrado, con padding generoso ── */}
      <div
        style={{
          maxWidth: 1400,
          margin: '0 auto',
          padding: '40px 32px 80px',
        }}
      >
        <AnimatePresence mode="wait">
          {activeTab === 'itinerario' && (
            <motion.div key="itinerario" variants={tabVariants} initial="initial" animate="animate" exit="exit">
              <ItinerarioTab />
            </motion.div>
          )}
          {activeTab === 'gym' && (
            <motion.div key="gym" variants={tabVariants} initial="initial" animate="animate" exit="exit">
              <GymTab />
            </motion.div>
          )}
          {activeTab === 'proyectos' && (
            <motion.div key="proyectos" variants={tabVariants} initial="initial" animate="animate" exit="exit">
              <ProyectosTab />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Print mode banner */}
      {printMode && (
        <div
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl text-sm font-medium"
          style={{
            background: '#1e293b',
            color: '#e2e8f0',
            border: '1px solid rgba(255,255,255,0.12)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
          }}
        >
          🖨️ Modo Impresión — Ctrl+P para imprimir
        </div>
      )}
    </main>
  );
}
