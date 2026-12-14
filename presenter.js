/* Panel del ponente: desbloqueo en tiempo real, agenda, códigos de respaldo y guion. */
(function () {
  'use strict';
  const CUR = window.CURSO, Sync = window.Sync, CFG = window.IMIBIC_CONFIG || {};
  const $ = (s) => document.querySelector(s);
  const SKEY = 'imibic.ponente.clave'; // sessionStorage: se borra al cerrar la pestaña
  const COURSE_DAY = '2026-12-14';
  let key = null;
  let state = { server: [] };
  let busy = false;

  function h(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : String(c));
    return e;
  }
  const msg = (el, text, kind) => { el.className = 'msg ' + (kind || ''); el.textContent = text; };

  /* ---------------- Hora y agenda ---------------- */
  // ?hora=10:30 simula la hora (para ensayar)
  const sim = new URLSearchParams(location.search).get('hora');
  const simOffset = (() => {
    if (!sim || !/^\d{1,2}:\d{2}$/.test(sim)) return 0;
    const [hh, mm] = sim.split(':').map(Number), n = new Date(), t = new Date(n);
    t.setHours(hh, mm, 0, 0); return t - n;
  })();
  const now = () => new Date(Date.now() + simOffset);
  const toMin = (s) => { const [a, b] = s.split(':').map(Number); return a * 60 + b; };
  const hhmm = (d) => String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');

  function agendaAt(d) {
    const m = d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60;
    const idx = CUR.agenda.findIndex((a) => m >= toMin(a.start) && m < toMin(a.end));
    const nextIdx = CUR.agenda.findIndex((a) => toMin(a.start) > m);
    return { m, cur: idx >= 0 ? CUR.agenda[idx] : null, next: nextIdx >= 0 ? CUR.agenda[nextIdx] : null };
  }
  /** Bloque máximo que debería estar abierto según la agenda (0 = ninguno aún). */
  function agendaBlock(d) {
    const m = d.getHours() * 60 + d.getMinutes();
    let max = 0;
    for (const a of CUR.agenda) if (a.block != null && m >= toMin(a.start)) max = Math.max(max, a.block);
    return max;
  }

  function paintClock() {
    const d = now();
    $('#clock').textContent = hhmm(d);
    const iso = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    $('#dayNote').textContent = (simOffset ? 'Hora simulada · ' : '') + (iso === COURSE_DAY ? 'Día del curso' : 'Ensayo (el curso es el 14/12/2026)');
    const { m, cur, next } = agendaAt(d);
    if (cur) {
      const left = Math.ceil(toMin(cur.end) - m);
      $('#agendaNow').textContent = 'Ahora: ' + cur.label + ' (' + cur.start + '–' + cur.end + ') · quedan ' + left + ' min';
    } else {
      $('#agendaNow').textContent = m < toMin('09:00') ? 'Antes del inicio (9:00).' : 'Curso terminado.';
    }
    $('#agendaNext').textContent = next ? 'Siguiente: ' + next.label + ' a las ' + next.start : '';
    const ab = agendaBlock(d);
    $('#syncAgenda').textContent = ab ? 'Desbloquear hasta el bloque ' + ab + ' (agenda)' : 'Agenda: aún no toca desbloquear';
    $('#syncAgenda').disabled = !ab;
    paintBlocks();
  }

  /* ---------------- Estado ---------------- */
  function paintConn(s) {
    const el = $('#conn');
    el.dataset.mode = s.conn.mode;
    el.querySelector('.txt').textContent = { demo: 'Modo demo', connecting: 'Conectando…', online: 'Conectado', reconnecting: 'Reconectando…', offline: 'Sin conexión' }[s.conn.mode] || '';
    const when = s.updatedAt ? new Date(s.updatedAt) : null;
    $('#stateInfo').textContent = 'Desbloqueados en el servidor: ' + (s.server.length ? s.server.join(', ') : 'ninguno (solo el bloque 0)') +
      (when ? ' · cambio: ' + when.toLocaleTimeString('es-ES') : '') + (s.conn.mode === 'offline' ? ' · ⚠ sin conexión: usa los códigos de respaldo' : '');
  }

  function paintBlocks() {
    const ab = agendaBlock(now());
    const curAgenda = agendaAt(now()).cur;
    const on = new Set(state.server);
    $('#blist').replaceChildren(...CUR.blocks.map((b) => {
      if (b.id === 0) {
        return h('li', null, h('span', null, h('span', { class: 'time' }, b.start), ' 0 · ' + b.title), h('span', { class: 'state on' }, 'Siempre abierto'));
      }
      const isOn = on.has(b.id);
      const btn = h('button', { type: 'button', class: isOn ? 'small' : 'small primary', 'aria-pressed': String(isOn), disabled: busy,
        onclick: () => setUnlocked(isOn ? state.server.filter((x) => x !== b.id) : [...state.server, b.id], (isOn ? 'Bloqueado ' : 'Desbloqueado ') + b.id) },
      isOn ? 'Bloquear' : 'Desbloquear');
      const isNow = curAgenda && curAgenda.block === b.id;
      return h('li', { class: isNow ? 'now' : null },
        h('span', null, h('span', { class: 'time' }, b.start), ' ' + b.id + ' · ' + b.title + (isNow ? ' ← ahora' : (b.id <= ab && !isOn ? ' (la agenda dice que ya toca)' : ''))),
        h('span', { class: 'row' }, h('span', { class: 'state ' + (isOn ? 'on' : 'off') }, isOn ? 'Abierto' : 'Bloqueado'), btn));
    }));
    ['#unlockAll', '#resetAll', '#syncAgenda'].forEach((s) => { if (busy) $(s).disabled = true; else if (s !== '#syncAgenda') $(s).disabled = false; });
  }

  async function setUnlocked(arr, label) {
    if (busy) return;
    busy = true; paintBlocks();
    msg($('#actMsg'), 'Enviando…');
    try {
      await Sync.presenterSet(key, arr);
      msg($('#actMsg'), '✓ ' + label + '. Los asistentes lo verán en ≤ ' + Math.round((CFG.POLL_MS || 5000) / 1000) + ' s.', 'okm');
    } catch (e) {
      msg($('#actMsg'), '✗ No se pudo cambiar (' + e.message + '). Si no hay red, dicta el código de respaldo.', 'err');
      if (/clave/i.test(e.message)) logout();
    } finally { busy = false; paintClock(); }
  }

  /* ---------------- Códigos ---------------- */
  function paintCodes() {
    const codes = CFG.CODES || {};
    $('#codesWrap').replaceChildren(h('table', { class: 'codes' },
      h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Bloque'), h('th', { scope: 'col' }, 'Hora'), h('th', { scope: 'col' }, 'Código'))),
      h('tbody', null, CUR.blocks.filter((b) => b.id > 0).map((b) =>
        h('tr', null, h('td', null, b.id + ' · ' + b.title), h('td', null, b.start), h('td', { class: 'c' }, codes[b.id] || '—'))))));
  }

  /* ---------------- Guion ---------------- */
  function paintScript() {
    const id = Number($('#scriptSel').value);
    const b = CUR.blocks[id];
    const sols = CUR.profiles.map((p) => {
      const x = b.profiles[p.id];
      const parts = [x.solution, x.trap ? 'Pregunta trampa: ' + x.trap + ' → ' + x.trapAnswer : null].filter(Boolean);
      return parts.length ? h('li', null, h('strong', null, p.name + ': '), parts.join(' · ')) : null;
    }).filter(Boolean);
    $('#script').replaceChildren(
      h('p', null, h('strong', null, 'Objetivo: '), b.goal),
      h('p', null, h('strong', null, 'Proyectar: '), b.presenter.project),
      h('ol', null, b.presenter.script.map((s) => h('li', null, s))),
      h('p', { class: 'warn' }, h('strong', null, 'Plan B: '), b.presenter.planB),
      b.bonus ? h('p', { class: 'bonus-note' }, h('strong', null, b.bonus.label + ' (opcional, 1 min): '), b.bonus.presenterNote) : null,
      sols.length ? h('details', null, h('summary', null, 'Soluciones por perfil'), h('div', { class: 'in' }, h('ul', null, sols))) : null);    paintDemo();
  }

  /* ---------------- Demo en vivo ---------------- */
  const DEMOS = window.DEMOS || {};
  let demoBlock = null;
  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
    } catch (e) { /* sigue con el plan B */ }
    const ta = h('textarea', { 'aria-hidden': 'true' });
    ta.style.position = 'fixed'; ta.style.left = '-9999px'; ta.style.top = '0'; // CSSOM: lo permite la CSP
    ta.value = text; document.body.append(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove(); return ok;
  }
  function demoText(src, prof) {
    if (src == null) return null;
    let t = src;
    if (typeof src === 'object') {
      if (src.from === 'iterate') t = (prof.iterate || [])[src.i || 0];
      else t = prof[src.from];
    }
    if (typeof t !== 'string' || !t) return null;
    return t.includes('{{MATERIAL}}') ? t.replace('{{MATERIAL}}', prof.material || CUR.HUECO) : t;
  }
  function paintDemo() {
    const id = Number($('#scriptSel').value), d = DEMOS[id], b = CUR.blocks[id], sel = $('#demoProf');
    if (!d) { sel.parentNode.hidden = true; $('#demo').replaceChildren(h('p', { class: 'muted' }, 'Este bloque no tiene demo en vivo.')); return; }
    sel.parentNode.hidden = false;
    if (demoBlock !== id) { demoBlock = id; sel.value = b.profiles[d.profile] ? d.profile : CUR.profiles[0].id; }
    const pname = (CUR.profiles.find((p) => p.id === sel.value) || {}).name || '';
    const prof = b.profiles[sel.value] || {};
    $('#demo').replaceChildren(
      h('p', null, h('strong', null, d.when + ' · '), d.intro),
      h('p', { class: 'muted' }, 'Perfil: ' + pname + (prof.task ? ' — ' + prof.task : '')),
      ...d.steps.map((s) => {
        const text = demoText(s.prompt, prof);
        const look = demoText(s.look, prof);
        const btn = text ? h('button', { type: 'button', class: 'small primary', onclick: async (e) => {
          const el = e.currentTarget; const ok = await copyText(text);
          el.textContent = ok ? 'Copiado ✓' : 'No se pudo copiar: selecciónalo a mano';
          setTimeout(() => { el.textContent = 'Copiar prompt'; }, 2000);
        } }, 'Copiar prompt') : null;
        return h('div', { class: 'demo-step' },
          h('h3', null, s.label),
          s.say ? h('p', null, h('strong', null, 'Di: '), s.say) : null,
          text ? h('pre', { class: 'prompt' + (s.prompt && s.prompt.from === 'bad' ? ' bad' : '') }, text) : null,
          btn,
          look ? h('p', { class: 'warn' }, h('strong', null, 'Qué señalar: '), look) : null);
      }));
  }

  /* ---------------- Acceso ---------------- */
  function showPanel() {
    $('#login').hidden = true; $('#panel').hidden = false;
    paintCodes(); paintScript(); paintClock();
    $('#main').focus();
  }
  function logout() {
    key = null; sessionStorage.removeItem(SKEY);
    $('#panel').hidden = true; $('#login').hidden = false;
  }

  async function login(k) {
    const m = $('#loginMsg');
    msg(m, 'Comprobando…');
    try {
      await Sync.presenterCheck(k);
      key = k; sessionStorage.setItem(SKEY, k);
      msg(m, '');
      showPanel();
    } catch (e) {
      msg(m, '✗ ' + (e.name === 'AbortError' ? 'Sin respuesta del servidor. ¿Hay red?' : e.message), 'err');
    }
  }

  /* ---------------- Arranque ---------------- */
  if (Sync.isDemo) $('#loginHelp').textContent = 'Modo demo (sin backend): cualquier clave vale y el estado se guarda en este navegador. Abre la vista del asistente en otra pestaña para verlo.';
  $('#scriptSel').replaceChildren(...CUR.blocks.map((b) => h('option', { value: b.id }, b.id + ' · ' + b.title)));
  $('#scriptSel').addEventListener('change', paintScript);
  $('#demoProf').replaceChildren(...CUR.profiles.map((p) => h('option', { value: p.id }, p.name)));
  $('#demoProf').addEventListener('change', paintDemo);

  /* ---------------- QR para asistentes (pantalla completa para proyectar) ---------------- */
  const qrUrl = new URL('./', location.href).href; // la portada de los asistentes (index.html)
  let qrBack = null;
  function openQR() {
    const box = $('#qrBox');
    if (!box.firstChild) {
      try { box.innerHTML = window.QR.svg(qrUrl, { label: 'Código QR de ' + qrUrl }); }
      catch (e) { box.textContent = 'No se pudo generar el QR.'; }
      $('#qrUrl').textContent = qrUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');
    }
    qrBack = document.activeElement;
    $('#qrOverlay').hidden = false;
    $('#qrClose').focus();
    const el = document.documentElement;
    if (el.requestFullscreen && !document.fullscreenElement) el.requestFullscreen().catch(() => {});
  }
  function closeQR() {
    $('#qrOverlay').hidden = true;
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
    if (qrBack && qrBack.focus) qrBack.focus();
  }
  $('#qrOpen').addEventListener('click', openQR);
  $('#qrClose').addEventListener('click', closeQR);
  $('#qrOverlay').addEventListener('click', (e) => { if (e.target === e.currentTarget) closeQR(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#qrOverlay').hidden) closeQR(); });
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && !$('#qrOverlay').hidden) closeQR(); });
  $('#loginForm').addEventListener('submit', (e) => { e.preventDefault(); login($('#key').value); });
  $('#logout').addEventListener('click', logout);
  $('#unlockAll').addEventListener('click', () => setUnlocked(Sync.validBlocks, 'Todo desbloqueado'));
  $('#resetAll').addEventListener('click', () => { if (confirm('¿Bloquear todos los bloques (excepto el 0)?')) setUnlocked([], 'Reiniciado: todo bloqueado'); });
  $('#syncAgenda').addEventListener('click', () => {
    const ab = agendaBlock(now());
    setUnlocked([...new Set([...state.server, ...Sync.validBlocks.filter((x) => x <= ab)])], 'Desbloqueado hasta el bloque ' + ab);
  });
  $('#toggleCodes').addEventListener('click', (e) => {
    const w = $('#codesWrap'); w.hidden = !w.hidden;
    e.currentTarget.setAttribute('aria-expanded', String(!w.hidden));
    e.currentTarget.textContent = w.hidden ? 'Mostrar' : 'Ocultar';
  });

  Sync.subscribe((s) => {
    state = s;
    paintConn(s);
    if (!$('#panel').hidden) paintBlocks();
    // Sigue el guion del bloque más alto desbloqueado
    const top = Math.max(0, ...s.server);
    if ($('#scriptSel').dataset.auto !== 'off' && Number($('#scriptSel').value) !== top) { $('#scriptSel').value = String(top); if (!$('#panel').hidden) paintScript(); }
  });
  $('#scriptSel').addEventListener('focus', () => { $('#scriptSel').dataset.auto = 'off'; });
  Sync.start();
  setInterval(paintClock, 10000);

  const saved = sessionStorage.getItem(SKEY);
  if (saved) login(saved); else $('#key').focus();

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });
  }
})();
