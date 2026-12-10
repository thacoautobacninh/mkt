// Mazda Quiz – dùng chung cho màn hình MC và điện thoại người chơi
const SB = { url: 'https://crbjbrsiidijcpmudtxq.supabase.co', key: 'sb_publishable_AkGLhiHjgoa5mv1aeKKtmg_WhhrxO1A' };
async function rpc(fn, args) {
  const r = await fetch(SB.url + '/rest/v1/rpc/' + fn, {
    method: 'POST', headers: { 'Content-Type': 'application/json', apikey: SB.key }, body: JSON.stringify(args)
  });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.json();
}
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// 4 ô đáp án: màu + hình như trò chơi trắc nghiệm quen thuộc
const SHAPES = [
  { c: '#e21b3c', n: 'tam giác', svg: '<svg viewBox="0 0 32 32"><path d="M16 4 L29 27 H3 Z" fill="#fff"/></svg>' },
  { c: '#1368ce', n: 'thoi', svg: '<svg viewBox="0 0 32 32"><path d="M16 2 L30 16 L16 30 L2 16 Z" fill="#fff"/></svg>' },
  { c: '#d89e00', n: 'tròn', svg: '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="13" fill="#fff"/></svg>' },
  { c: '#26890c', n: 'vuông', svg: '<svg viewBox="0 0 32 32"><rect x="4" y="4" width="24" height="24" fill="#fff"/></svg>' }
];
const store = {
  get(k) { try { return localStorage.getItem(k) } catch (e) { return null } },
  set(k, v) { try { localStorage.setItem(k, v) } catch (e) {} },
  del(k) { try { localStorage.removeItem(k) } catch (e) {} }
};
