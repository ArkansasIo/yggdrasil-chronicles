# Yggdrasil Chronicles — The Shattered Realms

A fantasy adventure prototype built with Next.js 16, React 19, TypeScript and Tailwind CSS.

## Requirements
- Node.js 20.9 or newer
- pnpm (or npm)

## Run locally
```bash
pnpm install
pnpm dev
```
Open http://localhost:3000.

## Quality checks
```bash
pnpm typecheck
pnpm build
```

## Game modules
- `lib/game/types.ts`: typed player, item, quest and world contracts.
- `lib/game/data.ts`: realms, regions, enemies, equipment and quests.
- `lib/game/engine.ts`: combat, rewards, leveling and state transitions.
- `lib/game/storage.ts`: versioned browser save persistence.
- `components/game-dashboard.tsx`: world, character, inventory, quest and map interface.

Saves are stored locally in the browser. Online accounts and multiplayer require a server and database.
