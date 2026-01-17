export class InputSystem {
    private keys: Set<string> = new Set();
    private mouse: { x: number; y: number; left: boolean; right: boolean } = { x: 0, y: 0, left: false, right: false };

    constructor() {
        this.start();
    }

    start(): void {
        window.addEventListener('keydown', this.onKeyDown);
        window.addEventListener('keyup', this.onKeyUp);
        window.addEventListener('mousemove', this.onMouseMove);
        window.addEventListener('mousedown', this.onMouseDown);
        window.addEventListener('mouseup', this.onMouseUp);
    }

    stop(): void {
        window.removeEventListener('keydown', this.onKeyDown);
        window.removeEventListener('keyup', this.onKeyUp);
        window.removeEventListener('mousemove', this.onMouseMove);
        window.removeEventListener('mousedown', this.onMouseDown);
        window.removeEventListener('mouseup', this.onMouseUp);
    }

    isKeyDown(key: string): boolean {
        return this.keys.has(key);
    }

    getMouse(): { x: number; y: number; left: boolean; right: boolean } {
        return this.mouse;
    }

    private onKeyDown = (e: KeyboardEvent): void => {
        this.keys.add(e.key);
    };

    private onKeyUp = (e: KeyboardEvent): void => {
        this.keys.delete(e.key);
    };

    private onMouseMove = (e: MouseEvent): void => {
        this.mouse.x = e.clientX;
        this.mouse.y = e.clientY;
    };

    private onMouseDown = (e: MouseEvent): void => {
        if (e.button === 0) this.mouse.left = true;
        if (e.button === 2) this.mouse.right = true;
    };

    private onMouseUp = (e: MouseEvent): void => {
        if (e.button === 0) this.mouse.left = false;
        if (e.button === 2) this.mouse.right = false;
    };
}
