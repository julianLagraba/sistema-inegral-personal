'use client';

import { useState } from 'react';
import { useApp } from '@/lib/context';
import { motion, AnimatePresence } from 'framer-motion';
import { Exercise } from '@/lib/types';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import {
  Target, TrendingUp, Dumbbell, Plus, Edit3, Check, X, Trash2,
  Flame, Scale,
} from 'lucide-react';

/* ── Circular Progress Ring ──────────────────────────── */
function Ring({ pct, color, value, max, unit }: {
  pct: number; color: string; value: number; max: number; unit: string;
}) {
  const r    = 42;
  const circ = 2 * Math.PI * r;
  const dash = Math.min(pct, 1) * circ;
  const size = 104;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <div style={{ position: 'relative', width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={8} />
          <circle
            cx={size/2} cy={size/2} r={r}
            fill="none" stroke={color} strokeWidth={8}
            strokeLinecap="round"
            strokeDasharray={`${dash} ${circ}`}
            style={{
              transform: 'rotate(-90deg)',
              transformOrigin: '50% 50%',
              transition: 'stroke-dasharray 0.6s ease',
              filter: `drop-shadow(0 0 6px ${color}99)`,
            }}
          />
        </svg>
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>{value}</span>
          <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>/{max}{unit}</span>
        </div>
      </div>
      <span style={{ fontSize: '0.78rem', fontWeight: 600, color, textAlign: 'center' }}>
        {Math.round(pct * 100)}%
      </span>
    </div>
  );
}

/* ── Macro Tracker ──────────────────────────────────── */
function MacroTracker() {
  const { state, updateState } = useApp();
  const today    = new Date().toISOString().split('T')[0];
  const todayMac = state.macros.find(m => m.date === today);

  const [proteins, setProteins] = useState(String(todayMac?.proteins ?? ''));
  const [calories, setCalories] = useState(String(todayMac?.calories ?? ''));
  const [editGoals, setEditGoals] = useState(false);
  const [gProt, setGProt] = useState(String(state.gymGoals.proteinGoal));
  const [gCal,  setGCal]  = useState(String(state.gymGoals.calorieGoal));

  const protPct = Number(proteins) / state.gymGoals.proteinGoal;
  const calPct  = Number(calories)  / state.gymGoals.calorieGoal;

  const saveMacros = () => {
    const filtered = state.macros.filter(m => m.date !== today);
    updateState({ macros: [...filtered, { date: today, proteins: Number(proteins), calories: Number(calories) }] });
  };

  const saveGoals = () => {
    updateState({ gymGoals: { ...state.gymGoals, proteinGoal: Number(gProt), calorieGoal: Number(gCal) } });
    setEditGoals(false);
  };

  return (
    <div className="glass" style={{ padding: '28px 28px 24px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Flame size={20} style={{ color: '#10b981' }} />
          <h3 className="grad-emerald" style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: '1.1rem' }}>
            Tracker Diario
          </h3>
        </div>
        <button onClick={() => setEditGoals(!editGoals)} className="btn btn-ghost btn-icon">
          <Edit3 size={14} />
        </button>
      </div>

      {/* Edit goals */}
      <AnimatePresence>
        {editGoals && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }} style={{ overflow: 'hidden', marginBottom: 20 }}>
            <div className="glass" style={{ padding: '16px', borderRadius: 12, marginBottom: 8 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
                <div>
                  <label style={{ color: 'var(--text-muted)', fontSize: '0.72rem', display: 'block', marginBottom: 6 }}>
                    Meta proteínas (g)
                  </label>
                  <input type="number" className="flow-input" value={gProt} onChange={e => setGProt(e.target.value)} />
                </div>
                <div>
                  <label style={{ color: 'var(--text-muted)', fontSize: '0.72rem', display: 'block', marginBottom: 6 }}>
                    Meta calorías
                  </label>
                  <input type="number" className="flow-input" value={gCal} onChange={e => setGCal(e.target.value)} />
                </div>
              </div>
              <button onClick={saveGoals} className="btn btn-emerald" style={{ width: '100%' }}>
                <Check size={14} /> Guardar metas
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rings */}
      <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', marginBottom: 28, gap: 20 }}>
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: '0.75rem', fontWeight: 600, color: '#10b981', marginBottom: 12 }}>Proteínas</p>
          <Ring pct={protPct} color="#10b981" value={Number(proteins) || 0} max={state.gymGoals.proteinGoal} unit="g" />
        </div>
        <div style={{ width: 1, height: 100, background: 'rgba(255,255,255,0.07)' }} />
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: '0.75rem', fontWeight: 600, color: '#3b82f6', marginBottom: 12 }}>Calorías</p>
          <Ring pct={calPct} color="#3b82f6" value={Number(calories) || 0} max={state.gymGoals.calorieGoal} unit="kcal" />
        </div>
      </div>

      {/* Inputs */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <div>
          <label style={{ fontSize: '0.75rem', fontWeight: 600, color: '#10b981', display: 'block', marginBottom: 8 }}>
            Proteínas (g)
          </label>
          <input
            type="number" inputMode="numeric" className="flow-input"
            style={{ textAlign: 'center', fontSize: '1.2rem', fontWeight: 700 }}
            value={proteins} placeholder="0"
            onChange={e => setProteins(e.target.value)}
            id="input-proteins"
          />
        </div>
        <div>
          <label style={{ fontSize: '0.75rem', fontWeight: 600, color: '#3b82f6', display: 'block', marginBottom: 8 }}>
            Calorías
          </label>
          <input
            type="number" inputMode="numeric" className="flow-input"
            style={{ textAlign: 'center', fontSize: '1.2rem', fontWeight: 700 }}
            value={calories} placeholder="0"
            onChange={e => setCalories(e.target.value)}
            id="input-calories"
          />
        </div>
      </div>

      <button onClick={saveMacros} id="save-macros-btn" className="btn btn-emerald" style={{ width: '100%', fontSize: '0.9rem', padding: '13px' }}>
        <Check size={15} /> Guardar — {today}
      </button>
    </div>
  );
}

