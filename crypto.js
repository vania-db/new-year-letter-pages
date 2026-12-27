const enc = new TextEncoder();
const pipe = async (b, s) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(s)).arrayBuffer());
async function keyFrom(code, salt) {
  const base = await crypto.subtle.importKey('raw', enc.encode(code.trim().normalize('NFC')), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 600000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
export async function seal(data, code) {
  const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const zip = await pipe(enc.encode(JSON.stringify(data)), new CompressionStream('gzip'));
  const out = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await keyFrom(code, salt), zip));
  let s = ''; for (const b of [...salt, ...iv, ...out]) s += String.fromCharCode(b);
  return btoa(s).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
}
export async function open(text, code) {
  const b = Uint8Array.from(atob(text.replaceAll('-', '+').replaceAll('_', '/')), c => c.charCodeAt(0));
  const zip = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(16, 28) }, await keyFrom(code, b.slice(0, 16)), b.slice(28));
  return JSON.parse(new TextDecoder().decode(await pipe(zip, new DecompressionStream('gzip'))));
}
