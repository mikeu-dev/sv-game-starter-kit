export class CanvasRenderer {
    public canvas: HTMLCanvasElement;
    public ctx: CanvasRenderingContext2D;
    public width: number = 0;
    public height: number = 0;

    constructor(canvas: HTMLCanvasElement) {
        this.canvas = canvas;
        const context = canvas.getContext('2d', { alpha: false });
        if (!context) {
            throw new Error('Could not get 2D context');
        }
        this.ctx = context;
        this.resize();

        window.addEventListener('resize', () => this.resize());
    }

    resize(): void {
        this.width = window.innerWidth;
        this.height = window.innerHeight;

        // Handle high DPI displays
        const dpr = window.devicePixelRatio || 1;
        this.canvas.width = this.width * dpr;
        this.canvas.height = this.height * dpr;

        this.canvas.style.width = `${this.width}px`;
        this.canvas.style.height = `${this.height}px`;

        this.ctx.scale(dpr, dpr);

        // Reset state if needed, or re-apply global settings
        this.ctx.imageSmoothingEnabled = false; // Pixel art friendly by default
    }

    clear(): void {
        this.ctx.clearRect(0, 0, this.width, this.height);
    }

    fill(color: string): void {
        this.ctx.fillStyle = color;
        this.ctx.fillRect(0, 0, this.width, this.height);
    }
}
