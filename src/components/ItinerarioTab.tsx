'use client';

import { useState, useRef } from 'react';
import { useApp } from '@/lib/context';
import { motion, AnimatePresence } from 'framer-motion';
import { TimeBlock, Category, DaySchedule } from '@/lib/types';
import { Plus, Clock, Edit3, Check, X, Trash2, GripVertical, Info } from 'lucide-react';

/* ── Category config ──────────────────────────────────── */
export const CATS: Record<Category, { label: string; icon: string }> = {
  trabajo:     { label: 'Trabajo',       icon: '💼' },
  estudio:     { label: 'Estudio',       icon: '📚' },
  gym:         { label: 'Gym',           icon: '🏋️' },
  ocio:        { label: 'Ocio',          icon: '🎸' },
  fisica:      { label: 'Física',        icon: '⚛️' },
  analisis:    { label: 'Análisis Mat.', icon: '📐' },
  legislacion: { label: 'Legislación',   icon: '⚖️' },
};

/* ── Helpers ──────────────────────────────────────────── */
function sortByTime(blocks: TimeBlock[]): TimeBlock[] {
  return [...blocks].sort((a, b) => {
    const ta = a.start.replace(':', '');
    const tb = b.start.replace(':', '');
    return Number(ta) - Number(tb);
  });
}

function durationMins(start: string, end: string): number {
  const [sh, sm] = start.split(':').map(Number);
  const [eh, em] = end.split(':').map(Number);
  let total = (eh * 60 + em) - (sh * 60 + sm);
  if (total < 0) total += 24 * 60;
  return total;
}

function fmtDuration(mins: number): string {
  if (mins < 60) return `${mins}min`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}

/* ── Block Card ───────────────────────────────────────── */
interface BlockCardProps {
  block: TimeBlock;
  dayIndex: number;
  blockIndex: number;
  onDragStart: (e: React.DragEvent, dayIndex: number, blockIndex: number) => void;
  onDragOver:  (e: React.DragEvent, dayIndex: number, blockIndex: number) => void;
  onDrop:      (e: React.DragEvent, dayIndex: number, blockIndex: number) => void;
}

function BlockCard({ block, dayIndex, blockIndex, onDragStart, onDragOver, onDrop }: BlockCardProps) {
  const { state, updateState } = useApp();
  const [editing, setEditing]   = useState(false);
  const [isDragOver, setDragOver] = useState(false);
  const [form, setForm] = useState({
    label: block.label, start: block.start, end: block.end, category: block.category,
  });

  const mins = durationMins(block.start, block.end);

  const save = () => {
    const newSchedule = state.schedule.map((day, di) => {
      if (di !== dayIndex) return day;
      const newBlocks = day.blocks.map((b, bi) => bi === blockIndex ? { ...b, ...form } : b);
      return { ...day, blocks: sortByTime(newBlocks) };
    });
    updateState({ schedule: newSchedule });
    setEditing(false);
  };

  const remove = () => {
    const newSchedule = state.schedule.map((day, di) => {
      if (di !== dayIndex) return day;
      return { ...day, blocks: day.blocks.filter((_, bi) => bi !== blockIndex) };
    });
    updateState({ schedule: newSchedule });
  };

  /* ── Edit form ── */
  if (editing) return (
    <div className="glass p-4 space-y-3" style={{ borderRadius: 12 }}>
      <input
        className="flow-input"
        value={form.label}
        onChange={e => setForm(f => ({ ...f, label: e.target.value }))}
        placeholder="Actividad"
        autoFocus
      />
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label style={{ color: 'var(--text-muted)', fontSize: '0.72rem', display: 'block', marginBottom: 4 }}>Inicio</label>
          <input type="time" className="flow-input" value={form.start} onChange={e => setForm(f => ({ ...f, start: e.target.value }))} />
        </div>
        <div>
          <label style={{ color: 'var(--text-muted)', fontSize: '0.72rem', display: 'block', marginBottom: 4 }}>Fin</label>
          <input type="time" className="flow-input" value={form.end} onChange={e => setForm(f => ({ ...f, end: e.target.value }))} />
        </div>
      </div>
      <select className="flow-input" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value as Category }))}>
        {Object.entries(CATS).map(([k, v]) => <option key={k} value={k}>{v.icon} {v.label}</option>)}
      </select>
      <div className="flex gap-2">
        <button onClick={save} className="btn btn-emerald flex-1"><Check size={14} /> Guardar</button>
        <button onClick={() => setEditing(false)} className="btn btn-ghost" style={{ padding: '10px 14px' }}><X size={14} /></button>
      </div>
    </div>
  );

  /* ── Display card ── */
  return (
    <div
      data-cat={block.category}
      className="cat-card group"
      style={{
        padding: '12px 14px',
        opacity: isDragOver ? 0.45 : 1,
        transition: 'opacity 0.15s, box-shadow 0.2s, border-color 0.2s',
        cursor: 'grab',
        userSelect: 'none',
      }}
      draggable
      onDragStart={e => onDragStart(e, dayIndex, blockIndex)}
      onDragOver={e => { e.preventDefault(); setDragOver(true); onDragOver(e, dayIndex, blockIndex); }}
      onDragLeave={() => setDragOver(false)}
      onDrop={e => { setDragOver(false); onDrop(e, dayIndex, blockIndex); }}
    >
      <div className="flex items-start gap-2">
        {/* Grip */}
        <div style={{ flexShrink: 0, marginTop: 2, opacity: 0, transition: 'opacity 0.15s' }}
          className="group-hover:opacity-40">
          <GripVertical size={13} style={{ color: 'var(--text-muted)' }} />
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="cat-dot" />
            <span className="cat-text font-semibold truncate" style={{ fontSize: '0.875rem' }}>{block.label}</span>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <span className="flex items-center gap-1 cat-time" style={{ fontSize: '0.75rem' }}>
              <Clock size={10} /> {block.start} — {block.end}
            </span>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>{fmtDuration(mins)}</span>
          </div>
        </div>

        {/* Edit / Delete */}
        <div className="flex gap-1" style={{ opacity: 0, transition: 'opacity 0.15s', flexShrink: 0 }}
          // show on group hover via inline class not available; workaround:
          ref={el => {
            if (el) {
              el.parentElement?.parentElement?.addEventListener('mouseenter', () => el.style.opacity = '1');
              el.parentElement?.parentElement?.addEventListener('mouseleave', () => el.style.opacity = '0');
            }
          }}
        >
          <button
            onClick={() => { setForm({ label: block.label, start: block.start, end: block.end, category: block.category }); setEditing(true); }}
            className="btn btn-ghost btn-icon" style={{ padding: 6 }}
            id={`edit-block-${dayIndex}-${blockIndex}`}
          ><Edit3 size={12} /></button>
          <button onClick={remove} className="btn btn-danger btn-icon" style={{ padding: 6 }}
            id={`del-block-${dayIndex}-${blockIndex}`}
          ><Trash2 size={12} /></button>
        </div>
      </div>
    </div>
  );
}

