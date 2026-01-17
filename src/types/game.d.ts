export interface GameConfig {
    width?: number;
    height?: number;
    parent?: HTMLElement;
    backgroundColor?: string;
}

export interface IScene {
    enter(): void;
    exit(): void;
    update(dt: number): void;
    render(ctx: CanvasRenderingContext2D): void;
}
