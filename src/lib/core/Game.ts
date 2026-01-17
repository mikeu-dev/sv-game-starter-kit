import { Loop } from './Loop';
import type { Scene } from './Scene';
import { CanvasRenderer } from '../renderer/CanvasRenderer';
import { InputSystem } from '../systems/InputSystem';

export class Game {
    public renderer: CanvasRenderer;
    public loop: Loop;
    public input: InputSystem;
    private currentScene: Scene | null = null;

    // Store reference to scenes
    private scenes: Map<string, new (game: Game) => Scene> = new Map();

    constructor(canvas: HTMLCanvasElement) {
        this.renderer = new CanvasRenderer(canvas);
        this.input = new InputSystem();
        this.loop = new Loop((dt) => this.gameLoop(dt));
    }

    start(): void {
        this.loop.start();
    }

    stop(): void {
        this.loop.stop();
    }

    registerScene(name: string, sceneClass: new (game: Game) => Scene): void {
        this.scenes.set(name, sceneClass);
    }

    setScene(name: string): void {
        const SceneClass = this.scenes.get(name);
        if (!SceneClass) {
            console.warn(`Scene ${name} not found`);
            return;
        }

        if (this.currentScene) {
            this.currentScene.exit();
        }

        this.currentScene = new SceneClass(this);
        this.currentScene.enter();
    }

    private gameLoop(dt: number): void {
        if (this.currentScene) {
            this.currentScene.update(dt);
            this.renderer.clear();
            this.currentScene.render(this.renderer.ctx);
        }
    }
}