/* ── Weight Tracker ─────────────────────────────────── */
function WeightTracker() {
  const { state, updateState } = useApp();
  const [currentW, setCurrentW] = useState(String(state.weights.at(-1)?.weight ?? ''));
  const [targetW,  setTargetW]  = useState(String(state.gymGoals.targetWeight));

  const save = () => {
    if (!currentW) return;
    const today    = new Date().toISOString().split('T')[0];
    const filtered = state.weights.filter(w => w.date !== today);
    const sorted   = [...filtered, { date: today, weight: Number(currentW) }].sort((a,b) => a.date.localeCompare(b.date));
    updateState({ weights: sorted, gymGoals: { ...state.gymGoals, targetWeight: Number(targetW) } });
  };

  const chartData = state.weights.slice(-30).map(w => ({
    date: w.date.slice(5),
    Peso: w.weight,
    Objetivo: state.gymGoals.targetWeight,
  }));

  const lastW = state.weights.at(-1)?.weight;
  const diff  = lastW ? (state.gymGoals.targetWeight - lastW).toFixed(1) : null;

  return (
    <div className="glass" style={{ padding: '28px 28px 24px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Scale size={20} style={{ color: '#3b82f6' }} />
          <h3 className="grad-blue" style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: '1.1rem' }}>
            Progreso Corporal
          </h3>
        </div>
        {lastW && (
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: '1.6rem', fontWeight: 800, color: '#60a5fa', lineHeight: 1 }}>{lastW} <span style={{ fontSize: '0.85rem' }}>kg</span></p>
            {diff && (
              <p style={{ fontSize: '0.72rem', color: Number(diff) > 0 ? '#f59e0b' : '#10b981', marginTop: 2 }}>
                {Number(diff) > 0 ? `↑ ${diff} kg para meta` : '✓ Objetivo alcanzado'}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Inputs */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <div>
          <label style={{ fontSize: '0.75rem', fontWeight: 600, color: '#60a5fa', display: 'block', marginBottom: 8 }}>
            Peso actual (kg)
          </label>
          <input
            type="number" inputMode="decimal" step="0.1" className="flow-input"
            style={{ textAlign: 'center', fontSize: '1.2rem', fontWeight: 700 }}
            value={currentW} placeholder="75.0"
            onChange={e => setCurrentW(e.target.value)}
            id="input-weight"
          />
        </div>
        <div>
          <label style={{ fontSize: '0.75rem', fontWeight: 600, color: '#a78bfa', display: 'block', marginBottom: 8 }}>
            Objetivo (kg)
          </label>
          <input
            type="number" inputMode="decimal" step="0.1" className="flow-input"
            style={{ textAlign: 'center', fontSize: '1.2rem', fontWeight: 700 }}
            value={targetW} placeholder="80.0"
            onChange={e => setTargetW(e.target.value)}
            id="input-target-weight"
          />
        </div>
      </div>

      <button onClick={save} id="save-weight-btn" className="btn btn-primary" style={{ width: '100%', padding: '13px', marginBottom: 24 }}>
        <TrendingUp size={15} /> Registrar peso hoy
      </button>

      {/* Chart */}
      {chartData.length >= 2 ? (
        <>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 12 }}>Últimos 30 registros</p>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={chartData} margin={{ top: 4, right: 8, left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="date" tick={{ fill: 'rgba(148,163,184,0.5)', fontSize: 10 }} />
              <YAxis tick={{ fill: 'rgba(148,163,184,0.5)', fontSize: 10 }} domain={['auto','auto']} />
              <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, color: '#e2e8f0', fontSize: 12 }} />
              <Line type="monotone" dataKey="Peso" stroke="#3b82f6" strokeWidth={2.5} dot={{ fill: '#3b82f6', r: 3 }} activeDot={{ r: 5 }} />
              <Line type="monotone" dataKey="Objetivo" stroke="rgba(139,92,246,0.5)" strokeWidth={1.5} strokeDasharray="6 4" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </>
      ) : (
        <div style={{ textAlign: 'center', padding: '24px 0', color: 'var(--text-dim)', border: '1px dashed rgba(255,255,255,0.08)', borderRadius: 10 }}>
          <TrendingUp size={22} style={{ margin: '0 auto 8px', opacity: 0.35 }} />
          <p style={{ fontSize: '0.8rem' }}>Registrá al menos 2 pesos para ver el gráfico</p>
        </div>
      )}
    </div>
  );
}