/* ── Add Block Form ───────────────────────────────────── */
function AddBlockForm({ dayIndex, onClose }: { dayIndex: number; onClose: () => void }) {
  const { state, updateState } = useApp();
  const [form, setForm] = useState({ label: '', start: '09:00', end: '10:00', category: 'trabajo' as Category });

  const add = () => {
    if (!form.label.trim()) return;
    const block: TimeBlock = { id: `${dayIndex}-${Date.now()}`, ...form };
    const newSchedule = state.schedule.map((day, di) =>
      di === dayIndex ? { ...day, blocks: sortByTime([...day.blocks, block]) } : day
    );
    updateState({ schedule: newSchedule });
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      className="glass p-4 space-y-3"
      style={{ borderRadius: 12, marginTop: 8 }}
    >
      <input
        className="flow-input"
        value={form.label}
        onChange={e => setForm(f => ({ ...f, label: e.target.value }))}
        placeholder="Nueva actividad…"
        autoFocus
        onKeyDown={e => e.key === 'Enter' && add()}
      />
      <div className="grid grid-cols-2 gap-3">
        <input type="time" className="flow-input" value={form.start} onChange={e => setForm(f => ({ ...f, start: e.target.value }))} />
        <input type="time" className="flow-input" value={form.end} onChange={e => setForm(f => ({ ...f, end: e.target.value }))} />
      </div>
      <select className="flow-input" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value as Category }))}>
        {Object.entries(CATS).map(([k, v]) => <option key={k} value={k}>{v.icon} {v.label}</option>)}
      </select>
      <div className="flex gap-2">
        <button onClick={add} className="btn btn-primary flex-1"><Plus size={14} /> Agregar</button>
        <button onClick={onClose} className="btn btn-ghost" style={{ padding: '10px 14px' }}><X size={14} /></button>
      </div>
    </motion.div>
  );
}

