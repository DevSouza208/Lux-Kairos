# Decisões — Lux Kairos

Registro das decisões relevantes do projeto, em ordem cronológica.
A cada decisão nova, acrescentar uma seção com a data — sem apagar as antigas
(se uma decisão mudar, registrar a mudança como decisão nova).

---

## 2026-12-22 — Nascimento do projeto

### Nome
**Lux Kairos**, de καιρός (*kairós*) = o momento certo, a hora oportuna —
diferente de *chronos*, o tempo que passa no relógio. Nome aprovado pelo
Reginaldo. Segue o padrão grego/latim da casa: matriz **Lux**, suíte
**Logic**, **Platia** e **Axia**, marca de roupas **Parresia**.

### Propósito
- Calendário moderno, bonito e funcional, complementar ao **Axia**.
- Fácil de integrar/embutir em outros apps: dentro do Axia, do Platia e dos
  que vierem.
- Sistema de agendamento: além de criar os próprios eventos, mandar um link
  pra alguém escolher um dos horários disponíveis que ninguém escolheu ainda.
- Possibilidade de checkout/pagamento na reserva.
- Ideia central: uma forma de **administrar o próprio dia**.

### Stack
- **React + Vite**, construído **do zero** — sem copiar o calendário do Platia
  (no máximo inspiração de estilo, e mesmo assim a decisão foi refazer).
- Projeto mora na pasta `E:\Lux Kairos` no PC do Reginaldo.

### Design
- Regra **60-30-10**: uma cor escura, uma clara e uma só nos destaques.
- Paleta escolhida (**B1**):
  - 60% — ébano quente `#12100D` (fundo)
  - 30% — marfim `#F7F1E5` (texto/superfícies claras)
  - 10% — ouro velho `#C9A227` (destaques: hoje, selecionado, botão principal)
- Layout: sidebar bem encolhida, só com ícones; calendário logo após, ao
  centro; painel direito com relógio no topo e lista de "hoje" embaixo, pra
  ver rapidamente o que tem em cada dia.

### Escopo da v1
- Começar por um **calendário funcional**: visões mês/semana/dia, criar/editar/
  excluir eventos, lista de hoje sincronizada.
- Persistência local (`localStorage`) nesta primeira versão.
- Agendamento público e checkout são evolução, não v1.

### Decisões pendentes
- **Pagamento**: cobrar via Pix já na reserva desde a primeira versão do
  agendamento público, ou primeiro só reservar e plugar a cobrança depois?
  (Recomendação registrada: reservar primeiro, Pix depois, sem quebrar a base.)
- **Multiusuário**: só o Reginaldo no começo, ou já nasce multiusuário/empresa
  igual ao Axia, cada um com calendário e link próprios?
  (Recomendação registrada: já multiusuário, pra não refazer a base depois.)
- **Backend**: seguir o padrão Lux — Cloudflare Pages + D1 (e R2 se precisar),
  repo próprio, `*.pages.dev` — quando sair do `localStorage`.

---

## 2026-12-22 — Feedback visual da v1: turquesa e nova tipografia

Ao ver a v1 no ar (lux-kairos.pages.dev), o Reginaldo rejeitou duas coisas:
a **tipografia serifada** (Fraunces nos títulos/relógio) e o **dourado**
("o dourado não casou com o app"), sugerindo **turquesa** no lugar.

### Nova paleta (60-30-10 mantido)
- 60% — ébano quente `#12100D` (fundo, inalterado)
- 30% — marfim `#F7F1E5` (texto/superfícies claras, inalterado)
- 10% — **turquesa `#2DD4BF`** (destaques: hoje, selecionado, botão
  principal, segundos do relógio), substituindo o ouro velho `#C9A227`.
  Hover/realce claro: `#5EEAD4`. Texto sobre o turquesa: `#04211C`
  (verde-petróleo bem escuro, contraste alto nos botões e pílulas).
- A categoria "Pessoal", que usava o dourado, passou a usar o turquesa.

### Nova tipografia
- **Sora** (sans moderna, via Google Fonts) nos títulos, relógio, "Hoje",
  modal e números do calendário — nada de serifada.
- **Inter** continua na interface/corpo.

---

## 2026-12-22 — Turquesa aprovado e modo claro

