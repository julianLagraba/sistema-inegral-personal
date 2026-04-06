import { AppState, DaySchedule, TrainingDay, KanbanTicket, StickyNote } from './types';

export const DEFAULT_SCHEDULE: DaySchedule[] = [
  {
    day: 'Lunes',
    blocks: [
      { id: 'l1', start: '08:00', end: '12:00', label: 'Trabajo Remoto', category: 'trabajo' },
      { id: 'l2', start: '15:00', end: '17:10', label: 'Física Práctica (V)', category: 'fisica' },
      { id: 'l3', start: '17:30', end: '19:00', label: 'Gimnasio', category: 'gym' },
      { id: 'l4', start: '22:00', end: '00:30', label: 'Ocio / Guitarra', category: 'ocio' },
    ],
  },
  {
    day: 'Martes',
    blocks: [
      { id: 'm1', start: '08:00', end: '12:00', label: 'Trabajo Remoto', category: 'trabajo' },
      { id: 'm2', start: '12:00', end: '14:00', label: 'Gimnasio', category: 'gym' },
      { id: 'm3', start: '16:35', end: '18:05', label: 'Física Teórica (V)', category: 'fisica' },
      { id: 'm4', start: '21:00', end: '00:30', label: 'Ocio', category: 'ocio' },
    ],
  },
  {
    day: 'Miércoles',
    blocks: [
      { id: 'mi1', start: '07:00', end: '13:00', label: 'Oficina Cba', category: 'trabajo' },
      { id: 'mi2', start: '13:00', end: '17:00', label: 'Análisis Matemático (V)', category: 'analisis' },
      { id: 'mi3', start: '17:30', end: '19:00', label: 'Gimnasio', category: 'gym' },
    ],
  },
  {
    day: 'Jueves',
    blocks: [
      { id: 'j1', start: '07:00', end: '13:00', label: 'Oficina Cba', category: 'trabajo' },
      { id: 'j2', start: '15:00', end: '16:25', label: 'Legislación (P)', category: 'legislacion' },
      { id: 'j3', start: '17:00', end: '18:30', label: 'Gimnasio', category: 'gym' },
    ],
  },
  {
    day: 'Viernes',
    blocks: [
      { id: 'v1', start: '08:00', end: '12:00', label: 'Trabajo Remoto', category: 'trabajo' },
      { id: 'v2', start: '12:00', end: '14:00', label: 'Gimnasio', category: 'gym' },
      { id: 'v3', start: '15:00', end: '18:00', label: 'Estudio Intensivo', category: 'estudio' },
    ],
  },
  { day: 'Sábado', blocks: [] },
  { day: 'Domingo', blocks: [] },
];

