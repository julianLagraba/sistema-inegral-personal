'use client';

import { useState, useRef } from 'react';
import { useApp } from '@/lib/context';
import { motion, AnimatePresence } from 'framer-motion';
import { KanbanTicket, KanbanStatus, StickyNote } from '@/lib/types';
import {
  Plus, Trash2, Edit3, Check, X, Link2,
  StickyNote as StickyNoteIcon, Layers,
  AlertCircle, Clock, CheckCircle2, ChevronRight,
} from 'lucide-react';

/* ── Config ──────────────────────────────────────────── */
const PRIORITY = {
  low:    { label: 'Baja',  color: '#06b6d4', bg: 'rgba(6,182,212,0.1)',  border: 'rgba(6,182,212,0.25)'  },
  medium: { label: 'Media', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.25)' },
  high:   { label: 'Alta',  color: '#f43f5e', bg: 'rgba(244,63,94,0.1)',  border: 'rgba(244,63,94,0.25)'  },
} as const;

const COLUMNS: { status: KanbanStatus; label: string; icon: React.FC<any>; color: string; bg: string; border: string }[] = [
  { status: 'todo',       label: 'Para hacer',  icon: Clock,        color: '#94a3b8', bg: 'rgba(148,163,184,0.05)', border: 'rgba(148,163,184,0.14)' },
  { status: 'inprogress', label: 'En progreso', icon: AlertCircle,  color: '#f59e0b', bg: 'rgba(245,158,11,0.05)',  border: 'rgba(245,158,11,0.18)'  },
  { status: 'done',       label: 'Finalizado',  icon: CheckCircle2, color: '#10b981', bg: 'rgba(16,185,129,0.05)', border: 'rgba(16,185,129,0.18)'  },
];

const NOTE_COLORS = ['#3b82f6','#8b5cf6','#10b981','#f59e0b','#f43f5e','#06b6d4'];

/* ── Ticket Card ─────────────────────────────────────── */
function TicketCard({ ticket, onDragStart }: {
  ticket: KanbanTicket;
  onDragStart: (e: React.DragEvent, id: string) => void;
}) {
  const { state, updateState } = useApp();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ title: ticket.title, description: ticket.description || '', priority: ticket.priority || 'medium' });
  const prio = PRIORITY[ticket.priority || 'medium'];

  const save   = () => { updateState({ kanban: state.kanban.map(t => t.id === ticket.id ? { ...t, ...form, priority: form.priority as any } : t) }); setEditing(false); };
  const remove = () => updateState({ kanban: state.kanban.filter(t => t.id !== ticket.id) });

  if (editing) return (
    <div className="glass" style={{ padding: '16px', borderRadius: 12, marginBottom: 0 }}>
      <input className="flow-input" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="Título" autoFocus style={{ marginBottom: 10 }} />
      <textarea className="flow-input" rows={2} style={{ resize: 'none', marginBottom: 10 }}
        value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Descripción" />
      <select className="flow-input" value={form.priority} onChange={e => setForm(f => ({ ...f, priority: e.target.value as any }))} style={{ marginBottom: 12 }}>
        <option value="low">Prioridad Baja</option>
        <option value="medium">Prioridad Media</option>
        <option value="high">Prioridad Alta</option>
      </select>
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={save} className="btn btn-emerald" style={{ flex: 1, padding: '9px' }}><Check size={13} /> Guardar</button>
        <button onClick={() => setEditing(false)} className="btn btn-ghost" style={{ padding: '9px 14px' }}><X size={13} /></button>
      </div>
    </div>
  );

  return (
    <div
      draggable
      onDragStart={e => onDragStart(e, ticket.id)}
      className="glass group"
      style={{
        padding: '14px 16px',
        borderRadius: 12,
        cursor: 'grab',
        transition: 'transform 0.15s, box-shadow 0.2s, border-color 0.2s, background 0.2s',
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)'; }}
      onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8, marginBottom: 8 }}>
        <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.4, flex: 1 }}>
          {ticket.title}
        </p>
        <div style={{ display: 'flex', gap: 4, opacity: 0, transition: 'opacity 0.15s', flexShrink: 0 }}
          ref={el => {
            if (!el) return;
            const parent = el.closest('[draggable]') as HTMLDivElement;
            if (!parent) return;
            parent.addEventListener('mouseenter', () => (el.style.opacity = '1'));
            parent.addEventListener('mouseleave', () => (el.style.opacity = '0'));
          }}
        >
          <button onClick={() => { setForm({ title: ticket.title, description: ticket.description || '', priority: ticket.priority || 'medium' }); setEditing(true); }}
            className="btn btn-ghost btn-icon" style={{ padding: 5 }}><Edit3 size={11} /></button>
          <button onClick={remove} className="btn btn-danger btn-icon" style={{ padding: 5 }}><Trash2 size={11} /></button>
        </div>
      </div>

      {ticket.description && (
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 10, lineHeight: 1.5 }}>
          {ticket.description}
        </p>
      )}

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span className="pill" style={{ background: prio.bg, color: prio.color, border: `1px solid ${prio.border}`, fontSize: '0.68rem' }}>
          {prio.label}
        </span>
        <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>
          {new Date(ticket.createdAt).toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit' })}
        </span>
      </div>
    </div>
  );
}

