<script lang="ts">
    import { onMount, onDestroy } from 'svelte';
    import { Game } from '$lib/core/Game';
    import { MainMenu } from '$lib/scenes/MainMenu';
    import { Level1 } from '$lib/scenes/Level1';
    import { gameState } from '$lib/stores/game.store';

    let canvas: HTMLCanvasElement;
    let game: Game;

    onMount(() => {
        if (!canvas) return;

        // Initialize Game
        game = new Game(canvas);

        // Register Scenes
        game.registerScene('MainMenu', MainMenu);
        game.registerScene('Level1', Level1);

        // Start
        game.setScene('MainMenu');
        game.start();
    });

    onDestroy(() => {
        if (game) {
            game.stop();
            game.input.stop();
        }
    });
</script>

<div class="game-container">
    <canvas bind:this={canvas}></canvas>
    
    <!-- UI Overlay Layer -->
    <div class="ui-layer">
        <div class="debug-info">
            FPS: {$gameState.fps} <br>
            Scene: {$gameState.currentScene}
        </div>
    </div>
</div>

<style>
    .game-container {
        position: relative;
        width: 100vw;
        height: 100vh;
        overflow: hidden;
        background: #000;
    }

    canvas {
        display: block;
        width: 100%;
        height: 100%;
    }

    .ui-layer {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none; /* Let clicks pass through to canvas */
    }

    .debug-info {
        position: absolute;
        top: 10px;
        left: 10px;
        color: lime;
        font-family: monospace;
        background: rgba(0, 0, 0, 0.5);
        padding: 5px;
    }
</style>
