// React Native (Expo) and Flutter output for phone screens (families with native: true). STUB: the native work replaces this file.
//   await emitNative(b, 'reactnative' | 'flutter', { motion: false }) -> [{ name, lang, code, note? }]
// It needs a browser DOM to read the rendered screen: in the website it renders the screen in a hidden iframe; in Node use tools/native-check.mjs.
// Flip to true when emitNative / makeAppProject / appDoc are real: the generator then offers "Mobile app".
export const NATIVE_READY = false;
export const NATIVE_TARGETS = [
  { id: 'reactnative', name: 'React Native (Expo)', short: 'React Native' },
  { id: 'flutter', name: 'Flutter', short: 'Flutter' },
];
export async function emitNative(b, target) {
  return [{ name: 'README.txt', lang: 'plain', code: `${target} output for "${b.layout.name}" is not available yet.\n`, note: 'Not implemented yet' }];
}