export const DEFAULT_TRAINING_DAYS: TrainingDay[] = [
  {
    id: 'day1',
    name: 'Día 1 — Empuje',
    exercises: [
      { name: 'Press banca plano barra', sets: 4, reps: '6-8', notes: 'Pesado / control' },
      { name: 'Press inclinado mancuernas', sets: 3, reps: '8-10', notes: 'Buen recorrido' },
      { name: 'Press militar', sets: 4, reps: '8-10', notes: '' },
      { name: 'Elevaciones laterales', sets: 4, reps: '12-15', notes: 'Sin balanceo' },
      { name: 'Extensión tríceps polea alta', sets: 4, reps: '10-12', notes: '' },
    ],
  },
  {
    id: 'day2',
    name: 'Día 2 — Tirón',
    exercises: [
      { name: 'Dominadas / Jalón prono', sets: 4, reps: '8-10', notes: 'Rango completo' },
      { name: 'Remo barra / Pendlay', sets: 4, reps: '8-10', notes: 'Espalda recta' },
      { name: 'Curl bíceps barra', sets: 3, reps: '8-10', notes: '' },
      { name: 'Curl invertido', sets: 3, reps: '12-15', notes: 'Foco braquiorradial' },
      { name: 'Paseo del granjero', sets: 3, reps: '40s', notes: 'Al fallo de agarre' },
    ],
  },
  {
    id: 'day3',
    name: 'Día 3 — Piernas A',
    exercises: [
      { name: 'Sentadilla libre barra', sets: 4, reps: '6-8', notes: 'Pesado / profundo' },
      { name: 'Prensa 45°', sets: 4, reps: '10-12', notes: '' },
      { name: 'Extensión cuádriceps', sets: 3, reps: '12-15', notes: 'Retener 1s arriba' },
      { name: 'Elevación talones parado', sets: 4, reps: '15', notes: '' },
    ],
  },
  {
    id: 'day4',
    name: 'Día 4 — Torso',
    exercises: [
      { name: 'Press banca plano / declinado', sets: 3, reps: '10-12', notes: '' },
      { name: 'Remo polea baja / mancuerna', sets: 3, reps: '10-12', notes: '' },
      { name: 'Elev. laterales + Pájaros (superserie)', sets: 3, reps: '12+12', notes: '' },
      { name: 'Curl martillo + Press francés (superserie)', sets: 3, reps: '12+10', notes: '' },
      { name: 'Curl muñeca apoyado', sets: 4, reps: '15-20', notes: 'Lento' },
    ],
  },
  {
    id: 'day5',
    name: 'Día 5 — Piernas B',
    exercises: [
      { name: 'Peso muerto rumano', sets: 4, reps: '8-10', notes: 'Estirar isquio' },
      { name: 'Estocadas búlgaras mancuernas', sets: 3, reps: '10/pierna', notes: '' },
      { name: 'Camilla isquiotibiales', sets: 3, reps: '12-15', notes: '' },
      { name: 'Elevación talones sentado', sets: 4, reps: '15-20', notes: '' },
    ],
  },
];

export const DEFAULT_KANBAN: KanbanTicket[] = [
  { id: 'k1', title: 'Rockcito (Tablaturas)', description: 'Plataforma interactiva de tablaturas con AlphaTab', priority: 'high', status: 'inprogress', createdAt: new Date().toISOString() },
  { id: 'k2', title: 'GameLens Web', description: 'App de análisis de videojuegos', priority: 'medium', status: 'inprogress', createdAt: new Date().toISOString() },
  { id: 'k3', title: 'E-commerce Nonino Caffe', description: 'Tienda online de café de especialidad', priority: 'medium', status: 'inprogress', createdAt: new Date().toISOString() },
  { id: 'k4', title: 'Sistema control fichadas Muni', description: 'Sistema de registro de asistencia municipal', priority: 'high', status: 'inprogress', createdAt: new Date().toISOString() },
  { id: 'k5', title: 'Setup entorno dev', description: 'Configurar herramientas y flujo de trabajo', priority: 'low', status: 'done', createdAt: new Date().toISOString() },
];

export const DEFAULT_NOTES: StickyNote[] = [
  { id: 'n1', content: '📌 Revisar PR de Rockcito antes del viernes', color: '#3b82f6', createdAt: new Date().toISOString() },
  { id: 'n2', content: '🎸 Practicar escala pentatónica menor — mi a sol', color: '#8b5cf6', createdAt: new Date().toISOString() },
  { id: 'n3', content: '💪 Objetivo: llegar a 80kg manteniendo cintura', color: '#10b981', createdAt: new Date().toISOString() },
  { id: 'n4', content: '📘 Rendir Física Teórica — parcial en 3 semanas', color: '#f59e0b', createdAt: new Date().toISOString() },
];

export const DEFAULT_GYM_GOALS = {
  proteinGoal: 160,
  calorieGoal: 3200,
  targetWeight: 80,
};

export const DEFAULT_APP_STATE: AppState = {
  schedule: DEFAULT_SCHEDULE,
  macros: [],
  weights: [],
  gymGoals: DEFAULT_GYM_GOALS,
  trainingDays: DEFAULT_TRAINING_DAYS,
  kanban: DEFAULT_KANBAN,
  notes: DEFAULT_NOTES,
};
