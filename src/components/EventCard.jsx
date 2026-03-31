import React from 'react';
import { Calendar, Trash2, Clock } from 'lucide-react';

export function EventCard({ event, onLogEvent, onDelete }) {
  const last = new Date(event.lastOccurrenceDate);
  const next = new Date(last.getTime() + event.intervalDays * 24 * 60 * 60 * 1000);
  const diffTime = next.getTime() - Date.now();
  const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  const ready = daysLeft <= 0;
  
  return (
    <div className="card glass-effect event-card">
      <div className="card-header">
        <h3 className="card-title">{event.name}</h3>
        <span className={`status-badge ${ready ? 'ready' : 'waiting'}`}>
          {ready ? 'Ready' : `In ${daysLeft}d`}
        </span>
      </div>
      <div className="card-body">
        <div className="stats-row">
          <Clock size={16} className="text-secondary" />
          <span>Every <strong>{event.intervalDays}</strong> days</span>
        </div>
        <p className="text-muted">Last: {last.toLocaleDateString()}</p>
        <p className="highlight-date">Next: {next.toLocaleDateString()}</p>
      </div>
      <div className="card-actions">
        <button className="btn btn-primary" onClick={() => onLogEvent(event.id)}>
          <Calendar size={16} /> Mark Today
        </button>
        <button className="btn btn-danger" onClick={() => onDelete(event.id)}>
          <Trash2 size={16} /> Delete
        </button>
      </div>
    </div>
  );
}
