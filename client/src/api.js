import { useEffect, useState } from 'react';
const BASE = import.meta.env.VITE_API_URL || '/api';
const parse = async (r) => { const d = await r.json().catch(() => ({})); if (!r.ok) throw new Error(d.message || 'Request failed'); return d; };
export const get = (p) => fetch(BASE + p).then(parse);
export const post = (p, body) => fetch(BASE + p, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(parse);
export function useGet(path) {
  const [d, setD] = useState(null), [err, setErr] = useState('');
  useEffect(() => { let on = true; setD(null); get(path).then((x) => on && setD(x)).catch((e) => on && setErr(e.message + ' (is the backend running?)')); return () => { on = false; }; }, [path]);
  return { d, err };
}
export function useSEO(title, desc, keywords) {
  useEffect(() => {
    document.title = title;
    const set = (n, v) => { const m = document.querySelector(`meta[name=${n}]`); if (m && v) m.content = v; };
    set('description', desc); set('keywords', keywords);
  }, [title, desc, keywords]);
}
