import type { Game } from './Game';

export abstract class Scene {
    protected game: Game;

    constructor(game: Game) {
        this.game = game;
    }

    /**
     * Called when the scene is entered.
     * Ideal for initialization, event listeners, etc.
     */
    abstract enter(): void;

    /**
     * Called when the scene is exited.
     * Ideal for cleanup, removing event listeners, etc.
     */
    abstract exit(): void;

    /**
     * Core update loop for the scene.
     * @param dt Delta time in seconds
     */
    abstract update(dt: number): void;

    /**
     * Core render loop for the scene.
     * @param ctx CanvasRenderingContext2D
     */
    abstract render(ctx: CanvasRenderingContext2D): void;
}
