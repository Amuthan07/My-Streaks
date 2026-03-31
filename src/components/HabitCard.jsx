import React from 'react';
import { RefreshCw, Trash2, Trophy } from 'lucide-react';

export function HabitCard({ habit, onReset, onDelete }) {
  const diff = Math.abs(new Date() - new Date(habit.startDate));
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  
  return (
    <div className="card glass-effect">
      <div className="card-header">
        <h3 className="card-title">{habit.name}</h3>
        <div className="streak-badge">
          <span className="streak-number">{days}</span>
          <span className="streak-unit">Days</span>
        </div>
      </div>
      <div className="card-body">
        <div className="stats-row">
          <Trophy size={16} className="text-gold" />
          <span>Best: <strong>{habit.longestStreak || 0}</strong> days</span>
        </div>
        <p className="start-date text-muted">Since {new Date(habit.startDate).toLocaleDateString()}</p>
      </div>
      <div className="card-actions">
        <button className="btn btn-warning" onClick={() => onReset(habit.id)}>
          <RefreshCw size={16} /> Reset
        </button>
        <button className="btn btn-danger" onClick={() => onDelete(habit.id)}>
          <Trash2 size={16} /> Delete
        </button>
      </div>
    </div>
  );
}
