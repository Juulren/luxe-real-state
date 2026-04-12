import '@testing-library/jest-dom';
import * as dotenv from 'dotenv';
import * as path from 'path';
import fetch from 'node-fetch';

dotenv.config({ path: path.resolve(__dirname, '.env.local') });

if (!global.fetch) {
    (global as any).fetch = fetch;
}

if (typeof window !== 'undefined' && !window.PointerEvent) {
    class PointerEvent extends MouseEvent {
        constructor(type: string, params: PointerEventInit = {}) {
            super(type, params);
        }
    }
    (window as any).PointerEvent = PointerEvent;
}

if (typeof global !== 'undefined' && !global.BroadcastChannel) {
    class MockBroadcastChannel {
        name: string;
        onmessage: ((ev: MessageEvent) => any) | null = null;
        constructor(name: string) {
            this.name = name;
        }
        postMessage(data: any) {}
        close() {}
        addEventListener(type: string, listener: any) {}
        removeEventListener(type: string, listener: any) {}
    }
    (global as any).BroadcastChannel = MockBroadcastChannel;
}
