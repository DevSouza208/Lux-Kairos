import React from 'react';
import { LOGO_KAIROS } from '../lib/logo.jsx';
const Icon = ({ d, extra }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
    {extra}
  </svg>
);

const ITEMS = [
  { id: 'calendar', label: 'Calendário', d: 'M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z', extra: <><path d="M4 10h16" /><path d="M8 3v4M16 3v4" /></> },
  { id: 'agenda', label: 'Agenda do dia', d: 'M8 6h13M8 12h13M8 18h13', extra: <><path d="M3.5 6h.01M3.5 12h.01M3.5 18h.01" /></> },
  { id: 'booking', label: 'Agendamento público (em breve)', d: 'M10 14a5 5 0 0 0 7.1 0l2.4-2.4a5 5 0 0 0-7.1-7.1L11 5.9', extra: <path d="M14 10a5 5 0 0 0-7.1 0L4.5 12.4a5 5 0 0 0 7.1 7.1L13 18.1" /> },
  { id: 'settings', label: 'Configurações (em breve)', d: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z', extra: <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.51 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9c.24.6.86 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1Z" /> },
];

const SunIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

const MoonIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
  </svg>
);

export default function Sidebar({ onNewEvent, theme, onToggleTheme }) {
  const isDark = theme !== 'light';
  return (
    <nav className="sidebar" aria-label="Navegação principal">
      <div className="brand" title="Lux Kairos">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3.5 2" />
        </svg>
      </div>
      <button type="button" className="side-new" onClick={onNewEvent} title="Novo evento" aria-label="Novo evento">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>
      <div className="side-items">
        {ITEMS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            className={`side-item${i === 0 ? ' active' : ''}`}
            title={item.label}
            aria-label={item.label}
            aria-current={i === 0 ? 'page' : undefined}
          >
            <Icon d={item.d} extra={item.extra} />
          </button>
        ))}
      </div>
      <button
        type="button"
        className="side-item side-theme"
        onClick={onToggleTheme}
        title={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
        aria-label={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
        aria-pressed={!isDark}
      >
        {isDark ? <SunIcon /> : <MoonIcon />}
      </button>
      <div className="side-foot" title="Lux.Kairos — καιρός, o momento certo">
        <img className="side-logo" src={LOGO_KAIROS} alt="Lux.Kairos" width="36" height="36" />
      </div>
    </nav>
  );
}
