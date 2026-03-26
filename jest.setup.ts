import '@testing-library/jest-dom';
import * as dotenv from 'dotenv';
import * as path from 'path';
import fetch from 'node-fetch';

dotenv.config({ path: path.resolve(__dirname, '.env.local') });

if (!global.fetch) {
    (global as any).fetch = fetch;
}