/* ── Kanban Column ───────────────────────────────────── */
function KanbanColumn({ col, tickets, onDragStart, onDrop }: {
  col: typeof COLUMNS[number];
  tickets: KanbanTicket[];
  onDragStart: (e: React.DragEvent, id: string) => void;
  onDrop: (e: React.DragEvent, status: KanbanStatus) => void;
}) {
  const { state, updateState } = useApp();
  const [adding, setAdding]     = useState(false);
  const [title, setTitle]       = useState('');
  const [isDragOver, setDragOver] = useState(false);
  const Icon = col.icon;

  const addTicket = () => {
    if (!title.trim()) return;
    const t: KanbanTicket = { id: `k-${Date.now()}`, title: title.trim(), status: col.status, priority: 'medium', createdAt: new Date().toISOString() };
    updateState({ kanban: [...state.kanban, t] });
    setTitle(''); setAdding(false);
  };

  return (
    <div
      style={{
        background: isDragOver ? `${col.color}10` : col.bg,
        border: `1px solid ${isDragOver ? col.color + '44' : col.border}`,
        borderRadius: 16,
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        minHeight: 300,
        transition: 'background 0.18s, border-color 0.18s',
      }}
      onDragOver={e => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      onDrop={e => { setDragOver(false); onDrop(e, col.status); }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icon size={16} style={{ color: col.color }} />
          <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: '0.95rem', color: col.color }}>
            {col.label}
          </h3>
        </div>
        <span style={{ fontSize: '0.72rem', fontWeight: 700, width: 24, height: 24, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: `${col.color}22`, color: col.color }}>
          {tickets.length}
        </span>
      </div>

      {/* Tickets */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10, minHeight: 60 }}>
        <AnimatePresence>
          {tickets.map(t => <TicketCard key={t.id} ticket={t} onDragStart={onDragStart} />)}
        </AnimatePresence>
        {tickets.length === 0 && !isDragOver && (
          <div style={{ flex: 1, border: '1px dashed rgba(255,255,255,0.07)', borderRadius: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, color: 'var(--text-dim)', padding: 20 }}>
            <ChevronRight size={16} style={{ opacity: 0.3 }} />
            <span style={{ fontSize: '0.78rem' }}>Soltá aquí</span>
          </div>
        )}
      </div>

      {/* Add */}
      {adding ? (
        <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <input className="flow-input" value={title} onChange={e => setTitle(e.target.value)} placeholder="Nombre del proyecto…" autoFocus onKeyDown={e => e.key === 'Enter' && addTicket()} />
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={addTicket} className="btn" style={{ flex: 1, padding: '9px', fontSize: '0.82rem', background: `${col.color}22`, color: col.color, border: `1px solid ${col.color}44` }}>
              Agregar
            </button>
            <button onClick={() => setAdding(false)} className="btn btn-ghost" style={{ padding: '9px 14px' }}><X size={13} /></button>
          </div>
        </div>
      ) : (
        <button onClick={() => setAdding(true)} id={`add-ticket-${col.status}`} className="btn btn-ghost"
          style={{ marginTop: 12, width: '100%', padding: '10px', border: '1px dashed rgba(255,255,255,0.09)', color: 'var(--text-dim)', justifyContent: 'center' }}>
          <Plus size={13} /> Nuevo ticket
        </button>
      )}
    </div>
  );
}

