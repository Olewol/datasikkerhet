const { webcrypto: c } = require("crypto"); const S = c.subtle;
const AB = "ABCDEFGHIJKLMNOPQRSTUVWXYZÆØÅ";
const b64 = (b) => Buffer.from(b).toString("base64");
const norm = (s) => s.toUpperCase().replace(/[^A-ZÆØÅ0-9]/g, "");
const sha = async (s) => Buffer.from(await S.digest("SHA-256", new TextEncoder().encode(s))).toString("hex");
const caesar = (t, k) => [...t.toUpperCase()].map(ch => { const i = AB.indexOf(ch); return i < 0 ? ch : AB[(i + k + 290) % 29]; }).join("");
const vig = (t, key) => { let j = 0; return [...t.toUpperCase()].map(ch => { const i = AB.indexOf(ch); if (i < 0) return ch; const k = AB.indexOf(key[j++ % key.length]); return AB[(i + k) % 29]; }).join(""); };
// deterministic shuffle
let seed = 20240813; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
(async () => {
  const out = {};
  const c1 = caesar("DATASIKKERHET", 3);
  const p2 = "HEMMELIGHETER HOLDES BEST AV TO"; const c2 = caesar(p2, 11);
  const p3 = "Den som vil knekke en hemmelig kode, bør begynne med å telle bokstaver. I norsk tekst er E den vanligste bokstaven, fulgt av R, N og T. Når du har funnet de vanligste tegnene, kan du gjette korte ord som ER, OG, EN og DET. Svaret på denne oppgaven er ordet FYRTÅRN.";
  const perm = [...AB]; for (let i = perm.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [perm[i], perm[j]] = [perm[j], perm[i]]; }
  const sub = (t) => [...t.toUpperCase()].map(ch => { const i = AB.indexOf(ch); return i < 0 ? ch : perm[i]; }).join("");
  const c3 = sub(p3);
  const p4 = "VIGENERE BLE I MANGE HUNDRE ÅR KALT DET UKNEKKELIGE CHIFFERET"; const c4 = vig(p4, "IKM");
  const files = { A: "Installer Kryptolab versjon 2.4. Last ned fra den offisielle siden.", B: "Installer Kryptolab versjon 2.4. Last ned fra den offisielle siden!", C: "Installer Kryptolab versjon 2.4 – last ned fra den offisielle siden." };
  const official = await sha(files.B);
  const cands = ["123456", "passord", "qwerty", "sommerferie", "fotball", "iloveyou", "drage", "minecraft", "solskinn", "hemmelig", "kanelbolle", "abc123"];
  const pwHash = await sha("sommerferie");
  // AES package
  const pass = "ENIGMA"; const msg = "Godt jobbet! Kodeordet er SKILPADDE.";
  const salt = c.getRandomValues(new Uint8Array(16)), iv = c.getRandomValues(new Uint8Array(12));
  const base = await S.importKey("raw", new TextEncoder().encode(pass), "PBKDF2", false, ["deriveKey"]);
  const key = await S.deriveKey({ name: "PBKDF2", salt, iterations: 150000, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt"]);
  const ct = await S.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(msg));
  const pkg = "KL1." + b64(salt) + "." + b64(iv) + "." + b64(ct);
  // ECDSA
  const kp = await S.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
  const pub = b64(await S.exportKey("spki", kp.publicKey));
  const mA = "Prøven er avlyst. Ingen trenger å møte.", mB = "Prøven er flyttet til fredag. Husk lader!";
  const sigB = b64(await S.sign({ name: "ECDSA", hash: "SHA-256" }, kp.privateKey, new TextEncoder().encode(mB)));
  const sigA = b64(await S.sign({ name: "ECDSA", hash: "SHA-256" }, kp.privateKey, new TextEncoder().encode("Prøven er avlyst.")));
  out.data = { c1, c2, c3, c4, files, official, cands, pwHash, pkg, pub, mA, mB, sigA, sigB, perm: perm.join("") };
  const ans = { 1: "DATASIKKERHET", 2: p2, 3: "FYRTÅRN", 4: "CHIFFERET", 5: "B", 6: "sommerferie", 7: "SKILPADDE", 8: "B", 9: "2", 10: "C" };
  out.hashes = {}; for (const [k, v] of Object.entries(ans)) out.hashes[k] = await sha(norm(v));
  out.fasit = ans; out.check = { c1, c2, c4, pass_clue: caesar(pass, 3) };
  require("fs").writeFileSync("data.json", JSON.stringify(out, null, 1));
  console.log(out.check, c3.slice(0, 80), official.slice(0, 12), pkg.length);
})();