/* ── Exercise Table ──────────────────────────────────── */
function ExerciseTable({ dayId, exercises }: { dayId: string; exercises: Exercise[] }) {
  const { state, updateState } = useApp();
  const [editIdx, setEditIdx] = useState<number | null>(null);
  const [form,    setForm]    = useState<Exercise>({ name: '', sets: 3, reps: '10', notes: '' });
  const [adding,  setAdding]  = useState(false);
  const [newEx,   setNewEx]   = useState<Exercise>({ name: '', sets: 3, reps: '10', notes: '' });

  const mutate = (exs: Exercise[]) =>
    updateState({ trainingDays: state.trainingDays.map(d => d.id === dayId ? { ...d, exercises: exs } : d) });

  const saveEdit = (idx: number) => { const u = [...exercises]; u[idx] = form; mutate(u); setEditIdx(null); };
  const remove   = (idx: number) => mutate(exercises.filter((_, i) => i !== idx));
  const addEx    = () => { if (!newEx.name.trim()) return; mutate([...exercises, newEx]); setNewEx({ name: '', sets: 3, reps: '10', notes: '' }); setAdding(false); };

  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="flow-table">
        <thead>
          <tr>
            <th style={{ minWidth: 180 }}>Ejercicio</th>
            <th style={{ width: 64 }}>Series</th>
            <th style={{ width: 96 }}>Reps</th>
            <th>Nota</th>
            <th style={{ width: 72 }}></th>
          </tr>
        </thead>
        <tbody>
          {exercises.map((ex, i) => (
            editIdx === i ? (
              <tr key={i} style={{ background: 'rgba(59,130,246,0.05)' }}>
                <td><input className="flow-input" style={{ padding: '6px 10px' }} value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} /></td>
                <td><input type="number" className="flow-input" style={{ padding: '6px', width: 56, textAlign: 'center' }} value={form.sets} onChange={e => setForm(f => ({ ...f, sets: Number(e.target.value) }))} /></td>
                <td><input className="flow-input" style={{ padding: '6px', width: 88 }} value={form.reps} onChange={e => setForm(f => ({ ...f, reps: e.target.value }))} /></td>
                <td><input className="flow-input" style={{ padding: '6px 10px' }} value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} /></td>
                <td>
                  <div style={{ display: 'flex', gap: 4 }}>
                    <button onClick={() => saveEdit(i)} className="btn btn-emerald btn-icon" style={{ padding: 6 }}><Check size={12} /></button>
                    <button onClick={() => setEditIdx(null)} className="btn btn-ghost btn-icon" style={{ padding: 6 }}><X size={12} /></button>
                  </div>
                </td>
              </tr>
            ) : (
              <tr key={i} className="group">
                <td style={{ fontWeight: 500 }}>{ex.name}</td>
                <td>
                  <span style={{ background: 'rgba(16,185,129,0.12)', color: '#6ee7b7', border: '1px solid rgba(16,185,129,0.25)', padding: '2px 10px', borderRadius: 6, fontFamily: 'monospace', fontSize: '0.82rem', whiteSpace: 'nowrap' }}>
                    {ex.sets}
                  </span>
                </td>
                <td>
                  <span style={{ background: 'rgba(59,130,246,0.12)', color: '#93c5fd', border: '1px solid rgba(59,130,246,0.25)', padding: '2px 10px', borderRadius: 6, fontFamily: 'monospace', fontSize: '0.82rem', whiteSpace: 'nowrap' }}>
                    ×{ex.reps}
                  </span>
                </td>
                <td style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{ex.notes || '—'}</td>
                <td>
                  <div style={{ display: 'flex', gap: 4, opacity: 0, transition: 'opacity 0.15s' }}
                    ref={el => {
                      if (!el) return;
                      const tr = el.closest('tr');
                      if (!tr) return;
                      tr.addEventListener('mouseenter', () => (el.style.opacity = '1'));
                      tr.addEventListener('mouseleave', () => (el.style.opacity = '0'));
                    }}
                  >
                    <button onClick={() => { setForm(ex); setEditIdx(i); }} className="btn btn-ghost btn-icon" style={{ padding: 6 }}><Edit3 size={11} /></button>
                    <button onClick={() => remove(i)} className="btn btn-danger btn-icon" style={{ padding: 6 }}><Trash2 size={11} /></button>
                  </div>
                </td>
              </tr>
            )
          ))}

          {/* Add row */}
          {adding && (
            <tr style={{ background: 'rgba(59,130,246,0.04)' }}>
              <td><input className="flow-input" style={{ padding: '6px 10px' }} value={newEx.name} onChange={e => setNewEx(n => ({ ...n, name: e.target.value }))} placeholder="Ejercicio…" autoFocus /></td>
              <td><input type="number" className="flow-input" style={{ padding: '6px', width: 56, textAlign: 'center' }} value={newEx.sets} onChange={e => setNewEx(n => ({ ...n, sets: Number(e.target.value) }))} /></td>
              <td><input className="flow-input" style={{ padding: '6px', width: 88 }} value={newEx.reps} onChange={e => setNewEx(n => ({ ...n, reps: e.target.value }))} /></td>
              <td><input className="flow-input" style={{ padding: '6px 10px' }} value={newEx.notes} onChange={e => setNewEx(n => ({ ...n, notes: e.target.value }))} placeholder="Nota" /></td>
              <td>
                <div style={{ display: 'flex', gap: 4 }}>
                  <button onClick={addEx} className="btn btn-primary btn-icon" style={{ padding: 6 }}><Check size={12} /></button>
                  <button onClick={() => setAdding(false)} className="btn btn-ghost btn-icon" style={{ padding: 6 }}><X size={12} /></button>
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {!adding && (
        <button
          onClick={() => setAdding(true)}
          className="btn btn-ghost"
          style={{ width: '100%', marginTop: 12, padding: '10px', border: '1px dashed rgba(255,255,255,0.1)', color: 'var(--text-dim)', justifyContent: 'center' }}
        >
          <Plus size={13} /> Agregar ejercicio
        </button>
      )}
    </div>
  );
}

