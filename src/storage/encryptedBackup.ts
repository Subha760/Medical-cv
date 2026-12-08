// Versioned, authenticated, portable local backup. No password or key is persisted.
const ITERATIONS = 600_000;
const MAX_BYTES = 20 * 1024 * 1024;
function requireCrypto() {
  if (!globalThis.crypto?.subtle) throw new Error("Encrypted backup requires a secure browser or updated Android WebView.");
  return globalThis.crypto;
}
function bytesTo64(value: Uint8Array) {
  let text = "";
  for (let i = 0; i < value.length; i += 8192) text += String.fromCharCode(...value.subarray(i, i + 8192));
  return btoa(text);
}
function from64(value: string) {
  return Uint8Array.from(atob(value), c => c.charCodeAt(0));
}
async function derive(password: string, salt: Uint8Array<ArrayBuffer>) {
  const subtle = requireCrypto().subtle;
  const material = await subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
  return subtle.deriveKey({name:"PBKDF2", salt, iterations: ITERATIONS, hash:"SHA-256"}, material, {name:"AES-GCM",length:256}, false, ["encrypt","decrypt"]);
}
const aad = () => new TextEncoder().encode("MedCV encrypted backup v1");
export async function encryptBackup(raw: string, password: string) {
  if (password.length < 12) throw new Error("Use a backup passphrase of at least 12 characters.");
  const c = requireCrypto(), data = new TextEncoder().encode(raw);
  if (data.length > MAX_BYTES) throw new Error("Backup exceeds the 20 MB data limit.");
  const salt = c.getRandomValues(new Uint8Array(16)), iv = c.getRandomValues(new Uint8Array(12));
  const key = await derive(password, salt);
  const ciphertext = await c.subtle.encrypt({name:"AES-GCM",iv,additionalData:aad()},key,data);
  return JSON.stringify({format:"medcv-encrypted",version:1,salt:bytesTo64(salt),iv:bytesTo64(iv),data:bytesTo64(new Uint8Array(ciphertext))});
}
export async function decryptBackup(raw: string, password: string) {
  if (raw.length > 30 * 1024 * 1024) throw new Error("Encrypted backup exceeds the 30 MB file limit.");
  try {
    const c = requireCrypto(), value = JSON.parse(raw);
    if (value?.format !== "medcv-encrypted" || value.version !== 1 || typeof value.salt !== "string" || typeof value.iv !== "string" || typeof value.data !== "string") throw new Error("format");
    const salt = from64(value.salt), iv = from64(value.iv), data = from64(value.data);
    if (salt.length !== 16 || iv.length !== 12 || data.length < 16 || data.length > MAX_BYTES + 16) throw new Error("length");
    const key = await derive(password,salt);
    return new TextDecoder("utf-8",{fatal:true}).decode(await c.subtle.decrypt({name:"AES-GCM",iv,additionalData:aad()},key,data));
  } catch {
    throw new Error("Could not unlock backup. Check the passphrase and file. Existing data was not changed.");
  }
}
