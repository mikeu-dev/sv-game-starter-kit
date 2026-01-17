export class Loop {
    private lastTime: number = 0;
    private running: boolean = false;
    private callback: (dt: number) => void;
    private animationFrameId: number = 0;

    constructor(callback: (dt: number) => void) {
        this.callback = callback;
    }

    start(): void {
        if (this.running) return;
        this.running = true;
        this.lastTime = performance.now();
        this.tick(this.lastTime);
    }

    stop(): void {
        this.running = false;
        cancelAnimationFrame(this.animationFrameId);
    }

    private tick(time: number): void {
        if (!this.running) return;

        const dt = (time - this.lastTime) / 1000; // Convert to seconds
        this.lastTime = time;

        // Cap dt to avoid spiraling on lag spikes (e.g. max 0.1s)
        const safeDt = Math.min(dt, 0.1);

        this.callback(safeDt);

        this.animationFrameId = requestAnimationFrame((t) => this.tick(t));
    }
}
