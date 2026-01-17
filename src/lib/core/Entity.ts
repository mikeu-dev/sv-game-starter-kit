export class Entity {
    public x: number = 0;
    public y: number = 0;
    public width: number = 0;
    public height: number = 0;
    public active: boolean = true;
    public visible: boolean = true;

    // Simple ID generation
    public id: string = Math.random().toString(36).substr(2, 9);

    constructor(x: number = 0, y: number = 0) {
        this.x = x;
        this.y = y;
    }

    update(dt: number, ...args: any[]): void {
        // Override in subclasses
    }

    render(ctx: CanvasRenderingContext2D): void {
        // Override in subclasses
    }
}
