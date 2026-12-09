import { requireNativeModule } from 'expo-modules-core';

let Throth;
try {
  Throth = requireNativeModule('Throth');
} catch (e) {
  const missing = () => { const p = Promise.reject(new Error('Throth native module is not available in this build')); p.catch(() => {}); return p; };
  Throth = new Proxy({}, { get: () => missing });
}

export const extract = (movieUrl) => Throth.extract(movieUrl);
