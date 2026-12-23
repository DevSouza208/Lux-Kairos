import React from 'react';
import { useEffect, useState } from 'react';
import { CATEGORIES } from '../lib/storage.jsx';

export default function EventModal({ draft, onClose, onSave, onDelete }) {
  const [form, setForm] = useState(draft);
  const [error, setError] = useState('');

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError('Dá um título pro compromisso.');
      return;
    }
    if (!form.date) {
      setError('Escolhe uma data.');
      return;
    }
    if (form.end <= form.start) {
      setError('O fim precisa ser depois do início.');
      return;
    }
    onSave({ ...form, title: form.title.trim() });
  };

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="modal" onSubmit={submit} role="dialog" aria-modal="true" aria-label={form.id ? 'Editar evento' : 'Novo evento'}>
        <header className="modal-head">
          <h2>{form.id ? 'Editar evento' : 'Novo evento'}</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Fechar">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </header>

        <label className="field">
          <span>Título</span>
          <input autoFocus value={form.title} onChange={set('title')} placeholder="O que vai acontecer?" />
        </label>

        <div className="field-row">
          <label className="field">
            <span>Data</span>
            <input type="date" value={form.date} onChange={set('date')} />
          </label>
          <label className="field">
            <span>Início</span>
            <input type="time" value={form.start} onChange={set('start')} />
          </label>
          <label className="field">
            <span>Fim</span>
            <input type="time" value={form.end} onChange={set('end')} />
          </label>
        </div>

        <div className="field">
          <span>Categoria</span>
          <div className="category-row">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`category-chip${form.category === cat.id ? ' active' : ''}`}
                style={{ '--chip-color': cat.color }}
                onClick={() => setForm((f) => ({ ...f, category: cat.id }))}
              >
                <span className="category-dot" />
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <label className="field">
          <span>Descrição (opcional)</span>
          <textarea rows={3} value={form.description} onChange={set('description')} placeholder="Detalhes, link, endereço…" />
        </label>

        {error && <p className="modal-error">{error}</p>}

        <footer className="modal-foot">
          {form.id ? (
            <button type="button" className="btn-danger" onClick={() => onDelete(form.id)}>
              Excluir
            </button>
          ) : (
            <span />
          )}
          <div className="modal-actions">
            <button type="button" className="btn-ghost" onClick={onClose}>Cancelar</button>
            <button type="submit" className="btn-primary">Salvar</button>
          </div>
        </footer>
      </form>
    </div>
  );
}
