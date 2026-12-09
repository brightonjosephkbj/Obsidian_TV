import { NativeModule, requireNativeModule } from 'expo';

declare class ThrothModule extends NativeModule<{}> {}

let _Throth: any;
try {
  _Throth = requireNativeModule<ThrothModule>('Throth');
} catch (e) {
  const missing = () => { const p = Promise.reject(new Error('Throth native module is not available in this build')); p.catch(() => {}); return p; };
  _Throth = new Proxy({}, { get: () => missing });
}
export default _Throth as ThrothModule;
