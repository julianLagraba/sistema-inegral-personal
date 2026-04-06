'use client';

import { useApp } from '@/lib/context';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Dumbbell, KanbanSquare, Download, Printer, Zap, X } from 'lucide-react';
import { exportToCSV } from '@/lib/exportCSV';
import { useState } from 'react';

const TABS = [
  { id: 'itinerario', label: 'Itinerario', icon: Calendar, glow: 'glow-blue',    accent: '#3b82f6' },
  { id: 'gym',        label: 'Gym',        icon: Dumbbell,     glow: 'glow-emerald', accent: '#10b981' },
  { id: 'proyectos',  label: 'Proyectos',  icon: KanbanSquare, glow: 'glow-violet',  accent: '#8b5cf6' },
] as const;

export default function Navbar() {
  const { activeTab, setActiveTab, printMode, setPrintMode, state } = useApp();
  const [exporting, setExporting] = useState(false);

  const handleExport = async () => {
    setExporting(true);
    setTimeout(() => {
      exportToCSV(state);
      setExporting(false);
    }, 300);
  };

  return (
    <nav className="nav-blur sticky top-0 z-50 z-content">
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 32px' }}>
        <div className="flex items-center justify-between gap-4" style={{ height: 64 }}>

          {/* ── Logo ─────────────────────────────────── */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)', boxShadow: '0 0 16px rgba(99,102,241,0.4)' }}
            >
              <Zap size={15} className="text-white" />
            </div>
            <span
              className="font-bold text-sm tracking-tight hidden sm:block grad-white"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Julian's Flow
            </span>
          </div>

          {/* ── Tab Pills ─────────────────────────────── */}
          <div
            className="flex items-center gap-1 p-1 rounded-2xl flex-1 max-w-xs mx-auto sm:mx-0 sm:flex-initial sm:max-w-none"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
          >
            {TABS.map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <motion.button
                  key={tab.id}
                  id={`nav-tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex-1 sm:flex-initial justify-center"
                  style={{
                    background: isActive ? `${tab.accent}22` : 'transparent',
                    color: isActive ? tab.accent : 'rgba(148,163,184,0.6)',
                    border: isActive ? `1px solid ${tab.accent}44` : '1px solid transparent',
                    boxShadow: isActive ? `0 0 12px ${tab.accent}18` : 'none',
                  }}
                >
                  <Icon size={14} />
                  <span className="hidden xs:block sm:block">{tab.label}</span>
                </motion.button>
              );
            })}
          </div>

          {/* ── Actions ───────────────────────────────── */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {/* Print toggle */}
            <motion.button
              id="toggle-print-mode"
              whileTap={{ scale: 0.92 }}
              onClick={() => setPrintMode(!printMode)}
              className="btn btn-ghost btn-icon"
              title="Print Mode"
              style={{
                background: printMode ? 'rgba(255,255,255,0.15)' : undefined,
                color: printMode ? '#fff' : undefined,
              }}
            >
              {printMode ? <X size={15} /> : <Printer size={15} />}
            </motion.button>

            {/* Export */}
            <motion.button
              id="export-csv-btn"
              whileTap={{ scale: 0.92 }}
              onClick={handleExport}
              className="btn btn-primary"
              style={{ padding: '8px 14px', fontSize: '0.78rem' }}
            >
              <Download size={13} />
              <span className="hidden sm:block">{exporting ? 'Generando…' : 'CSV'}</span>
            </motion.button>
          </div>
        </div>
      </div>
    </nav>
  );
}