/* ── Day Column Card ──────────────────────────────────── */
function DayCard({ dayIndex, isToday }: { dayIndex: number; isToday: boolean }) {
  const { state, updateState } = useApp();
  const [adding, setAdding] = useState(false);
  const dragSrc = useRef<{ dayI: number; blockI: number } | null>(null);
  const day = state.schedule[dayIndex];
  const sorted = sortByTime(day.blocks);

  const handleDragStart = (e: React.DragEvent, dayI: number, blockI: number) => {
    dragSrc.current = { dayI, blockI };
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', `${dayI}:${blockI}`);
  };
  const handleDragOver = (e: React.DragEvent, _: number, __: number) => {
    e.preventDefault(); e.dataTransfer.dropEffect = 'move';
  };
  const handleDrop = (e: React.DragEvent, targetDayI: number, targetBlockI: number) => {
    e.preventDefault();
    const src = dragSrc.current;
    if (!src || (src.dayI === targetDayI && src.blockI === targetBlockI)) return;
    const sch = JSON.parse(JSON.stringify(state.schedule)) as DaySchedule[];
    const [moved] = sch[src.dayI].blocks.splice(src.blockI, 1);
    sch[targetDayI].blocks.splice(targetBlockI, 0, moved);
    sch[src.dayI].blocks    = sortByTime(sch[src.dayI].blocks);
    sch[targetDayI].blocks  = sortByTime(sch[targetDayI].blocks);
    updateState({ schedule: sch });
    dragSrc.current = null;
  };
  const handleDropToColumn = (e: React.DragEvent) => {
    e.preventDefault();
    const src = dragSrc.current;
    if (!src) return;
    const sch = JSON.parse(JSON.stringify(state.schedule)) as DaySchedule[];
    const [moved] = sch[src.dayI].blocks.splice(src.blockI, 1);
    sch[dayIndex].blocks.push(moved);
    sch[src.dayI].blocks   = sortByTime(sch[src.dayI].blocks);
    sch[dayIndex].blocks   = sortByTime(sch[dayIndex].blocks);
    updateState({ schedule: sch });
    dragSrc.current = null;
  };

  return (
    <div
      className={`glass flex flex-col ${isToday ? 'glow-blue' : ''}`}
      style={{
        padding: '20px',
        minHeight: 220,
        background: isToday ? 'rgba(59,130,246,0.06)' : undefined,
      }}
      onDragOver={e => e.preventDefault()}
      onDrop={handleDropToColumn}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontWeight: 700,
            fontSize: '1rem',
            color: isToday ? '#60a5fa' : 'var(--text-primary)',
          }}>{day.day}</h3>
          {isToday && <span style={{ fontSize: '0.7rem', color: '#60a5fa', opacity: 0.75 }}>● hoy</span>}
        </div>
        <span style={{
          fontSize: '0.7rem', fontWeight: 600,
          padding: '3px 10px', borderRadius: 999,
          background: 'rgba(255,255,255,0.05)',
          color: 'var(--text-muted)',
        }}>{day.blocks.length} actividad{day.blocks.length !== 1 ? 'es' : ''}</span>
      </div>

      {/* Blocks */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <AnimatePresence>
          {sorted.map((block, bi) => (
            <BlockCard
              key={block.id}
              block={block}
              dayIndex={dayIndex}
              blockIndex={bi}
              onDragStart={handleDragStart}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            />
          ))}
        </AnimatePresence>

        {day.blocks.length === 0 && !adding && (
          <div
            style={{
              flex: 1,
              minHeight: 80,
              border: '1px dashed rgba(255,255,255,0.08)',
              borderRadius: 10,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-dim)',
              gap: 6,
            }}
            onDragOver={e => e.preventDefault()}
            onDrop={handleDropToColumn}
          >
            <Clock size={18} style={{ opacity: 0.35 }} />
            <span style={{ fontSize: '0.75rem', opacity: 0.55 }}>Sin actividades</span>
          </div>
        )}
      </div>

      <AnimatePresence>
        {adding && <AddBlockForm dayIndex={dayIndex} onClose={() => setAdding(false)} />}
      </AnimatePresence>

      {!adding && (
        <button
          onClick={() => setAdding(true)}
          id={`add-block-${dayIndex}`}
          className="btn btn-ghost"
          style={{
            width: '100%',
            marginTop: 12,
            padding: '10px',
            border: '1px dashed rgba(255,255,255,0.1)',
            color: 'var(--text-dim)',
            fontSize: '0.8rem',
            justifyContent: 'center',
          }}
        >
          <Plus size={13} /> Agregar actividad
        </button>
      )}
    </div>
  );
}

/* ── Main Tab ─────────────────────────────────────────── */
export default function ItinerarioTab() {
  const { state } = useApp();
  const todayName = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'][new Date().getDay()];

  return (
    <div>
      {/* ── Header ── */}
      <div style={{ marginBottom: 32 }}>
        <h2 className="grad-blue" style={{
          fontFamily: 'Space Grotesk, sans-serif',
          fontWeight: 800,
          fontSize: '2rem',
          marginBottom: 8,
        }}>
          Itinerario Semanal
        </h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          <Info size={14} />
          <span>Los bloques se ordenan por hora automáticamente. Arrastrá tarjetas entre días.</span>
        </div>
      </div>

      {/* ── Category legend ── */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}>
        {Object.entries(CATS).map(([k, v]) => (
          <span
            key={k}
            data-cat={k}
            className="cat-card cat-text pill"
            style={{ fontSize: '0.72rem', padding: '4px 12px' }}
          >
            <span>{v.icon}</span> {v.label}
          </span>
        ))}
      </div>

      {/* ── Grid 3 + 4 ── */}
      {/* Row 1: Lunes, Martes, Miércoles */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 16,
        marginBottom: 16,
      }}>
        {[0, 1, 2].map(i => (
          <DayCard key={i} dayIndex={i} isToday={state.schedule[i].day === todayName} />
        ))}
      </div>

      {/* Row 2: Jueves, Viernes, Sábado, Domingo */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 16,
      }}>
        {[3, 4, 5, 6].map(i => (
          <DayCard key={i} dayIndex={i} isToday={state.schedule[i].day === todayName} />
        ))}
      </div>
    </div>
  );
}
