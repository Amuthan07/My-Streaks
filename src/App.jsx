import React, { useState } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { HabitCard } from './components/HabitCard';
import { EventCard } from './components/EventCard';
import { PlusCircle, Activity, HeartPulse } from 'lucide-react';

export default function App() {
  const [habits, setHabits] = useLocalStorage('streak-habits', []);
  const [events, setEvents] = useLocalStorage('streak-events', []);
  
  const [isAddingHabit, setIsAddingHabit] = useState(false);
  const [isAddingEvent, setIsAddingEvent] = useState(false);
  
  const [hName, setHName] = useState('');
  const [eName, setEName] = useState('');
  const [eInterval, setEInterval] = useState(90);
  
  const addHabit = (e) => {
    e.preventDefault();
    if (!hName.trim()) return;
    
    const newHabit = {
      id: crypto.randomUUID(),
      name: hName,
      startDate: new Date().toISOString(),
      longestStreak: 0
    };
    
    setHabits([...habits, newHabit]);
    setHName('');
    setIsAddingHabit(false);
  };
  
  const resetHabit = (id) => {
    setHabits(habits.map(h => {
      if (h.id === id) {
        const diff = Math.abs(new Date() - new Date(h.startDate));
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        
        return {
          ...h,
          startDate: new Date().toISOString(),
          longestStreak: Math.max(h.longestStreak || 0, days)
        };
      }
      return h;
    }));
  };
  
  const deleteHabit = (id) => {
    setHabits(habits.filter(h => h.id !== id));
  };
  
  const addEvent = (e) => {
    e.preventDefault();
    if (!eName.trim() || !eInterval) return;
    
    const newEvent = {
      id: crypto.randomUUID(),
      name: eName,
      lastOccurrenceDate: new Date().toISOString(),
      intervalDays: parseInt(eInterval, 10)
    };
    
    setEvents([...events, newEvent]);
    setEName('');
    setEInterval(90);
    setIsAddingEvent(false);
  };
  
  const logEvent = (id) => {
    setEvents(events.map(ev => {
      if (ev.id === id) {
        return { ...ev, lastOccurrenceDate: new Date().toISOString() };
      }
      return ev;
    }));
  };
  
  const deleteEvent = (id) => {
    setEvents(events.filter(e => e.id !== id));
  };
  
  return (
    <div className="app-container">
      <header className="app-header glass-effect">
        <div className="logo-container">
          <Activity className="brand-icon" size={32} />
          <h1>My<span className="brand-text">Streaks</span></h1>
        </div>
        <p className="tagline">Simple streak tracking.</p>
      </header>
      
      <main className="main-content">
        <section className="section">
          <div className="section-header">
            <h2>Active Streaks</h2>
            <button className="btn btn-primary" onClick={() => setIsAddingHabit(!isAddingHabit)}>
              <PlusCircle size={18} /> New Habit
            </button>
          </div>
          
          {isAddingHabit && (
            <form onSubmit={addHabit} className="form-card glass-effect fade-in">
              <input 
                type="text" 
                placeholder="e.g. Daily Workout" 
                value={hName}
                onChange={(e) => setHName(e.target.value)}
                autoFocus
              />
              <button type="submit" className="btn btn-primary">Start</button>
            </form>
          )}
          
          <div className="grid">
            {habits.length === 0 ? (
              <p className="empty-state">No habits yet. Click the button to start one!</p>
            ) : (
              habits.map(h => (
                <HabitCard 
                  key={h.id} 
                  habit={h} 
                  onReset={resetHabit} 
                  onDelete={deleteHabit} 
                />
              ))
            )}
          </div>
        </section>
        
        <div className="divider" />
        
        <section className="section">
          <div className="section-header">
            <h2>Milestones</h2>
            <button className="btn btn-primary" onClick={() => setIsAddingEvent(!isAddingEvent)}>
              <PlusCircle size={18} /> Add Event
            </button>
          </div>
          
          {isAddingEvent && (
            <form onSubmit={addEvent} className="form-card glass-effect fade-in">
              <input 
                type="text" 
                placeholder="e.g. Donation" 
                value={eName}
                onChange={(e) => setEName(e.target.value)}
              />
              <input 
                type="number" 
                placeholder="Days" 
                min="1"
                value={eInterval}
                onChange={(e) => setEInterval(e.target.value)}
              />
              <button type="submit" className="btn btn-primary">Track</button>
            </form>
          )}
          
          <div className="grid">
            {events.length === 0 ? (
              <p className="empty-state">Nothing here yet.</p>
            ) : (
              events.map(ev => (
                <EventCard 
                  key={ev.id} 
                  event={ev} 
                  onLogEvent={logEvent}
                  onDelete={deleteEvent}
                />
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