O Reginaldo viu o turquesa no ar e aprovou ("o azul turquesa ficou legal")
e pediu **modo claro**. Implementado com os dois temas via variáveis CSS
semânticas + `data-theme` no `<html>`:

- **Escuro (padrão, primeira visita)**: inalterado — 60% ébano `#12100D`,
  30% marfim `#F7F1E5`, 10% turquesa `#2DD4BF`.
- **Claro (60-30 invertido)**: 60% marfim `#F7F1E5` de fundo, superfícies
  marfim claro `#FFFBF2`, 30% ébano `#12100D` como texto/contraste, 10%
  turquesa — preenchimento um pouco mais profundo (`#14B8A6`, hover
  `#2DD4BF`) e turquesa de texto `#0F766E` pra manter contraste sobre o
  fundo claro.
- Alternância por botão sol/lua na sidebar; a escolha persiste em
  `localStorage` (`lux-kairos:tema:v1`) e é aplicada antes do CSS carregar
  (script inline no `index.html`), sem flash do tema errado.

---

## 2026-12-22 — Fonte escolhida: Manrope

De cinco opções apresentadas (Sora, Outfit, Space Grotesk, Manrope e
Plus Jakarta Sans), o Reginaldo escolheu a **Manrope** (opção D): "não é
gordinha demais, mas também não é fininha, ela é bonita". Achou a Outfit
elegante, mas foi de Manrope. Sugestão dele: "brincar com o negrito em
alguns lugares".

- **Manrope** (Google Fonts, pesos 400–800) substitui a Sora como fonte
  display: títulos, relógio, "Hoje", modal e números do calendário.
- Hierarquia de pesos: relógio grande e título principal em **800**;
  títulos de seção/modal e destaques em **700**; subtítulos, labels e
  números dos dias em **600**; dia de hoje/selecionado em **800**;
  contador de compromissos em **700**.
- **Inter** continua na interface/corpo.

---

## 2026-12-23 — Logo escolhida e padrão Lux.Nome

O Reginaldo apresentou as logos irmãs (Lux.Platia e Lux.Axia) e pediu a do
Kairos na mesma família: símbolo glossy turquesa + **Lux.Kairos** ("Lux." na
cor do texto, "Kairos" em turquesa) + **καιρός - BY LUX TOOLS** embaixo.