/* ── Training Plan ───────────────────────────────────── */
function TrainingPlan() {
  const { state } = useApp();
  const [sel, setSel] = useState(0);
  const dayColors = ['#3b82f6','#10b981','#8b5cf6','#f59e0b','#f43f5e'];
  const cur = state.trainingDays[sel];

  return (
    <div className="glass" style={{ padding: '28px 28px 24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
        <Dumbbell size={20} style={{ color: '#10b981' }} />
        <h3 className="grad-emerald" style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: '1.1rem' }}>
          Plan de Entrenamiento
        </h3>
      </div>

      {/* Day pills */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
        {state.trainingDays.map((d, i) => (
          <button
            key={d.id} onClick={() => setSel(i)} id={`training-day-${i}`}
            className="btn"
            style={{
              padding: '8px 16px', fontSize: '0.8rem',
              background: sel === i ? `${dayColors[i]}22` : 'rgba(255,255,255,0.05)',
              color: sel === i ? dayColors[i] : 'var(--text-secondary)',
              border: `1px solid ${sel === i ? `${dayColors[i]}44` : 'rgba(255,255,255,0.08)'}`,
            }}
          >
            {d.name.split('—')[0].trim()}
          </button>
        ))}
      </div>

      {cur && (
        <motion.div key={cur.id} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <h4 style={{ fontWeight: 700, fontSize: '0.95rem', color: dayColors[sel] }}>{cur.name}</h4>
            <span style={{ fontSize: '0.72rem', padding: '3px 10px', borderRadius: 999, background: 'rgba(255,255,255,0.05)', color: 'var(--text-muted)' }}>
              {cur.exercises.length} ejercicios
            </span>
          </div>
          <ExerciseTable dayId={cur.id} exercises={cur.exercises} />
        </motion.div>
      )}
    </div>
  );
}

/* ── Main GymTab ─────────────────────────────────────── */
export default function GymTab() {
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h2 className="grad-emerald" style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 800, fontSize: '2rem', marginBottom: 8 }}>
          Gym & Macros
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Seguimiento nutricional, progreso corporal y plan de hipertrofia.</p>
      </div>

      {/* Left + Right columns */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 24, alignItems: 'start' }}>
        {/* Left: macros + weight */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <MacroTracker />
          <WeightTracker />
        </div>
        {/* Right: training */}
        <TrainingPlan />
      </div>
    </div>
  );
}
