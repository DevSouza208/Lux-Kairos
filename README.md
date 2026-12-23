# Lux Kairos

> καιρός — o momento certo.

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
- Tipografia: Fraunces (títulos e relógio) + Inter (interface), via Google Fonts.
- Persistência da v1: `localStorage` do navegador.

## Design — regra 60-30-10, paleta B1

| Papel | Cor | Uso |
|---|---|---|
| 60% | Ébano quente `#12100D` | fundo |
| 30% | Marfim `#F7F1E5` | texto e superfícies claras |
| 10% | Ouro velho `#C9A227` | destaques: hoje, selecionado, botão principal |

Derivações escuras quentes (`#1E1A14`, `#33291B`) fazem cards e bordas.
Layout: sidebar encolhida só com ícones, calendário ao centro e painel
direito com relógio ao vivo + lista de "hoje".

## O que a v1 faz

- Visões **Mês / Semana / Dia**, navegação anterior/próximo/hoje, tudo em pt-BR.
- Criar, editar e excluir eventos (título, data, início, fim, categoria, descrição).
  Clique duplo num dia/horário cria; clicar num evento edita.
- Lista de "hoje" sincronizada com o dia selecionado.
- Eventos de exemplo na primeira abertura (marcados como exemplo, fáceis de apagar).

## Estrutura

```
src/
  components/   Sidebar, CalendarViews (mês/semana/dia), RightPanel, EventModal
  lib/          dates.jsx (datas pt-BR), storage.jsx (persistência e categorias)
  styles/       app.css (variáveis da paleta B1)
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
