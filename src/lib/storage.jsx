import { addDays, pad, toKey } from './dates.jsx';

const KEY = 'lux-kairos:eventos:v1';
const THEME_KEY = 'lux-kairos:tema:v1';

// Tema: primeira visita = escuro; a escolha fica salva no navegador.
// O script inline no index.html lê a mesma chave antes do CSS pra não piscar.
export function loadTheme() {
  try {
    return localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // armazenamento indisponível: o tema vale só pra esta sessão
  }
}

export const CATEGORIES = [
  { id: 'pessoal', label: 'Pessoal', color: '#2DD4BF' },
  { id: 'trabalho', label: 'Trabalho', color: '#D08C60' },
  { id: 'saude', label: 'Saúde', color: '#8FAE8B' },
  { id: 'social', label: 'Social', color: '#B08CC6' },
  { id: 'foco', label: 'Foco', color: '#7FA3B8' },
];

export const categoryOf = (id) => CATEGORIES.find((c) => c.id === id) || CATEGORIES[0];

function seed() {
  const today = new Date();
  const at = (offset, start, end, title, category, description = '') => ({
    id: `exemplo-${offset}-${start}`,
    title: `${title} (exemplo)`,
    date: toKey(addDays(today, offset)),
    start,
    end,
    category,
    description,
  });
  return [
    at(0, '09:00', '10:00', 'Planejar o dia', 'foco', 'Evento de exemplo — pode apagar.'),
    at(0, '14:00', '15:00', 'Reunião', 'trabalho'),
    at(1, '08:30', '09:30', 'Treino', 'saude'),
    at(2, '19:00', '21:00', 'Jantar com amigos', 'social'),
  ];
}

export function loadEvents() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw === null) {
      const examples = seed();
      localStorage.setItem(KEY, JSON.stringify(examples));
      return examples;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveEvents(events) {
  try {
    localStorage.setItem(KEY, JSON.stringify(events));
  } catch {
    // armazenamento indisponível: a v1 continua funcionando em memória
  }
}

export const newId = () =>
  `evt-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export const minutesOf = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

export const timeLabel = (hhmm) => {
  const [h, m] = hhmm.split(':');
  return `${pad(Number(h))}:${m}`;
};
