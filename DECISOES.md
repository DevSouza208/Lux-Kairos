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
