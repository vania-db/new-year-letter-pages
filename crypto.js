const enc = new TextEncoder();

// Comprime o descomprime usando Streams API del navegador
const pipe = async (buf, stream) =>
  new Uint8Array(await new Response(new Blob([buf]).stream().pipeThrough(stream)).arrayBuffer());

// Deriva clave AES-GCM 256 bits con PBKDF2 (BTS SIO: KDF resistente a fuerza bruta)
async function keyFrom(code, salt) {
  const base = await crypto.subtle.importKey(
    'raw',
    enc.encode(code.trim().normalize('NFC')),
    'PBKDF2',
    false,
    ['deriveKey']
  );
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: 600000, hash: 'SHA-256' },
    base,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

export async function seal(data, code) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const zip = await pipe(enc.encode(JSON.stringify(data)), new CompressionStream('gzip'));
  const out = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await keyFrom(code, salt), zip));

  // Concatenación directa en un único Uint8Array (mejor rendimiento en payloads grandes)
  const packed = new Uint8Array(salt.length + iv.length + out.length);
  packed.set(salt, 0);
  packed.set(iv, salt.length);
  packed.set(out, salt.length + iv.length);

  let bin = '';
  for (const b of packed) bin += String.fromCharCode(b);
  return btoa(bin).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
}

export async function open(text, code) {
  const raw = atob(text.replaceAll('-', '+').replaceAll('_', '/'));
  const b = Uint8Array.from(raw, c => c.charCodeAt(0));
  const zip = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: b.slice(16, 28) },
    await keyFrom(code, b.slice(0, 16)),
    b.slice(28)
  );
  return JSON.parse(new TextDecoder().decode(await pipe(zip, new DecompressionStream('gzip'))));
}
