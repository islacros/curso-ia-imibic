/*
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║  CONFIGURACIÓN DE LA PLATAFORMA — ÚNICO ARCHIVO QUE HAY QUE EDITAR ║
 * ╚══════════════════════════════════════════════════════════════════╝
 *
 * DEMO: false  → sin backend. El estado de desbloqueo vive en localStorage
 *               de este navegador (útil para ensayar: abre index.html y
 *               presentador.html en dos pestañas). Cualquier clave vale.
 * DEMO: false → usa Supabase (rellena SUPABASE_URL y SUPABASE_KEY).
 *
 * SUPABASE_KEY es la clave PÚBLICA (anon / publishable, "sb_publishable_…").
 * NUNCA pongas aquí la service_role / secret ni la clave del ponente:
 * este archivo lo descarga cualquiera que abra la web.
 *
 * CODES: códigos de respaldo por bloque (para dictar si falla la red).
 * No son secretos —quien lea este archivo los ve—: sirven para marcar el
 * ritmo de la clase, no como seguridad. Cámbialos si repites el curso.
 */
window.IMIBIC_CONFIG = {
  DEMO: false,

  SUPABASE_URL: 'https://bkcnhwhadaccgytemvqx.supabase.co',  // p. ej. 'https://abcdefghijklmnop.supabase.co'
  SUPABASE_KEY: 'sb_publishable_wdcIvUTlaA0KJ2vaKSNKXg_LshuJR2V',  // clave anon/publishable (pública)

  POLL_MS: 5000,     // consulta ligera del estado cada 5 s

  CODES: {
    1: 'OLIVO',
    2: 'PATIO',
    3: 'AZAHAR',
    4: 'CALIFA',
    5: 'ROMANO',
    6: 'MEZQUITA'
  },

  // Enlace opcional a la encuesta de salida (vacío = no se muestra)
  SURVEY_URL: ''
};
