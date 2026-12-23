import { readFileSync, existsSync, statSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const isFile = p => existsSync(p) && statSync(p).isFile();
const pages = ['index.html', '404.html'];
const skip = /^(https?:|mailto:|tel:|data:|#|javascript:|\/\/)/i;
function check(ref, from, where) {
  ref = ref.trim(); if (!ref || skip.test(ref)) return;
  const clean = decodeURIComponent(ref.split('#')[0].split('?')[0]); if (!clean) return;
  if (clean.startsWith('/')) { fails.push(`${where}: root-absolute URL ${ref} breaks under sub-path`); return; }
  const p = resolve(dirname(from), clean);
  ok(isFile(p) || (existsSync(p) && isFile(join(p, 'index.html'))), `${where}: missing ${ref}`);
}
const files = [...pages];
for (const f of pages) ok(isFile(join(root, f)), `${f} missing`);
for (const f of pages) {
  const path = join(root, f); if (!isFile(path)) continue;
  const h = readFileSync(path, 'utf8');
  ok(/<title>\s*\S[^<]*<\/title>/i.test(h), `${f}: no <title>`);
  ok(/<meta[^>]+name=["']description["'][^>]+content=["'][^"']+["']/i.test(h) ||
     /<meta[^>]+content=["'][^"']+["'][^>]+name=["']description["']/i.test(h), `${f}: no meta description`);
  ok(/<html[^>]+lang=["'][^"']+["']/i.test(h), `${f}: no html lang`);
  ok((h.match(/<h1[\s>]/gi) || []).length === 1, `${f}: expected exactly one <h1>`);
  for (const m of h.matchAll(/<img\b[^>]*>/gi)) ok(/\balt=["']/i.test(m[0]), `${f}: img without alt: ${m[0].slice(0, 60)}`);
  for (const m of h.matchAll(/\b(?:href|src)=["']([^"']*)["']/gi)) check(m[1] ?? m[2] ?? m[3] ?? "", path, f);
  for (const m of h.matchAll(/\bsrcset=["']([^"']*)["']/gi)) for (const s of m[1].split(',')) check(s.trim().split(/\s+/)[0], path, f);
  for (const m of h.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)\s]*))\s*\)/gi)) check(m[1] ?? m[2] ?? m[3] ?? "", path, f);
  for (const m of h.matchAll(/\b(?:src|href|content)=["'](http:\/\/[^"']*)["']/gi)) if (!/schema\.org|w3\.org/.test(m[1])) ok(false, `${f}: http:// URL ${m[1]}`);
  for (const m of h.matchAll(/<(?:link|script)[^>]+(?:href|src)=["']([^"']+\.(?:css|js))["']/gi)) files.push(null);
}
// CSS url() checks
const cssPath = join(root, 'css/styles.css');
if (isFile(cssPath)) {
  const c = readFileSync(cssPath, 'utf8');
  for (const m of c.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)\s]*))\s*\)/gi)) {
    const u = m[1] ?? m[2] ?? m[3] ?? ""; check(u, cssPath, 'styles.css');
    ok(!/^http:\/\//i.test(u.trim()), `styles.css: http:// url ${u}`);
  }
}
if (fails.length) { console.log(`FAIL ${fails.length}/${checks} checks\n- ` + fails.join('\n- ')); process.exit(1); }
console.log(`PASS ${checks} checks`);
