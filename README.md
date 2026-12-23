# Lux.Kairos

> καιρός - BY LUX TOOLS — o momento certo.

Calendário da suíte **Lux** (Logic, Platia, Axia), complementar ao Axia e
pensado pra ser embutido nos outros apps da suíte. A ideia central: administrar
o próprio dia — e, nas próximas versões, deixar outras pessoas agendarem
horários com você por um link público, com checkout na reserva.

## Como rodar

```powershell
cd "E:\Lux Kairos"
npm install
npm run dev
```

Abre em http://localhost:5173

Pra gerar a versão de produção: `npm run build` (saída em `dist/`).

## Stack

- **React 18 + Vite** — do zero, sem copiar o Platia.
- CSS puro com variáveis (sem framework de UI), ícones SVG inline.
- Logo: K turquesa de fita com estrela no centro, embutida como data URI
  em `src/lib/logo.jsx` (WebP transparente; favicon embutido no
  `index.html`), no padrão Lux.Nome da família (Lux.Platia, Lux.Axia).
- Tipografia: Manrope (títulos, relógio e números — pesos 600–800 conforme a hierarquia) + Inter (interface), via Google Fonts.
- Persistência da v1: `localStorage` do navegador.

## Design — regra 60-30-10

| Papel | Cor | Uso |
|---|---|---|
| 60% | Ébano quente `#12100D` | fundo |
| 30% | Marfim `#F7F1E5` | texto e superfícies claras |
| 10% | Turquesa `#2DD4BF` | destaques: hoje, selecionado, botão principal |

No tema escuro o fundo usa uma derivação aliviada do ébano — grafite
quente `#1C1914` (o `#12100D` puro ficou "estralado" demais); superfícies
`#26221B`/`#322C22` e bordas `#4A3E2C` fazem cards e contornos.
Layout: sidebar encolhida só com ícones, calendário ao centro e painel
direito com relógio ao vivo + lista de "hoje".

**Modo claro e escuro**: botão sol/lua na sidebar alterna os temas (escuro é
o padrão da primeira visita; a escolha fica salva no navegador). No claro o
60-30 inverte — marfim `#F7F1E5` de fundo, ébano `#12100D` como texto e o
turquesa um pouco mais profundo (`#14B8A6`, texto `#0F766E`) pra manter o
contraste.

## O que a v1 faz

- Visões **Mês / Semana / Dia**, navegação anterior/próximo/hoje, tudo em pt-BR.
- Criar, editar e excluir eventos (título, data, início, fim, categoria, descrição).
  Clique duplo num dia/horário cria; clicar num evento edita.
- Lista de "hoje" sincronizada com o dia selecionado.
- Modo claro/escuro com alternância na sidebar e escolha persistida.
- Eventos de exemplo na primeira abertura (marcados como exemplo, fáceis de apagar).

## Estrutura

```
src/
  components/   Sidebar, CalendarViews (mês/semana/dia), RightPanel, EventModal
  lib/          dates.jsx (datas pt-BR), storage.jsx (persistência e categorias)
  styles/       app.css (variáveis da paleta)
```

## Próximos passos

1. **Agendamento público**: página por link (`/agendar/:usuario`) onde a pessoa
   escolhe um horário disponível que ninguém pegou ainda.
2. **Checkout na reserva** (Pix é o caminho provável no Brasil).
3. **Embed**: script/iframe pra colocar o Kairos dentro do Axia, do Platia e
   dos próximos apps da suíte.
4. **Backend no padrão Lux**: Cloudflare Pages + D1 (e R2 se precisar),
   substituindo o `localStorage` — decisão de multiusuário/empresa ainda aberta.

As decisões do projeto ficam registradas em [DECISOES.md](DECISOES.md).
