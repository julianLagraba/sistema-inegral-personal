import { AppState } from './types';

export function exportToCSV(state: AppState): void {
  const lines: string[] = [];

  // === WEIGHT HISTORY ===
  lines.push('=== HISTORIAL DE PESO ===');
  lines.push('Fecha,Peso (kg)');
  state.weights.forEach(w => lines.push(`${w.date},${w.weight}`));
  lines.push('');

  // === MACROS HISTORY ===
  lines.push('=== HISTORIAL DE MACROS ===');
  lines.push('Fecha,Proteínas (g),Calorías');
  state.macros.forEach(m => lines.push(`${m.date},${m.proteins},${m.calories}`));
  lines.push('');

  // === TRAINING PLAN ===
  lines.push('=== PLAN DE ENTRENAMIENTO ===');
  lines.push('Día,Ejercicio,Series,Repeticiones,Notas');
  state.trainingDays.forEach(day => {
    day.exercises.forEach(ex => {
      lines.push(`${day.name},${ex.name},${ex.sets},${ex.reps},"${ex.notes}"`);
    });
  });
  lines.push('');

  // === SCHEDULE ===
  lines.push('=== ITINERARIO SEMANAL ===');
  lines.push('Día,Inicio,Fin,Actividad,Categoría');
  state.schedule.forEach(day => {
    day.blocks.forEach(block => {
      lines.push(`${day.day},${block.start},${block.end},"${block.label}",${block.category}`);
    });
  });
  lines.push('');

  // === KANBAN ===
  lines.push('=== PROYECTOS (KANBAN) ===');
  lines.push('ID,Título,Estado,Prioridad,Fecha creación');
  state.kanban.forEach(ticket => {
    lines.push(`${ticket.id},"${ticket.title}",${ticket.status},${ticket.priority || ''},${ticket.createdAt}`);
  });

  const csvContent = lines.join('\r\n');
  const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `julian-flow-export-${new Date().toISOString().split('T')[0]}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
