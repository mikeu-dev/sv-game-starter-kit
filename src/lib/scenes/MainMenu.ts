import { Scene } from '../core/Scene';
import { gameState } from '../stores/game.store';

export class MainMenu extends Scene {
    enter(): void {
        console.log('Entered MainMenu');
        gameState.update(s => ({ ...s, currentScene: 'MainMenu' }));
    }

    exit(): void {
        console.log('Exited MainMenu');
    }

    update(dt: number): void {
        // Example: Press ENTER to start game
        if (this.game.input.isKeyDown('Enter')) {
            this.game.setScene('Level1');
        }
    }

    render(ctx: CanvasRenderingContext2D): void {
        const { width, height } = this.game.renderer;

        // Background
        this.game.renderer.fill('#1a1a1a');

        // Title
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 48px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('SVELTEKIT GAME ENGINE', width / 2, height / 2 - 50);

        // Subtitle
        ctx.font = '24px Arial';
        ctx.fillStyle = '#cccccc';

        // Blink effect
        const time = Date.now() / 500;
        if (Math.sin(time) > 0) {
            ctx.fillText('Press ENTER to Start', width / 2, height / 2 + 50);
        }
    }
}
