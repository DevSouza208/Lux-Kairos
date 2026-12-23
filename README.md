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

Redesign de 2026-12-23 na pegada do Lux.Platia, ajustado no mesmo dia:
slate/navy dessaturado e calmo (conforto, organização, ordem, paz),
branco frio e turquesa como único destaque vivo — o azul saturado
"caneta estourada" brigava com o turquesa.

| Papel | Cor | Uso |
|---|---|---|
| 60% | Slate/navy calmo `#0D1219` | fundo |
| 30% | Branco frio `#EDF2F7` | texto e superfícies claras |
| 10% | Turquesa `#2DD4BF` | destaques: hoje, selecionado, botão principal |

Tema escuro: painéis slate translúcidos com blur (vidro), superfícies
`#141B24`/`#1C2531`, bordas slate `#2A3542`, brilho turquesa bem contido
nos destaques. Calendário limpo, sem
foto atrás — a cena artística noturna gerada pro projeto fica guardada
pra futura tela de login.
Layout: sidebar encolhida só com ícones, calendário ao centro e painel
direito com relógio ao vivo + lista de "hoje".

**Modo claro e escuro**: botão sol/lua na sidebar alterna os temas (escuro é
o padrão da primeira visita; a escolha fica salva no navegador). O claro é o
"amanhecer" da mesma paleta — fundo slate clarinho `#F2F5F8`, texto
slate escuro `#1B2735` e turquesa mais profundo (`#0D9488`, texto
`#0F766E`) pra manter o contraste.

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