/* ── Note Card ───────────────────────────────────────── */
function NoteCard({ note }: { note: StickyNote }) {
  const { state, updateState } = useApp();
  const [editing, setEditing] = useState(false);
  const [content, setContent] = useState(note.content);
  const [url, setUrl]         = useState(note.linkedUrl || '');

  const save   = () => { updateState({ notes: state.notes.map(n => n.id === note.id ? { ...n, content, linkedUrl: url } : n) }); setEditing(false); };
  const remove = () => updateState({ notes: state.notes.filter(n => n.id !== note.id) });

  return (
    <div
      className="masonry-item group"
      style={{ background: `${note.color}0e`, border: `1px solid ${note.color}30`, borderRadius: 14, padding: '16px', boxShadow: `0 4px 20px ${note.color}0a` }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
        <div style={{ width: 10, height: 10, borderRadius: '50%', background: note.color, boxShadow: `0 0 8px ${note.color}`, marginTop: 2 }} />
        <div style={{ display: 'flex', gap: 4, opacity: 0, transition: 'opacity 0.15s' }}
          ref={el => {
            if (!el) return;
            const parent = el.parentElement?.parentElement;
            if (!parent) return;
            parent.addEventListener('mouseenter', () => (el.style.opacity = '1'));
            parent.addEventListener('mouseleave', () => (el.style.opacity = '0'));
          }}
        >
          {!editing && <button onClick={() => setEditing(true)} className="btn btn-ghost btn-icon" style={{ padding: 4 }}><Edit3 size={11} /></button>}
          <button onClick={remove} className="btn btn-danger btn-icon" style={{ padding: 4 }}><Trash2 size={11} /></button>
        </div>
      </div>

      {editing ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <textarea className="flow-input" rows={4} style={{ resize: 'vertical' }} value={content} onChange={e => setContent(e.target.value)} autoFocus />
          <input className="flow-input" value={url} onChange={e => setUrl(e.target.value)} placeholder="URL (opcional)" />
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={save} className="btn" style={{ flex: 1, fontSize: '0.82rem', padding: '8px', background: `${note.color}22`, color: note.color, border: `1px solid ${note.color}44` }}>
              <Check size={11} /> OK
            </button>
            <button onClick={() => setEditing(false)} className="btn btn-ghost" style={{ padding: '8px 12px' }}><X size={11} /></button>
          </div>
        </div>
      ) : (
        <>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-primary)', lineHeight: 1.6 }}>{note.content}</p>
          {note.linkedUrl && (
            <a href={note.linkedUrl} target="_blank" rel="noopener noreferrer"
              style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 10, fontSize: '0.75rem', color: note.color, textDecoration: 'none' }}
              className="hover:underline">
              <Link2 size={10} /> <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{note.linkedUrl}</span>
            </a>
          )}
        </>
      )}
    </div>
  );
}

