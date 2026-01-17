import { Scene } from '../core/Scene';
import { Entity } from '../core/Entity';
import { gameState } from '../stores/game.store';

class Player extends Entity {
    private speed: number = 300;
    private color: string = '#4caf50';

    constructor(x: number, y: number) {
        super(x, y);
        this.width = 50;
        this.height = 50;
    }

    update(dt: number, input: any, bounds: { width: number, height: number }): void {
        if (input.isKeyDown('ArrowLeft') || input.isKeyDown('a')) {
            this.x -= this.speed * dt;
        }
        if (input.isKeyDown('ArrowRight') || input.isKeyDown('d')) {
            this.x += this.speed * dt;
        }
        if (input.isKeyDown('ArrowUp') || input.isKeyDown('w')) {
            this.y -= this.speed * dt;
        }
        if (input.isKeyDown('ArrowDown') || input.isKeyDown('s')) {
            this.y += this.speed * dt;
        }

        // Keep in bounds
        this.x = Math.max(0, Math.min(this.x, bounds.width - this.width));
        this.y = Math.max(0, Math.min(this.y, bounds.height - this.height));
    }

    render(ctx: CanvasRenderingContext2D): void {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
}

export class Level1 extends Scene {
    private player: Player;

    constructor(game: any) {
        super(game);
        this.player = new Player(100, 100);
    }

    enter(): void {
        console.log('Entered Level1');
        gameState.update(s => ({ ...s, currentScene: 'Level1' }));
    }

    exit(): void {
        console.log('Exited Level1');
    }

    update(dt: number): void {
        // Back to menu
        if (this.game.input.isKeyDown('Escape')) {
            this.game.setScene('MainMenu');
            return;
        }

        this.player.update(dt, this.game.input, this.game.renderer);

        // Update FPS in store (infrequent update to avoid Reactivity spam)
        if (Math.random() < 0.05) {
            gameState.update(s => ({ ...s, fps: Math.round(1 / dt) }));
        }
    }

    render(ctx: CanvasRenderingContext2D): void {
        // Clear background
        this.game.renderer.fill('#2d2d2d');

        // Render player
        this.player.render(ctx);

        // HUD
        ctx.fillStyle = '#ffffff';
        ctx.font = '16px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('WASD / Arrows to move', 20, 30);
        ctx.fillText('ESC to Main Menu', 20, 50);
    }
}
