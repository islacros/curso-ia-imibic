/* Aula del asistente: perfil, bloques, prompts copiables, temporizador, checklist y biblioteca. */
(function () {
  'use strict';
  if (location.hash === '#presentador') { location.replace('presentador.html'); return; }

  const CUR = window.CURSO, Sync = window.Sync, CFG = window.IMIBIC_CONFIG || {};
  const LS = { profile: 'imibic.perfil', checks: 'imibic.checks', tomorrow: 'imibic.manana', timer: 'imibic.temporizador' };
  const $ = (s, r) => (r || document).querySelector(s);
  const store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } }
  };

  /** Crea un elemento: h('p', {class:'x', onclick:fn}, 'texto', otroNodo) */
  function h(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else if (k === 'html') e.innerHTML = v; // solo contenido estático propio (content.js)
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : String(c));
    return e;
  }

  let profile = store.get(LS.profile, null);
  if (!CUR.profiles.some((p) => p.id === profile)) profile = null;
  let unlocked = new Set([0]);
  const rendered = new Map(); // id -> 'locked' | 'open:<perfil>'
  const profName = (id) => (CUR.profiles.find((p) => p.id === id) || {}).name || '';
  const fill = (prompt, material) => prompt.replace('{{MATERIAL}}', material || CUR.HUECO);

  /* ---------------- Copiar al portapapeles ---------------- */
  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
    } catch (e) { /* recurre al método clásico */ }
    const ta = h('textarea', { 'aria-hidden': 'true', readonly: true });
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; ta.style.top = '0';
    document.body.append(ta); ta.select(); ta.setSelectionRange(0, text.length);
    let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove();
    return ok;
  }
  function copyBtn(label, getText, cls) {
    const b = h('button', { type: 'button', class: cls || 'primary' }, label);
    b.addEventListener('click', async () => {
      const ok = await copyText(getText());
      const old = label;
      b.textContent = ok ? '✓ Copiado. Pégalo en tu IA' : 'No se pudo copiar: selecciona el texto';
      b.classList.toggle('ok', ok);
      announce(ok ? 'Copiado al portapapeles' : 'No se pudo copiar automáticamente');
      setTimeout(() => { b.textContent = old; b.classList.remove('ok'); }, 2500);
    });
    return b;
  }

  /* ---------------- Avisos ---------------- */
  let toastT = null;
  function announce(text, action) {
    const t = $('#toast');
    t.replaceChildren(h('span', null, text));
    if (action) t.append(h('button', { type: 'button', class: 'small', onclick: () => { action.fn(); t.hidden = true; } }, action.label));
    t.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, action ? 7000 : 2600);
  }

  /* ---------------- Perfil ---------------- */
  function renderProfiles() {
    const wrap = $('#profiles');
    wrap.replaceChildren(...CUR.profiles.map((p) => h('button', {
      type: 'button', 'aria-pressed': String(p.id === profile),
      onclick: () => { setProfile(p.id); }
    }, p.name)));
    $('#profileBtn').textContent = profile ? profName(profile) : 'Elige perfil';
    $('#toolLinks').replaceChildren(...toolLinks());
  }
  function setProfile(id) {
    const first = !profile;
    profile = id; store.set(LS.profile, id);
    renderProfiles(); renderBlocks(true);
    announce('Perfil: ' + profName(id));
    if (first) { const cur = $('#b' + currentBlock()); if (cur) cur.scrollIntoView({ block: 'start' }); }
  }
  const toolLinks = () => CUR.tools.map((t) => h('a', { href: t.url, target: '_blank', rel: 'noopener noreferrer' }, t.name + ' ↗'));

  /* ---------------- Temporizador (uno a la vez) ---------------- */
  let timer = store.get(LS.timer, null); // {id, end}
  let tick = null;
  function fmt(ms) { const s = Math.max(0, Math.round(ms / 1000)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }
  function paintTimers() {
    document.querySelectorAll('.timer').forEach((w) => {
      const id = Number(w.dataset.id), mins = Number(w.dataset.min);
      const clock = $('.clock', w), btn = $('button', w);
      if (timer && timer.id === id) {
        const left = timer.end - Date.now();
        clock.textContent = left > 0 ? fmt(left) : '¡Tiempo!';
        clock.classList.toggle('done', left <= 0);
        btn.textContent = left > 0 ? 'Parar' : 'Reiniciar';
      } else {
        clock.textContent = fmt(mins * 60000); clock.classList.remove('done');
        btn.textContent = '▶ Empezar ejercicio';
      }
    });
  }
  function runTick() {
    clearInterval(tick);
    if (!timer) return;
    tick = setInterval(() => {
      paintTimers();
      if (timer && Date.now() >= timer.end && !timer.rang) {
        timer.rang = true; store.set(LS.timer, timer);
        if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
        announce('Tiempo del ejercicio terminado');
      }
    }, 1000);
  }
  function timerEl(block) {
    const w = h('div', { class: 'timer', 'data-id': block.id, 'data-min': block.minutes },
      h('span', { class: 'clock', 'aria-live': 'off' }, fmt(block.minutes * 60000)),
      h('button', { type: 'button', class: 'small' }, '▶ Empezar ejercicio'));
    $('button', w).addEventListener('click', () => {
      if (timer && timer.id === block.id && timer.end > Date.now()) timer = null;
      else timer = { id: block.id, end: Date.now() + block.minutes * 60000 };
      store.set(LS.timer, timer); paintTimers(); runTick();
    });
    return w;
  }

  /* ---------------- Checklist ---------------- */
  const checks = store.get(LS.checks, {});
  function checklistEl(block) {
    return h('ul', { class: 'checks' }, block.checklist.map((txt, i) => {
      const key = block.id + '-' + i;
      const cb = h('input', { type: 'checkbox', checked: !!checks[key] });
      cb.addEventListener('change', () => { checks[key] = cb.checked; store.set(LS.checks, checks); });
      return h('li', null, h('label', null, cb, h('span', null, txt)));
    }));
  }

  /* ---------------- Piezas de bloque ---------------- */
  const det = (title, open, ...kids) => h('details', { open }, h('summary', null, title), h('div', { class: 'in' }, ...kids));
  const promptBox = (text, cls) => h('pre', { class: 'prompt' + (cls ? ' ' + cls : ''), tabindex: '0' }, text);

  function quizEl(block) {
    return h('ol', { class: 'quiz' }, block.quiz.map((q) => {
      const fb = h('p', { class: 'fb', 'aria-live': 'polite' });
      const answer = (yes) => {
        const right = yes === q.ok;
        fb.className = 'fb ' + (right ? 'good' : 'badf');
        fb.textContent = (right ? '✓ Correcto. ' : '✗ Ojo. ') + (q.ok ? 'Sí se puede. ' : 'No se pega. ') + q.why;
      };
      return h('li', null, h('p', null, q.q), h('div', { class: 'row' },
        h('button', { type: 'button', class: 'small', onclick: () => answer(true) }, 'Lo pegaría'),
        h('button', { type: 'button', class: 'small', onclick: () => answer(false) }, 'No lo pegaría')), fb);
    }));
  }

  function profileSection(block) {
    if (!profile) {
      return h('div', { class: 'task' }, h('strong', null, 'Elige tu perfil '), 'para ver tu ejercicio y tu prompt. ',
        h('a', { href: '#perfil' }, 'Ir a perfiles'));
    }
    const p = block.profiles[profile];
    const out = [h('h3', null, 'Tu ejercicio · ' + profName(profile)), h('p', { class: 'task' }, p.task)];

    if (p.material) {
      out.push(det('Material de ejemplo (ficticio)', block.id !== 0 ? false : true,
        h('pre', { class: 'material', tabindex: '0' }, p.material),
        h('div', { class: 'row' }, copyBtn('Copiar material', () => p.material, 'small'))));
    }
    if (p.bad) {
      out.push(h('h4', null, 'Prompt flojo (para comparar)'), promptBox(p.bad, 'bad'),
        h('div', { class: 'row' }, copyBtn('Copiar prompt flojo', () => p.bad, 'small')));
    }
    out.push(h('h4', null, p.bad ? 'Prompt bueno' : 'Tu prompt'), promptBox(fill(p.prompt)));
    const row = h('div', { class: 'row' });
    if (p.prompt.includes('{{MATERIAL}}') && p.material) {
      row.append(copyBtn('Copiar con material de ejemplo', () => fill(p.prompt, p.material)),
        copyBtn('Copiar solo el prompt', () => fill(p.prompt), ''));
    } else row.append(copyBtn('Copiar prompt', () => fill(p.prompt)));
    out.push(row, h('div', { class: 'toollinks' }, toolLinks()));

    if (p.iterate) {
      out.push(h('h4', null, 'Itera (pega en la misma conversación)'),
        h('ul', null, p.iterate.map((t) => h('li', null, t, ' ', copyBtn('Copiar', () => t, 'small')))));
    }
    if (p.trap) {
      out.push(h('h4', null, 'Pregunta trampa'), h('p', null, p.trap, ' ', copyBtn('Copiar', () => p.trap, 'small')),
        det('¿Qué debería responder?', false, h('p', null, p.trapAnswer)));
    }
    if (p.solution) out.push(det(block.id === 0 ? 'Solución: qué no se puede pegar' : 'Qué deberías detectar (míralo después)', false, h('p', null, p.solution)));
    if (p.extra) out.push(h('h4', null, 'Si te sobra tiempo'), h('p', null, p.extra));
    return out;
  }

  function libraryEl() {
    const sel = h('select', { id: 'libprof', 'aria-label': 'Perfil de la biblioteca' },
      CUR.profiles.map((p) => h('option', { value: p.id, selected: p.id === profile }, p.name)));
    const list = h('div');
    const draw = () => {
      const pid = sel.value;
      list.replaceChildren(...CUR.blocks.map((b) => {
        const p = b.profiles[pid];
        return h('div', { class: 'lib-item' }, h('h4', null, b.id + ' · ' + b.title),
          h('details', null, h('summary', null, 'Ver prompt'), h('div', { class: 'in' }, promptBox(fill(p.prompt)))),
          h('div', { class: 'row' }, copyBtn('Copiar prompt', () => fill(p.prompt), 'small'),
            p.material && p.prompt.includes('{{MATERIAL}}') ? copyBtn('Con material de ejemplo', () => fill(p.prompt, p.material), 'small') : null));
      }));
    };
    sel.addEventListener('change', draw); draw();
    const dl = (all) => {
      const ids = all ? CUR.profiles.map((p) => p.id) : [sel.value];
      const txt = libraryText(ids);
      const a = h('a', { href: URL.createObjectURL(new Blob([txt], { type: 'text/plain;charset=utf-8' })), download: all ? 'biblioteca-prompts-ia-imibic.txt' : 'prompts-ia-imibic-' + sel.value + '.txt' });
      document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    };
    return [h('h3', null, 'Biblioteca de prompts'),
      h('div', { class: 'row' }, h('label', { for: 'libprof' }, 'Perfil: '), sel),
      h('div', { class: 'row' }, h('button', { type: 'button', class: 'primary', onclick: () => dl(false) }, 'Descargar mi biblioteca (.txt)'),
        h('button', { type: 'button', onclick: () => dl(true) }, 'Descargar todos los perfiles')),
      list];
  }
  function libraryText(ids) {
    const sep = '\n' + '='.repeat(60) + '\n';
    let t = 'BIBLIOTECA DE PROMPTS · Curso IA práctica IMIBIC · 14/12/2026\nMaterial de ejemplo ficticio. Nunca pegues datos identificables de pacientes ni documentos sensibles. Verifica cifras y citas.\n';
    for (const pid of ids) {
      t += sep + 'PERFIL: ' + profName(pid).toUpperCase() + sep;
      for (const b of CUR.blocks) {
        const p = b.profiles[pid];
        t += '\n## ' + b.id + ' · ' + b.title + '\nEjercicio: ' + p.task + '\n\n' + fill(p.prompt) + '\n';
        if (p.material) t += '\n--- Material de ejemplo (ficticio) ---\n' + p.material + '\n';
        if (p.extra) t += '\nSi te sobra tiempo: ' + p.extra + '\n';
      }
    }
    return t + '\nComprobación final:\n' + CUR.blocks.map((b) => b.checklist.map((c) => '[ ] ' + c).join('\n')).join('\n') + '\n';
  }

  function closingExtras() {
    const ta = h('textarea', { id: 'manana', 'aria-describedby': 'manana-h' });
    ta.value = store.get(LS.tomorrow, '');
    ta.addEventListener('input', () => store.set(LS.tomorrow, ta.value));
    const out = [h('h3', { id: 'manana-h' }, 'Una cosa que haré mañana con IA'),
      h('p', { class: 'muted' }, 'Se guarda solo en este dispositivo.'), ta];
    if (CFG.SURVEY_URL) out.push(h('p', null, h('a', { class: 'btn primary', href: CFG.SURVEY_URL, target: '_blank', rel: 'noopener noreferrer' }, 'Encuesta de salida ↗')));
    return out;
  }

  /** Apartado opcional plegado, igual para todos los perfiles. */
  function bonusEl(x) {
    return h('details', { class: 'bonus' },
      h('summary', null, h('span', { class: 'badge extra' }, x.label), ' ' + x.title + ' · ' + x.read),
      h('div', { class: 'in' }, h('p', { class: 'muted' }, 'Opcional. Información comprobada a ' + x.asOf + '.'), h('div', { html: x.html })));
  }

  /* ---------------- Bloques ---------------- */
  function lockedBlock(b) {
    const inp = h('input', { type: 'text', class: 'code', id: 'code' + b.id, autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false', enterkeyhint: 'go' });
    const msg = h('p', { class: 'msg', 'aria-live': 'polite' });
    const go = (ev) => {
      ev.preventDefault();
      const hit = Sync.tryCode(inp.value);
      if (hit == null) { msg.className = 'msg err'; msg.textContent = 'Ese código no es válido. Espera a que lo diga el ponente.'; inp.focus(); }
      else { msg.className = 'msg okm'; msg.textContent = 'Desbloqueado.'; }
    };
    const form = h('form', { class: 'unlock', onsubmit: go },
      h('label', { for: 'code' + b.id }, 'Código de respaldo:'), inp, h('button', { type: 'submit' }, 'Desbloquear'));
    return h('section', { class: 'card block locked', id: 'b' + b.id, 'aria-labelledby': 'h' + b.id },
      h('div', { class: 'bhead' }, h('span', { class: 'badge lock' }, '🔒 Bloqueado'), h('span', { class: 'time' }, b.start + '–' + b.end)),
      h('h2', { id: 'h' + b.id }, b.id + ' · ' + b.title),
      h('p', { class: 'goal' }, b.goal),
      h('p', { class: 'muted' }, 'Se abrirá automáticamente cuando lo indique el ponente. Si la red falla, te dictará un código:'),
      form, msg);
  }

  function openBlock(b) {
    const kids = [
      h('div', { class: 'bhead' }, h('span', { class: 'badge' }, b.id === 0 ? 'Abierto' : 'Desbloqueado'), h('span', { class: 'time' }, b.start + '–' + b.end)),
      h('h2', { id: 'h' + b.id }, b.id + ' · ' + b.title),
      h('p', { class: 'goal' }, h('strong', null, 'Objetivo: '), b.goal),
      det('Explicación (≈ 3–5 min de lectura)', true, h('div', { html: b.explain }))
    ];
    if (b.id === 6) kids.push(...libraryEl());
    kids.push(h('h3', null, 'Ejercicio · ' + b.minutes + ' min'), timerEl(b), h('ol', null, b.steps.map((s) => h('li', null, s))));
    if (b.quiz) kids.push(h('h3', null, 'Test rápido: ¿lo pegarías en una IA?'), quizEl(b));
    kids.push(...[].concat(profileSection(b)));
    if (b.id === 6) kids.push(...closingExtras());
    kids.push(det('Errores típicos', false, h('ul', null, b.errors.map((e) => h('li', null, e)))));
    kids.push(h('h3', null, 'Checklist de verificación'), checklistEl(b));
    if (b.bonus) kids.push(bonusEl(b.bonus));
    kids.push(h('p', { class: 'safety' }, '⚠ Nada de datos identificables de pacientes ni documentos sensibles. Verifica cifras, citas y referencias antes de usar el resultado.'));
    return h('section', { class: 'card block', id: 'b' + b.id, 'aria-labelledby': 'h' + b.id }, kids);
  }

  const currentBlock = () => Math.max(...unlocked);

  function renderBlocks(force) {
    const wrap = $('#blocks');
    const cur = currentBlock();
    for (const b of CUR.blocks) {
      const isOpen = unlocked.has(b.id);
      const sig = isOpen ? 'open:' + profile : 'locked';
      let el = $('#b' + b.id);
      if (force || !el || rendered.get(b.id) !== sig) {
        const fresh = isOpen ? openBlock(b) : lockedBlock(b);
        if (el) {
          // conserva el estado abierto/cerrado de los desplegables al cambiar de perfil
          if (isOpen && String(rendered.get(b.id)).startsWith('open')) {
            const opened = [...el.querySelectorAll('details')].map((d) => d.open);
            fresh.querySelectorAll('details').forEach((d, i) => { if (opened[i] != null) d.open = opened[i]; });
          }
          el.replaceWith(fresh);
        } else wrap.append(fresh);
        el = fresh; rendered.set(b.id, sig);
      }
      el.classList.toggle('current', b.id === cur && cur > 0);
    }
    renderNav();
    paintTimers();
  }

  function renderNav() {
    const cur = currentBlock();
    $('#nav').replaceChildren(...CUR.blocks.map((b) => {
      const open = unlocked.has(b.id);
      return h('a', { href: '#b' + b.id, class: open ? '' : 'locked', 'aria-current': b.id === cur ? 'true' : null,
        'aria-label': b.id + ' ' + b.title + (open ? '' : ' (bloqueado)') },
      (open ? '' : '🔒 ') + (b.id === 6 ? 'Cierre' : b.id + ' · ' + b.title.split(' ')[0]));
    }));
  }

  /* ---------------- Conexión ---------------- */
  function paintConn(s) {
    const el = $('#conn');
    const ago = s.conn.lastOk ? Math.round((Date.now() - s.conn.lastOk) / 1000) : null;
    const txt = {
      demo: 'Modo demo',
      connecting: 'Conectando…',
      online: 'Conectado',
      reconnecting: 'Reconectando…',
      offline: 'Sin conexión · el contenido sigue aquí'
    }[s.conn.mode] || '';
    el.dataset.mode = s.conn.mode;
    $('.txt', el).textContent = txt;
    el.title = ago != null ? 'Última sincronización hace ' + ago + ' s' : 'Aún sin sincronizar';
  }

  /* ---------------- Arranque ---------------- */
  renderProfiles();
  renderBlocks(true);
  runTick();
  let first = true;
  Sync.subscribe((s) => {
    const before = unlocked;
    unlocked = s.unlocked;
    const added = [...unlocked].filter((id) => !before.has(id)).sort((a, b) => a - b);
    renderBlocks(false);
    paintConn(s);
    if (!first && added.length) {
      const id = added[added.length - 1];
      const b = CUR.blocks[id];
      announce('Desbloqueado: ' + b.id + ' · ' + b.title, { label: 'Ir', fn: () => { const t = $('#b' + id); t.scrollIntoView({ block: 'start' }); $('h2', t).setAttribute('tabindex', '-1'); $('h2', t).focus({ preventScroll: true }); } });
    }
    first = false;
  });
  Sync.start();
  setInterval(() => paintConn(Sync.snapshot()), 15000);

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });
  }
})();
