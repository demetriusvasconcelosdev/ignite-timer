# Ignite Timer

Time focused work sessions and review completed or interrupted cycles.

## Run locally

Install Node 24.18+ and run `npm install`, `npm run dev` or `npm run build` for a type-checked production bundle.

The timer uses an absolute deadline and survives reloads.

## Project structure

`src/domain/cycles.ts` owns the model rules. The React screen lives in `src/ui` and the entry point mounts it. Browser integration lives in `src/infrastructure`. The application defines a storage port and validates restored state. React hooks in `src/ui` bind it to the browser adapter.

## Verification

Run `npm test` and `npm run build` with Node 24.18 or newer.

<!-- fluxo -->
## Fluxo da aplicação

Informe o projeto e inicie um ciclo de 25 minutos. Ao interromper a contagem, o histórico mantém o nome, a duração planejada e o estado do ciclo.

**1. Configuração do ciclo**

![Configuração do ciclo](docs/fluxo/1.png)

**2. Contagem em andamento**

![Contagem em andamento](docs/fluxo/2.png)

**3. Histórico após a interrupção**

![Histórico após a interrupção](docs/fluxo/3.png)
<!-- /fluxo -->