/* ── Sticky Notes ────────────────────────────────────── */
function StickyNotes() {
  const { state, updateState } = useApp();
  const [adding, setAdding]       = useState(false);
  const [newContent, setNewContent] = useState('');
  const [selColor, setSelColor]   = useState(NOTE_COLORS[0]);

  const addNote = () => {
    if (!newContent.trim()) return;
    const note: StickyNote = { id: `n-${Date.now()}`, content: newContent.trim(), color: selColor, createdAt: new Date().toISOString() };
    updateState({ notes: [...state.notes, note] });
    setNewContent(''); setAdding(false);
  };

  return (
    <div className="glass" style={{ padding: '28px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <StickyNoteIcon size={20} style={{ color: '#f59e0b' }} />
          <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: '1.1rem', color: '#fcd34d' }}>
            Sticky Notes
          </h3>
        </div>
        <button onClick={() => setAdding(!adding)} id="add-note-btn" className="btn"
          style={{ padding: '9px 18px', fontSize: '0.83rem', background: 'rgba(245,158,11,0.15)', color: '#fcd34d', border: '1px solid rgba(245,158,11,0.3)' }}>
          <Plus size={14} /> Nueva nota
        </button>
      </div>

      <AnimatePresence>
        {adding && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="glass" style={{ padding: 20, borderRadius: 14, marginBottom: 20 }}>
            <textarea className="flow-input" rows={3} style={{ resize: 'none', marginBottom: 14 }}
              value={newContent} onChange={e => setNewContent(e.target.value)} placeholder="Escribí tu nota…" autoFocus />
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 14 }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Color:</span>
              <div style={{ display: 'flex', gap: 10 }}>
                {NOTE_COLORS.map(c => (
                  <button key={c} onClick={() => setSelColor(c)}
                    style={{ width: 22, height: 22, borderRadius: '50%', background: c, border: 'none', cursor: 'pointer', outline: selColor === c ? `3px solid ${c}` : 'none', outlineOffset: 2, boxShadow: selColor === c ? `0 0 8px ${c}80` : 'none', transition: 'transform 0.15s' }}
                    onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.15)')}
                    onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                  />
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={addNote} className="btn" style={{ flex: 1, background: `${selColor}22`, color: selColor, border: `1px solid ${selColor}44` }}>
                Agregar
              </button>
              <button onClick={() => setAdding(false)} className="btn btn-ghost">Cancelar</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {state.notes.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '48px 20px', color: 'var(--text-dim)' }}>
          <StickyNoteIcon size={32} style={{ margin: '0 auto 12px', opacity: 0.25 }} />
          <p style={{ fontSize: '0.9rem' }}>No hay notas aún</p>
        </div>
      ) : (
        <div className="masonry">
          <AnimatePresence>
            {state.notes.map(note => <NoteCard key={note.id} note={note} />)}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

/* ── Main ProyectosTab ───────────────────────────────── */
export default function ProyectosTab() {
  const { state, updateState } = useApp();
  const dragId = useRef<string | null>(null);

  const handleDragStart = (e: React.DragEvent, id: string) => {
    dragId.current = id;
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', id);
  };

  const handleDrop = (e: React.DragEvent, status: KanbanStatus) => {
    e.preventDefault();
    const id = dragId.current || e.dataTransfer.getData('text/plain');
    if (!id) return;
    updateState({ kanban: state.kanban.map(t => t.id === id ? { ...t, status } : t) });
    dragId.current = null;
  };

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <h2 className="grad-violet" style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 800, fontSize: '2rem', marginBottom: 8 }}>
          Notas & Kanban
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Tablero de proyectos con drag & drop y notas rápidas persistentes.
        </p>
      </div>

      {/* Kanban section */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <Layers size={18} style={{ color: '#8b5cf6' }} />
          <h3 className="grad-violet" style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: '1.1rem' }}>
            Tablero de Proyectos
          </h3>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)', marginLeft: 4 }}>— arrastrá las tarjetas entre columnas</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {COLUMNS.map(col => (
            <KanbanColumn
              key={col.status} col={col}
              tickets={state.kanban.filter(t => t.status === col.status)}
              onDragStart={handleDragStart}
              onDrop={handleDrop}
            />
          ))}
        </div>
      </div>

      {/* Sticky notes */}
      <StickyNotes />
    </div>
  );
}
