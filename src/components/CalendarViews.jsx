import React from 'react';
import {
  WEEKDAYS_SHORT, addDays, isSameDay, monthGrid, pad, startOfWeek, toKey,
} from '../lib/dates.jsx';
import { categoryOf, minutesOf } from '../lib/storage.jsx';

const HOURS = Array.from({ length: 24 }, (_, i) => i);
const HOUR_HEIGHT = 52;

function eventsOn(events, date) {
  const key = toKey(date);
  return events
    .filter((e) => e.date === key)
    .sort((a, b) => a.start.localeCompare(b.start));
}

export function MonthView({ cursor, selectedDate, events, onSelectDay, onEditEvent }) {
  const days = monthGrid(cursor);
  const today = new Date();
  return (
    <div className="month">
      <div className="month-weekdays">
        {WEEKDAYS_SHORT.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      <div className="month-grid">
        {days.map((day) => {
          const dayEvents = eventsOn(events, day);
          const classes = [
            'month-cell',
            day.getMonth() !== cursor.getMonth() ? 'outside' : '',
            isSameDay(day, today) ? 'today' : '',
            isSameDay(day, selectedDate) ? 'selected' : '',
            day.getDay() === 0 || day.getDay() === 6 ? 'weekend' : '',
          ].join(' ');
          return (
            <div
              key={toKey(day)}
              className={classes}
              role="button"
              tabIndex={0}
              onClick={() => onSelectDay(day)}
              onDoubleClick={() => onSelectDay(day, true)}
              onKeyDown={(e) => e.key === 'Enter' && onSelectDay(day)}
              aria-label={day.toLocaleDateString('pt-BR')}
            >
              <span className="month-daynum">{day.getDate()}</span>
              <div className="month-events">
                {dayEvents.slice(0, 3).map((event) => (
                  <button
                    key={event.id}
                    type="button"
                    className="month-event"
                    style={{ '--event-color': categoryOf(event.category).color }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onEditEvent(event);
                    }}
                    title={`${event.start} · ${event.title}`}
                  >
                    <span className="month-event-time">{event.start}</span> {event.title}
                  </button>
                ))}
                {dayEvents.length > 3 && (
                  <span className="month-more">+{dayEvents.length - 3} mais</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TimeGrid({ days, events, onSelectDay, onEditEvent, onNewAt }) {
  const today = new Date();
  return (
    <div className="timegrid" style={{ '--cols': days.length }}>
      <div className="timegrid-head">
        <span className="timegrid-gutter" />
        {days.map((day) => (
          <button
            key={toKey(day)}
            type="button"
            className={`timegrid-dayhead${isSameDay(day, today) ? ' today' : ''}`}
            onClick={() => onSelectDay(day)}
          >
            <span>{WEEKDAYS_SHORT[day.getDay()]}</span>
            <strong>{day.getDate()}</strong>
          </button>
        ))}
      </div>
      <div className="timegrid-body">
        <div className="timegrid-hours">
          {HOURS.map((h) => (
            <span key={h} style={{ height: HOUR_HEIGHT }}>{pad(h)}:00</span>
          ))}
        </div>
        {days.map((day) => (
          <div
            key={toKey(day)}
            className={`timegrid-col${isSameDay(day, today) ? ' today' : ''}`}
            style={{ height: HOUR_HEIGHT * 24 }}
            onDoubleClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const hour = Math.min(23, Math.max(0, Math.floor((e.clientY - rect.top) / HOUR_HEIGHT)));
              onNewAt(day, `${pad(hour)}:00`);
            }}
          >
            {HOURS.map((h) => (
              <span key={h} className="timegrid-line" style={{ top: h * HOUR_HEIGHT }} />
            ))}
            {eventsOn(events, day).map((event) => {
              const top = (minutesOf(event.start) / 60) * HOUR_HEIGHT;
              const height = Math.max(26, ((minutesOf(event.end) - minutesOf(event.start)) / 60) * HOUR_HEIGHT - 3);
              return (
                <button
                  key={event.id}
                  type="button"
                  className="timegrid-event"
                  style={{
                    top,
                    height,
                    '--event-color': categoryOf(event.category).color,
                  }}
                  onClick={() => onEditEvent(event)}
                  title={`${event.start} – ${event.end} · ${event.title}`}
                >
                  <strong>{event.title}</strong>
                  <span>{event.start} – {event.end}</span>
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

export function WeekView(props) {
  const start = startOfWeek(props.cursor);
  const days = Array.from({ length: 7 }, (_, i) => addDays(start, i));
  return <TimeGrid {...props} days={days} />;
}

export function DayView(props) {
  return <TimeGrid {...props} days={[props.cursor]} />;
}
