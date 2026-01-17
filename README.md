# Svelte Game Starter Kit

A lightweight, canvas-based game engine starter kit built with [Svelte](https://svelte.dev/). Designed for building 2D games with a structured architecture.

## Features

- **Custom Game Loop**: Accurate time-step loop handling updates and rendering (`src/lib/core/Loop.ts`).
- **Scene Management**: System to manage and switch between game states like Menus and Levels (`src/lib/core/Scene.ts`).
- **Entity System**: Base class for game objects with modular `update()` and `render()` methods (`src/lib/core/Entity.ts`).
- **Canvas Rendering**: Direct 2D canvas manipulation for performance.
- **Reactive UI**: Integrated Svelte stores for HUDs and debug info (`src/lib/stores/game.store.ts`).

## Project Structure

```
src/lib/
├── core/           # Core engine logic (Game, Scene, Entity, Loop)
├── scenes/         # specific game scenes (MainMenu, Level1)
├── systems/        # Global systems (Input, Audio - compliant with ECS pattern)
└── stores/         # Svelte stores for UI reactivity
```

## Developing

1.  **Install dependencies**:
    ```sh
    npm install
    ```

2.  **Start development server**:
    ```sh
    npm run dev
    # or
    npm run dev -- --open
    ```

## Building

To create a production version of your app:

```sh
npm run build
```

You can preview the production build with `npm run preview`.
