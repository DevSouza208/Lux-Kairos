import React from 'react';
import { useEffect, useState } from 'react';
import { isSameDay, longDate, pad } from '../lib/dates.jsx';
import { categoryOf } from '../lib/storage.jsx';

export default function RightPanel({ selectedDate, events, onEditEvent, onNewEvent }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const showingToday = isSameDay(selectedDate, now);
  const dayEvents = [...events].sort((a, b) => a.start.localeCompare(b.start));

  return (
    <aside className="right-panel">
      <section className="clock-card">
        <div className="clock-time">
          {pad(now.getHours())}:{pad(now.getMinutes())}
          <span className="clock-seconds">:{pad(now.getSeconds())}</span>
        </div>
        <div className="clock-date">{longDate(now)}</div>
        <div className="clock-motto">καιρός — o momento certo</div>
      </section>

      <section className="today-card">
        <header className="today-head">
          <h2>{showingToday ? 'Hoje' : longDate(selectedDate)}</h2>
          <span className="today-count">
            {dayEvents.length === 0
              ? 'nada marcado'
              : `${dayEvents.length} ${dayEvents.length === 1 ? 'compromisso' : 'compromissos'}`}
          </span>
        </header>

        {dayEvents.length === 0 ? (
          <div className="today-empty">
            <p>Um dia em branco, esperando o momento certo.</p>
            <button type="button" className="btn-ghost" onClick={onNewEvent}>
              + Marcar algo
            </button>
          </div>
        ) : (
          <ul className="today-list">
            {dayEvents.map((event) => {
              const cat = categoryOf(event.category);
              return (
                <li key={event.id}>
                  <button type="button" className="today-item" onClick={() => onEditEvent(event)}>
                    <span className="today-bar" style={{ background: cat.color }} />
                    <span className="today-main">
                      <span className="today-title">{event.title}</span>
                      <span className="today-meta">
                        {event.start} – {event.end} · {cat.label}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </aside>
  );
}
