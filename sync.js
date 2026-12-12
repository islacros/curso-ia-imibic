/*
 * Sincronización del estado de desbloqueo.
 * - Supabase: GET a la API REST (payload de ~60 bytes) cada POLL_MS, con
 *   reintentos espaciados (5 → 10 → 20 → 30 s) y reanudación al volver la red.
 * - Demo: estado en localStorage, compartido entre pestañas del mismo navegador.
 * - Códigos de respaldo: desbloqueo local en el dispositivo del asistente.
 * El estado efectivo = bloque 0 ∪ estado del servidor (último conocido) ∪ códigos locales.
 */
(function () {
  'use strict';
  const C = window.IMIBIC_CONFIG || {};
  const VALID = [1, 2, 3, 4, 5, 6];
  const URL_BASE = (C.SUPABASE_URL || '').replace(/\/+$/, '');
  const KEY = C.SUPABASE_KEY || '';
  const DEMO = !!C.DEMO || !URL_BASE || !KEY;
  const POLL = Math.max(2000, Number(C.POLL_MS) || 5000);
  const K = { demo: 'imibic.demo.estado', cache: 'imibic.estado.cache', local: 'imibic.codigos' };

  const read = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* modo privado */ } };
  const clean = (arr) => [...new Set((Array.isArray(arr) ? arr : []).map(Number))].filter((n) => VALID.includes(n)).sort((a, b) => a - b);

  let server = read(K.cache, { unlocked: [], updated_at: null });
  server.unlocked = clean(server.unlocked);
  let local = clean(read(K.local, []));
  const conn = { mode: DEMO ? 'demo' : 'connecting', lastOk: null, failures: 0 };
  const subs = new Set();
  let timer = null, inflight = false, started = false;

  const effective = () => new Set([0, ...server.unlocked, ...local]);
  const emit = () => { const s = snapshot(); subs.forEach((fn) => { try { fn(s); } catch (e) { console.error(e); } }); };
  function snapshot() {
    return { unlocked: effective(), server: server.unlocked.slice(), local: local.slice(), updatedAt: server.updated_at, conn: { ...conn } };
  }

  function applyServer(row) {
    const next = { unlocked: clean(row && row.unlocked), updated_at: (row && row.updated_at) || null };
    const changed = next.unlocked.join() !== server.unlocked.join() || next.updated_at !== server.updated_at;
    server = next;
    if (changed) write(K.cache, server);
    return changed;
  }
  function setConn(mode) { conn.mode = mode; }

  /* ---------- Supabase ---------- */
  // Margen de 12 s: con wifi muy mala (≈2,5 s por viaje) la primera consulta necesita
  // conexión TLS + petición y con 6 s se abortaba (medido en la simulación de aula).
  // keyInUrl: la clave pública va como ?apikey= y la petición es «simple» (sin cabeceras
  // propias) → el navegador no hace preflight CORS (OPTIONS) y se ahorra un viaje de red.
  async function fetchJSON(path, opts = {}, timeoutMs = 12000, keyInUrl = false) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const url = URL_BASE + path + (keyInUrl ? (path.includes('?') ? '&' : '?') + 'apikey=' + encodeURIComponent(KEY) : '');
      const r = await fetch(url, {
        cache: 'no-store',
        ...opts,
        headers: { ...(keyInUrl ? {} : { apikey: KEY }), Accept: 'application/json', ...(opts.headers || {}) },
        signal: ctrl.signal
      });
      const txt = await r.text();
      const body = txt ? JSON.parse(txt) : null;
      if (!r.ok) { const e = new Error((body && (body.message || body.hint)) || 'HTTP ' + r.status); e.status = r.status; throw e; }
      return body;
    } finally { clearTimeout(t); }
  }

  function schedule(ms) { clearTimeout(timer); timer = setTimeout(poll, ms); }

  async function poll() {
    if (DEMO || inflight) return;
    if (document.hidden) return; // se reanuda en visibilitychange
    inflight = true;
    try {
      const rows = await fetchJSON('/rest/v1/course_state?id=eq.1&select=unlocked,updated_at', {}, 12000, true);
      if (!rows || !rows[0]) throw new Error('Tabla sin fila de estado');
      applyServer(rows[0]);
      conn.failures = 0; conn.lastOk = Date.now(); setConn('online');
    } catch (e) {
      conn.failures++;
      setConn(conn.failures >= 2 || !navigator.onLine ? 'offline' : 'reconnecting');
    } finally {
      inflight = false;
      emit();
      const backoff = conn.failures ? Math.min(30000, POLL * Math.pow(2, Math.min(conn.failures - 1, 3))) : POLL;
      schedule(backoff + Math.random() * 700);
    }
  }

  /* ---------- Demo (localStorage) ---------- */
  function readDemo() {
    const d = read(K.demo, { unlocked: [], updated_at: null });
    applyServer(d);
    conn.lastOk = Date.now();
  }

  /* ---------- API pública ---------- */
  const Sync = {
    isDemo: DEMO,
    validBlocks: VALID.slice(),
    start() {
      if (started) return; started = true;
      if (DEMO) {
        readDemo();
        window.addEventListener('storage', (e) => { if (e.key === K.demo || e.key === K.local) { local = clean(read(K.local, [])); readDemo(); emit(); } });
        emit();
        return;
      }
      window.addEventListener('online', () => { conn.failures = 0; schedule(50); });
      window.addEventListener('offline', () => { setConn('offline'); emit(); });
      document.addEventListener('visibilitychange', () => { if (!document.hidden) schedule(50); });
      emit();
      poll();
    },
    refresh() { if (DEMO) { readDemo(); emit(); } else schedule(0); },
    subscribe(fn) { subs.add(fn); fn(snapshot()); return () => subs.delete(fn); },
    snapshot,

    normalizeCode(s) {
      return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    },
    /** Devuelve el id de bloque que abre el código (y el anterior), o null. */
    tryCode(code) {
      const n = Sync.normalizeCode(code);
      if (!n) return null;
      const codes = C.CODES || {};
      const hit = Object.keys(codes).map(Number).find((id) => Sync.normalizeCode(codes[id]) === n);
      if (!hit || !VALID.includes(hit)) return null;
      local = clean([...local, hit]);
      write(K.local, local);
      emit();
      return hit;
    },
    clearLocal() { local = []; write(K.local, local); emit(); },

    /* ---- Ponente ---- */
    /** Comprueba la clave sin cambiar el estado. Lanza error si no es válida. */
    async presenterCheck(key) {
      if (!key) throw new Error('Introduce la clave de ponente');
      if (DEMO) return true;
      const r = await fetchJSON('/rest/v1/rpc/set_course_state', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_key: key, p_unlocked: null })
      }, 8000);
      if (!r || !r.ok) throw new Error((r && r.error) || 'Clave no válida');
      applyServer(r); conn.lastOk = Date.now(); setConn('online'); emit();
      return true;
    },
    /** Fija el conjunto de bloques desbloqueados (1–6). */
    async presenterSet(key, unlocked) {
      const arr = clean(unlocked);
      if (DEMO) {
        const d = { unlocked: arr, updated_at: new Date().toISOString() };
        write(K.demo, d); applyServer(d); emit();
        return d;
      }
      const r = await fetchJSON('/rest/v1/rpc/set_course_state', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_key: key, p_unlocked: arr })
      }, 8000);
      if (!r || !r.ok) throw new Error((r && r.error) || 'No se pudo actualizar');
      applyServer(r); conn.failures = 0; conn.lastOk = Date.now(); setConn('online'); emit();
      return r;
    }
  };

  window.Sync = Sync;
})();
