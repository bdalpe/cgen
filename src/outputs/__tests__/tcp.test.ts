import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { Tcp } from '../tcp';

const callback = vi.fn();

vi.mock('node:net', async () => {
	const {EventEmitter} = await import('node:events');
	class Socket extends EventEmitter {
		setKeepAlive = vi.fn();
		connect: ReturnType<typeof vi.fn>;
		write: ReturnType<typeof vi.fn>;
		end: ReturnType<typeof vi.fn>;
		destroy: ReturnType<typeof vi.fn>;
		writable: boolean;
		destroyed: boolean;

		constructor () {
			super();
			this.connect = vi.fn().mockReturnThis();
			this.write = vi.fn();
			this.end = vi.fn();
			this.destroy = vi.fn();
			this.writable = true;
			this.destroyed = false;
		}
	}

	return {Socket};
});

describe('Tcp', () => {
    let tcp: Tcp;
    const mockHost = 'localhost';
    const mockPort = 8080;

    beforeEach(() => {
        tcp = new Tcp({
            host: mockHost,
            port: mockPort
        });
    });

    afterEach(() => {
        vi.clearAllMocks();
    });

    it('should initialize with correct host and port', () => {
        expect(tcp['client'].connect).toHaveBeenCalledWith(expect.objectContaining({host: mockHost, port: mockPort}));
    });

    it('enables keepalive by default', () => {
        tcp['client'].emit('connect');
        expect(tcp['client'].setKeepAlive).toHaveBeenCalledWith(true);
    });

    it('respects keepAlive: false across reconnects', () => {
        const output = new Tcp({host: mockHost, port: mockPort, keepAlive: false});
        output['client'].emit('connect');
        expect(output['client'].setKeepAlive).toHaveBeenCalledWith(false);

        output['connect']();
        output['client'].emit('connect');
        expect(output['client'].setKeepAlive).toHaveBeenCalledWith(false);
    });

    it('should write event data to socket', () => {
        const mockEvent = { time: new Date(), event: 'test-event' };
        tcp._write(mockEvent, 'utf-8', callback);
        expect(tcp['client'].write).toHaveBeenCalled();
        expect(callback).toHaveBeenCalled();
    });
});
