// Runs before every test file (Create React App picks this file up automatically).
import '@testing-library/jest-dom';
import { TextDecoder, TextEncoder } from 'util';

// Firebase needs these browser APIs, which the Jest test environment (jsdom) lacks.
Object.assign(global, { TextDecoder, TextEncoder });
