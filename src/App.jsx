import React from 'react';
import { useEffect, useMemo, useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import RightPanel from './components/RightPanel.jsx';
import EventModal from './components/EventModal.jsx';
import { DayView, MonthView, WeekView } from './components/CalendarViews.jsx';
import { addDays, addMonths, rangeLabel, toKey } from './lib/dates.jsx';
import { loadEvents, loadTheme, newId, saveEvents, saveTheme } from './lib/storage.jsx';
import { LOGO_KAIROS } from './lib/logo.jsx';

const VIEWS = [
  { id: 'month', label: 'Mês' },
  { id: 'week', label: 'Semana' },
  { id: 'day', label: 'Dia' },
];

export default function App() {
  const [view, setView] = useState('month');
  const [cursor, setCursor] = useState(() => new Date());
  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const [events, setEvents] = useState(loadEvents);
  const [draft, setDraft] = useState(null);
  const [theme, setTheme] = useState(loadTheme);

  useEffect(() => saveEvents(events), [events]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    saveTheme(theme);
  }, [theme]);

  const selectedEvents = useMemo(
    () => events.filter((e) => e.date === toKey(selectedDate)),
    [events, selectedDate],
  );

  const navigate = (dir) => {
    if (view === 'month') setCursor((c) => addMonths(c, dir));
    else if (view === 'week') setCursor((c) => addDays(c, dir * 7));
    else setCursor((c) => addDays(c, dir));
  };

  const goToday = () => {
    const today = new Date();
    setCursor(today);
    setSelectedDate(today);
  };

  const openNew = (date = selectedDate, start = '09:00') => {
    const [h, m] = start.split(':').map(Number);
    const endHour = Math.min(23, h + 1);
    setDraft({
      id: null,
      title: '',
      date: toKey(date),
      start,
      end: `${String(endHour).padStart(2, '0')}:${String(m).padStart(2, '0')}`,
      category: 'pessoal',
      description: '',
    });
  };

  const selectDay = (day, create = false) => {
    setSelectedDate(day);
    setCursor(day);
    if (create) openNew(day);
  };

  const saveEvent = (event) => {
    setEvents((list) =>
      event.id
        ? list.map((e) => (e.id === event.id ? event : e))
        : [...list, { ...event, id: newId() }],
    );
    setDraft(null);
  };

  const deleteEvent = (id) => {
    setEvents((list) => list.filter((e) => e.id !== id));
    setDraft(null);
  };

  const viewProps = {
    cursor,
    selectedDate,
    events,
    onSelectDay: selectDay,
    onEditEvent: (event) => setDraft({ ...event }),
    onNewAt: openNew,
  };

  return (
    <div className="app">
      <Sidebar
        onNewEvent={() => openNew()}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      />

      <main className="calendar-area">
        <header className="topbar">
          <div className="topbar-title">
            <div className="brand-lockup">
              <img className="brand-logo" src={LOGO_KAIROS} alt="" width="54" height="54" />
              <div className="brand-text">
                <h1>Lux.<span className="brand-accent">Kairos</span></h1>
                <p className="brand-sub"><span className="brand-accent">καιρός</span> - BY LUX TOOLS</p>
              </div>
            </div>
            <p className="range-label">{rangeLabel(view, cursor)}</p>
          </div>
          <div className="topbar-actions">
            <div className="view-switch" role="tablist" aria-label="Visão do calendário">
              {VIEWS.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  role="tab"
                  aria-selected={view === v.id}
                  className={view === v.id ? 'active' : ''}
                  onClick={() => setView(v.id)}
                >
                  {v.label}
                </button>
              ))}
            </div>
            <div className="nav-buttons">
              <button type="button" className="icon-btn" onClick={() => navigate(-1)} aria-label="Anterior">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m14 6-6 6 6 6" /></svg>
              </button>
              <button type="button" className="btn-ghost" onClick={goToday}>Hoje</button>
              <button type="button" className="icon-btn" onClick={() => navigate(1)} aria-label="Próximo">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m10 6 6 6-6 6" /></svg>
              </button>
            </div>
            <button type="button" className="btn-primary" onClick={() => openNew()}>
              + Novo evento
            </button>
          </div>
        </header>

        {view === 'month' && <MonthView {...viewProps} />}
        {view === 'week' && <WeekView {...viewProps} />}
        {view === 'day' && <DayView {...viewProps} />}

        <p className="hint">Clique num dia pra selecionar · clique duplo pra criar evento · clique num evento pra editar</p>
      </main>

      <RightPanel
        selectedDate={selectedDate}
        events={selectedEvents}
        onEditEvent={(event) => setDraft({ ...event })}
        onNewEvent={() => openNew()}
      />

      {draft && (
        <EventModal
          draft={draft}
          onClose={() => setDraft(null)}
          onSave={saveEvent}
          onDelete={deleteEvent}
        />
      )}
    </div>
  );
}