- As versões geradas pela Muse foram rejeitadas por ele — primeiro as de
  linha (SVG), depois as glossy com **bolinha/esfera** ("o problema acho que
  é essa bolinha") e as de **lâminas** ("isso aí não tem nada a ver").
- A logo final é a gerada pelo **Gemini** e escolhida por ele ("usa esse
  mesmo"): **K turquesa de fita entrelaçada com estrela de quatro pontas no
  centro**, no gradiente petróleo → turquesa da paleta.
- Arquivos: símbolo transparente 512px (fundo branco removido e recortado)
  e favicon 256px (símbolo sobre ébano `#12100D` arredondado).
- Nota técnica: a logo vai **embutida como data URI** no código
  (`src/lib/logo.jsx`, WebP 256px com transparência, ~15 kB; favicon PNG
  64px embutido no `index.html`), porque o push pro GitHub via conector só
  aceita arquivos de texto UTF-8 — binário não sobe. A fonte da verdade no
  repo é o data URI; o PNG 512 e o favicon 256 ficam guardados fora do
  repo, na pasta `logo/` local (no `.gitignore`), junto do original do
  Gemini.
- Aplicação no app: lockup no topo (símbolo + Lux.Kairos + καιρός - BY LUX
  TOOLS, com o rótulo do período ao lado), símbolo na sidebar no lugar do κ,
  título da aba "Lux.Kairos — o momento certo" e favicon. Nos dois temas:
  no claro, "Lux." vira ébano e o turquesa de texto escurece pra contraste.

---

## 2026-12-23 — Tema escuro aliviado e bordas mais evidentes

Feedback do Reginaldo vendo o app no ar: "dar uma aliviada no preto, tá
muito estralado, e deixaria as bordas mais evidentes só um pouco".

- A paleta oficial 60-30-10 continua sendo a referência (ébano `#12100D`,
  marfim `#F7F1E5`, turquesa `#2DD4BF`); o fundo do tema escuro passa a
  usar uma **derivação aliviada** do ébano: grafite quente `#1C1914`.
- Superfícies sobem proporcionalmente mantendo a hierarquia:
  `#26221B` (superfície) e `#322C22` (superfície/hover).
- Bordas um pouco mais evidentes: `#4A3E2C` (antes `#33291B`), com as
  variantes suaves em rgba quente de opacidade um pouco maior — só um
  pouco, sem virar grade chamativa.
- Tema claro inalterado. Fundo anti-flash do `index.html` acompanhou o
  novo fundo escuro.

---

## 2026-12-23 — Redesign azul/turquesa (pegada do Platia)

Vendo o Lux.Platia ao lado do Kairos, o Reginaldo pediu a mesma pegada
artística: **azul escuro (60), azul bem claro quase branco (30) e turquesa
como destaque (10)**. Sai a paleta quente ébano/marfim (inclusive a
derivação aliviada do mesmo dia).

- **Tema escuro**: fundo azul-marinho `#0A1628`, superfícies
  `#101E36`/`#182B47` translúcidas com blur (vidro), bordas azuladas um
  pouco evidentes `#2C476E`, texto azul bem claro quase branco `#EAF4FF`,
  turquesa `#2DD4BF` só nos destaques. Gradientes suaves azul→turquesa e
  brilho leve nos botões/destaques.
- **Tema claro ("amanhecer")**: fundo azul clarinho `#EEF5FC`, superfícies
  brancas/azuladas, texto azul-marinho `#0C1E38`, turquesa mais profundo
  (`#0D9488`, texto `#0F766E`) pra contraste.
- **Categorias** reajustadas pra harmonizar: Pessoal turquesa `#2DD4BF`,
  Trabalho índigo `#818CF8`, Saúde verde-água `#34D399`, Social violeta
  `#C084FC`, Foco céu `#38BDF8`.
- **A cena artística noturna** (vale azul, aurora turquesa, lua e relógio
  de sol, gerada nessa noite) **NÃO vai no calendário** — correção do
  Reginaldo: foto atrás deixaria o calendário carregado demais. A arte
  fica guardada em `logo/` pra **futura tela de login**, quando ela
  existir. O calendário fica limpo; a pegada artística vem da paleta e
  dos detalhes sutis.

---

## 2026-12-23 — Estudo de UI/UX e refinamento de design

Pedido do Reginaldo: estudar bastante UI/UX, experiência e sentimento ao
ver a tela, e fazer um design bom. Sentimento-alvo do Kairos: **calma,
clareza e "momento certo"** — a mesma alma acolhedora do Platia, sem foto
atrás do calendário (foto só no login futuro).

### Princípios estudados (fontes)
- **Hierarquia e densidade em calendários**: cor com parcimônia, hierarquia
  tipográfica, destaque sutil de hoje/selecionado, respiro pra não
  sobrecarregar (Digital Thrive, guia de calendar UI).
- **Escalas, não valores soltos**: espaçamento 4/8pt, escala tipográfica,
  hierarquia por peso/cor antes de tamanho (Refactoring UI; guias de
  hierarquia visual/Gestalt — proximidade, uma ação primária por tela).
- **Dark mode bem feito**: fundo não-preto, elevação por luminosidade
  (superfície mais alta = mais clara), texto off-white, acento mais claro/
  menos saturado, contraste WCAG AA 4.5:1 texto e 3:1 componentes/foco.
- **Glassmorphism com moderação**: vidro precisa de tint opaco o bastante
  pra contraste determinístico (0.65–0.85), blur contido (8–20px), poucos
  painéis, fallback opaco sem backdrop-filter.
- **Microinterações**: feedback em 150–250ms, ease-out na entrada, saída
  mais rápida, animar transform/opacity, respeitar prefers-reduced-motion.
- **Cor e emoção**: azul = calma, confiança, estabilidade; turquesa como
  acento vivo pontual. Excesso de azul esfria — respiro e luz equilibram.
- **Estado vazio acolhedor**: informa, encanta e guia, com uma ação clara
  — nunca beco sem saída nem cara de erro.
- **Foco visível**: :focus-visible com anel de 2px e contraste 3:1+.

### O que foi aplicado
- **Hierarquia do topo**: marca menor (24px) e o período (ex.: DEZEMBRO DE
  2026) virou protagonista (20px, texto principal) — o olho lê "onde estou
  no tempo" antes da marca. Uma ação primária turquesa por tela.
- **Respiro**: gaps/paddings principais na escala 4/8pt (tokens --esp-*),
  layout com 24px de margem/gap.
- **Contraste**: texto terciário estava em ~3.7:1 (escuro) e ~2.7:1
  (claro), abaixo do AA; subiu pra ≥4.5:1 nos dois temas.
- **Vidro moderado**: tint mais opaco (0.86/0.88), blur 14→10px, fallback
  opaco via @supports.
- **Calendário**: fim de semana com véu sutil, dias fora do mês sem apagar
  os eventos (só o número esmaece), chips de evento maiores/legíveis
  (12px, tabular-nums no horário).
- **Relógio com presença sem gritar**: 56→48px, segundos 22px.
- **Estado vazio do "Hoje"**: caixa tracejada acolhedora com ação clara.
- **Movimento**: tokens de duração/easing, press feedback (scale .97),
  modal entra em 240ms ease-out, prefers-reduced-motion respeitado.
- **Acessibilidade**: foco com anel duplo, alvos da sidebar 44px,
  ::selection turquesa.

Fontes principais: digitalthriveai.com (calendar UI), skillopedia.ai
(Refactoring UI), dpopstudio.co e zetavise.com (dark mode/glass),
builtux.com (microinterações), teanso.com (psicologia da cor),
uxdictionary.io (estados vazios), overlayqa.com (foco/WCAG).
- **Azul-noite (feedback do Reginaldo)**: o azul `#0A1628` estava "azul
  demais". Fundo e painéis escurecidos e dessaturados pra um azul-noite
  quase neutro — fundo `#060D18`, superfícies `#0B1524`/`#111F33`, bordas
  mais discretas `#1D3049`, brilhos de fundo reduzidos. O turquesa fica
  como único destaque vivo da tela. Tema claro inalterado.

---

## 2026-12-23 — Azul dessaturado: conforto, organização, ordem, paz

Feedback do Reginaldo sobre o azul-noite recém-aplicado: "esse azul tá
muito caneta estourada, não tá casando com o turquesa. Faz dar um
sentimento de conforto, organização, ordem, paz".

Diagnóstico: o azul estava saturado/vibrante demais (azul de caneta,
~60% de saturação no fundo) e brigava com o turquesa — dois vivos
competindo. Correção: dessaturar fundo/painéis/bordas pra um
slate/navy profundo e calmo; o turquesa vira o **único elemento vivo**
da tela — é isso que casa os dois.

- **Tema escuro**: fundo `#060D18` → **`#0D1219`** (saturação ~60%→32%),
  superfícies `#0B1524`/`#111F33` → **`#141B24`/`#1C2531`**, bordas
  `#1D3049` → **`#2A3542`** (suaves em slate rgba), texto `#EAF4FF` →
  **`#EDF2F7`** (branco frio calmo; secundários slate claros), brilhos
  radiais contidos (turquesa 0.09→0.05, azul virou slate 0.05), vidro
  saturate 1.2→1.05. Turquesa `#2DD4BF` inalterado, agora sozinho no
  papel de vivo.
- **Categorias dessaturadas** pra não competir: Trabalho `#818CF8` →
  `#8A94C7`, Saúde `#34D399` → `#5FBFA3`, Social `#C084FC` → `#B49ACB`,
  Foco `#38BDF8` → `#6FA8C9`. Pessoal segue turquesa.
- **Tema claro** na mesma direção: fundo `#EEF5FC` → **`#F2F5F8`**,
  superfície-2 `#E6EBF0`, bordas `#CBD5DF`, texto `#0C1E38` →
  **`#1B2735`** (slate escuro), brilhos suavizados, vidro saturate 1.0.
- **Contraste WCAG AA conferido por cálculo**: escuro — texto 13.7–16.7:1,
  secundário 6.6–7.6:1, terciário 4.8–5.4:1, turquesa 8.3–10.1:1;
  claro — texto 12.6–15.1:1, secundário 5.4–6.1:1, terciário 5.0–5.8:1,
  turquesa-texto 4.6–5.5:1. Tudo ≥4.5:1.
- Anti-flash do `index.html` acompanhou (`#0D1219` / `#F2F5F8`).
