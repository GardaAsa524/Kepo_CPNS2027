// Builds skb.enc from a private question bank and a private list of access codes.
// Usage: node tools/build_skb.mjs <bank.json> <codes.txt> <out skb.enc> [--key <hex>]
// The bank and the codes must NOT be committed: this repository is public.
// Each code unlocks the same random content key K; K is printed so the bank can be
// re-encrypted later with the same codes (pass it back with --key).
import { readFileSync, writeFileSync } from 'node:fs';
import { webcrypto as wc } from 'node:crypto';
const { subtle } = wc;
const [bankP, codesP, outP, ...rest] = process.argv.slice(2);
if (!bankP || !codesP || !outP) { console.error('usage: build_skb.mjs bank.json codes.txt skb.enc [--key hex]'); process.exit(1); }
const ITER = 150000;
const b64 = u => Buffer.from(u).toString('base64');
const norm = c => c.toUpperCase().replace(/[^0-9A-Z]/g, '');
const ki = rest.indexOf('--key');
const K = ki >= 0 ? Buffer.from(rest[ki + 1], 'hex') : wc.getRandomValues(new Uint8Array(32));
const salt = wc.getRandomValues(new Uint8Array(16));
const bank = JSON.stringify(JSON.parse(readFileSync(bankP, 'utf8')));
const codes = readFileSync(codesP, 'utf8').split(/\r?\n/).map(l => l.split(/[,\t]/)[0].trim()).filter(c => /^KEPO-/.test(c));
const kKey = await subtle.importKey('raw', K, 'AES-GCM', false, ['encrypt']);
const piv = wc.getRandomValues(new Uint8Array(12));
const payload = new Uint8Array(await subtle.encrypt({ name: 'AES-GCM', iv: piv }, kKey, new TextEncoder().encode(bank)));
const entries = [];
for (const c of codes) {
  const base = await subtle.importKey('raw', new TextEncoder().encode(norm(c)), 'PBKDF2', false, ['deriveBits']);
  const bits = new Uint8Array(await subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: ITER }, base, 384));
  const wk = await subtle.importKey('raw', bits.slice(0, 32), 'AES-GCM', false, ['encrypt']);
  const iv = wc.getRandomValues(new Uint8Array(12));
  entries.push({ id: Buffer.from(bits.slice(32)).toString('hex'), iv: b64(iv), wk: b64(new Uint8Array(await subtle.encrypt({ name: 'AES-GCM', iv }, wk, K))) });
}
entries.sort((a, b) => a.id < b.id ? -1 : 1);
writeFileSync(outP, JSON.stringify({ v: 1, iter: ITER, salt: b64(salt), iv: b64(piv), data: b64(payload), keys: entries }));
console.log(`wrote ${outP}: ${codes.length} codes, ${bank.length} bytes of bank`);
console.log('content key (keep private):', Buffer.from(K).toString('hex'));
