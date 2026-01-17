import { writable } from 'svelte/store';

export const gameState = writable({
    currentScene: 'MainMenu',
    fps: 0,
    score: 0,
    isPaused: false
});
