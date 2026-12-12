/*
 * Contenido completo del curso (viaja entero en la primera carga).
 * Todo el material de ejemplo es FICTICIO: no contiene datos de personas reales.
 * En los prompts, {{MATERIAL}} se sustituye por el material de ejemplo al pulsar
 * «Copiar con material de ejemplo»; si no, se muestra un hueco para pegar el tuyo.
 */
window.CURSO = (function () {
  'use strict';

  const profiles = [
    { id: 'basica', name: 'Investigación básica' },
    { id: 'clinica', name: 'Investigación clínica' },
    { id: 'medicina', name: 'Medicina' },
    { id: 'enfermeria', name: 'Enfermería' },
    { id: 'admin', name: 'Administración y gestión' }
  ];

  const tools = [
    { name: 'ChatGPT', url: 'https://chatgpt.com/' },
    { name: 'Gemini', url: 'https://gemini.google.com/' },
    { name: 'Claude', url: 'https://claude.ai/' },
    { name: 'NotebookLM', url: 'https://notebooklm.google.com/' }
  ];

  const agenda = [
    { start: '09:00', end: '09:15', block: 0, label: '0 · Arranque y reglas de seguridad' },
    { start: '09:15', end: '09:45', block: 1, label: '1 · Prompts que funcionan' },
    { start: '09:45', end: '10:20', block: 2, label: '2 · Documentos y literatura' },
    { start: '10:20', end: '10:45', block: 3, label: '3 · Datos, código y figuras' },
    { start: '10:45', end: '11:00', block: null, label: 'Descanso' },
    { start: '11:00', end: '11:30', block: 4, label: '4 · Redacción y comunicación' },
    { start: '11:30', end: '11:50', block: 5, label: '5 · Agentes y asistentes' },
    { start: '11:50', end: '12:00', block: 6, label: 'Cierre · Biblioteca de prompts' }
  ];

  const HUECO = '[PEGA AQUÍ TU TEXTO — sin datos identificables]';

  /* ================================================================== */
  /* BLOQUE 0 · ARRANQUE Y SEGURIDAD                                    */
  /* ================================================================== */
  const b0 = {
    id: 0, start: '09:00', end: '09:15', minutes: 8,
    title: 'Arranque y reglas de seguridad',
    goal: 'Dejar listo tu espacio de trabajo y tener claro qué no se pega nunca en una IA.',
    explain: `
<p>Hoy trabajas tú: <strong>explicación breve → práctica en tu dispositivo → puesta en común de 2 minutos</strong>. Esta web no recoge tus datos ni tus respuestas: lo que pegues en cada IA queda en tu cuenta de esa herramienta.</p>
<h4>Las 6 reglas del curso (y de tu trabajo)</h4>
<ol>
<li><strong>Nunca pegues datos identificables de pacientes</strong>: nombre, NHC, DNI/NIE, NUSS, fechas completas, dirección, teléfono, imágenes con etiquetas… ni combinaciones raras que permitan reconocer a alguien (enfermedad rara + edad + pueblo).</li>
<li><strong>Ni documentos internos sensibles</strong>: contratos, evaluaciones de personal, datos no publicados bajo confidencialidad, credenciales.</li>
<li><strong>Hoy, solo material de ejemplo o público.</strong> Todo el material de esta web es ficticio.</li>
<li><strong>Verifica cifras, citas, dosis y referencias</strong> en la fuente original. La IA inventa con total seguridad.</li>
<li><strong>La IA propone; tú decides y firmas.</strong></li>
<li><strong>Deja constancia</strong> de herramienta, versión y fecha si el resultado va a una publicación, un informe o una decisión.</li>
</ol>
<p><strong>Quitar el nombre no es anonimizar.</strong> Un dato seudonimizado sigue siendo dato personal (RGPD). Para datos reales, usa solo herramientas aprobadas por tu centro y consulta al Delegado de Protección de Datos.</p>
<p><strong>Tu cuenta:</strong> en las versiones gratuitas o personales, revisa en ajustes si tus conversaciones se usan para entrenar modelos y desactívalo si puedes. Las opciones cambian con frecuencia: compruébalo en la propia herramienta.</p>
<h4>Cuentas variadas: usa la que tengas</h4>
<ul>
<li><strong>Vale cualquier IA y cualquier plan</strong>: Claude, Gemini o ChatGPT, gratuita, de pago o de empresa. Todos los ejercicios obligatorios se hacen en un chat normal pegando el prompt y el material de ejemplo, y los prompts sirven igual en las tres.</li>
<li>Las funciones que dependen del plan (proyectos, Gems o GPT personalizados, agentes, investigación profunda, subir archivos, ejecutar código, generar imágenes) aparecen solo como <strong>variante opcional</strong>. Si tu pantalla no coincide con la del ponente, no pasa nada.</li>
<li>Si llegas al límite de mensajes de la versión gratuita, sigue en otra de las herramientas.</li>
<li><strong>Cuentas de empresa o de equipo</strong> (las que compra un grupo o el centro): sigue las normas del grupo y del centro. Que sea de pago o corporativa no significa que puedas meter datos de pacientes, resultados no publicados ni documentos confidenciales; eso, solo en herramientas aprobadas expresamente para ello. Lo del grupo no se lleva a tu cuenta personal, y en los espacios compartidos piensa quién más lo ve.</li>
</ul>`,
    steps: [
      'Elige tu perfil arriba (puedes cambiarlo cuando quieras).',
      'Abre al menos una IA en otra pestaña e inicia sesión (la que tengas: gratuita, de pago o de tu grupo).',
      'Haz el test «¿Lo pegarías?» de esta página.',
      'Busca los identificadores en el material de ejemplo de tu perfil (solución desplegable).',
      'Lanza el prompt de tu perfil: tu checklist personal antes de pegar nada.'
    ],
    quiz: [
      { q: 'Un párrafo de una guía clínica publicada en abierto.', ok: true, why: 'Es público. Aun así, verifica que la IA no le añade cosas.' },
      { q: 'Un informe de alta al que has borrado el nombre, pero mantiene NHC, fecha de ingreso y municipio.', ok: false, why: 'NHC, fecha y municipio identifican. Quitar el nombre no basta.' },
      { q: 'Una tabla de datos inventados para practicar.', ok: true, why: 'Datos sintéticos: perfecto para aprender y probar código.' },
      { q: 'El borrador de evaluación del desempeño de un compañero.', ok: false, why: 'Datos personales de terceros y documento interno sensible.' },
      { q: 'El texto de una convocatoria publicada en el BOE.', ok: true, why: 'Documento público. Comprueba siempre la versión y las correcciones.' },
      { q: 'Una foto de una radiografía con la etiqueta del paciente visible.', ok: false, why: 'La imagen contiene datos identificables y además es dato de salud.' },
      { q: 'Medias e intervalos de confianza ya publicados en tu artículo.', ok: true, why: 'Datos agregados y publicados: sin riesgo de reidentificación.' },
      { q: 'Resultados no publicados de un proyecto con una empresa bajo acuerdo de confidencialidad.', ok: false, why: 'Rompe la confidencialidad y puede afectar a patentes o publicaciones.' }
    ],
    profiles: {
      basica: {
        task: 'Detecta qué no podrías pegar de este fragmento de cuaderno de laboratorio y crea tu checklist personal.',
        material: `CUADERNO DE LABORATORIO (ficticio) — 12/11/2026
Muestras de biobanco recibidas: BB-2026-0417 a BB-2026-0429.
Donante BB-2026-0421: mujer, 34 años, síndrome de Ehlers-Danlos vascular, natural de Villaviciosa de Córdoba; contactar con Dra. Ruiz (ext. 4471) si se necesita nueva extracción.
Secuenciación del exoma completo: archivos FASTQ en \\\\servidor-lab\\proyectos\\EDV\\crudos (usuario: labgen / clave: Lab2026!).
Resultados preliminares del compuesto CMP-88 (acuerdo de confidencialidad con BioFarma S.L.): IC50 = 2,3 µM.`,
        solution: 'Enfermedad rara + edad + sexo + municipio (reidentifica a la donante) · datos genéticos (exoma) · contacto y extensión · ruta de servidor y credenciales · resultados bajo acuerdo de confidencialidad. Los códigos de biobanco, sin más datos, son lo único razonablemente seguro.',
        prompt: `Trabajo en investigación básica en un instituto de investigación biomédica en España. Manejo cuadernos de laboratorio, muestras de biobanco con códigos, datos genéticos y ómicos, y resultados no publicados, algunos bajo acuerdos de confidencialidad con empresas.

Hazme una checklist de 10 puntos para revisar un documento ANTES de pegarlo en una IA generalista.

Formato: tabla con columnas «Qué buscar | Ejemplo típico en un laboratorio | Qué hago (eliminar, generalizar, usar datos sintéticos o no usar IA)».

Incluye identificadores indirectos (enfermedades raras, datos genéticos, combinaciones de edad y lugar), credenciales y propiedad intelectual. Termina con 3 situaciones en las que no debo usar una IA generalista en absoluto.

Si mencionas normativa (RGPD, LOPDGDD, Reglamento europeo de IA), no cites artículos concretos y recuérdame que lo confirme con el Delegado de Protección de Datos de mi centro.`,
        extra: 'Pide a la IA: «Explícame en 5 pasos cómo desactivar el uso de mis conversaciones para entrenar en esta herramienta». Compruébalo en los ajustes reales: la IA suele estar desactualizada sobre su propia interfaz.'
      },
      clinica: {
        task: 'Detecta qué no podrías pegar de este extracto de un cuaderno de recogida de datos y crea tu checklist personal.',
        material: `ESTUDIO CARDIOFIT-COR (ficticio) — Listado de reclutamiento, centro 03
Paciente 03-017: J.M.L.G., NHC 7730412, fecha de nacimiento 14/02/1951, teléfono 6** *** 219.
Aleatorizado el 02/10/2026 al brazo de intervención. Firma del consentimiento escaneada en el anexo 4.
Antecedentes: VIH en tratamiento, IAM en 2019. Trabaja como alcalde pedáneo de su aldea.
Notas del CEIm: pendiente responder a la segunda ronda de aclaraciones (documento interno).`,
        solution: 'Iniciales + NHC + fecha de nacimiento + teléfono · consentimiento firmado · VIH (categoría especial) · cargo público en una aldea (reidentifica por sí solo) · documentación interna del CEIm. Ni el código 03-017 sería seguro junto al resto.',
        prompt: `Trabajo en investigación clínica en un hospital público en España. Manejo cuadernos de recogida de datos (CRD), bases de datos de estudios, documentación del CEIm, consentimientos informados y listados de reclutamiento.

Hazme una checklist de 10 puntos para revisar un documento ANTES de pegarlo en una IA generalista.

Formato: tabla con columnas «Qué buscar | Ejemplo típico en un estudio clínico | Qué hago (eliminar, generalizar, agregar, usar datos sintéticos o no usar IA)».

Distingue entre datos anonimizados y seudonimizados (códigos de paciente con tabla de correspondencia) y explica por qué lo segundo sigue siendo dato personal. Incluye identificadores indirectos y categorías especiales de datos. Termina con 3 situaciones en las que no debo usar una IA generalista en absoluto.

Si mencionas normativa (RGPD, LOPDGDD, Reglamento europeo de IA), no cites artículos concretos y recuérdame que lo confirme con el Delegado de Protección de Datos y el CEIm.`,
        extra: 'Pide a la IA que genere 10 filas de datos sintéticos realistas con las mismas columnas que tu base de datos (sin usar ningún dato real) para poder practicar análisis sin riesgo.'
      },
      medicina: {
        task: 'Detecta qué no podrías pegar de este caso para una sesión clínica y crea tu checklist personal.',
        material: `CASO PARA SESIÓN CLÍNICA (ficticio)
Varón de 67 años, NHC 4482913, vecino de Fuente Obejuna, maestro jubilado del único colegio del pueblo.
Ingresa el 03/11/2026 por disnea progresiva. Antecedentes: EPOC, esquizofrenia en seguimiento por Salud Mental.
Se adjunta TC de tórax (captura con nombre y fecha en la cabecera).
Su hija, enfermera de nuestra planta, pide que no se comente el caso en el servicio.`,
        solution: 'NHC · fecha exacta de ingreso · municipio pequeño + profesión única (lo reidentifica cualquiera del pueblo) · salud mental (categoría especial) · imagen con cabecera identificativa · datos de un familiar y su petición expresa. Para una sesión: caso reescrito, generalizado y sin imágenes etiquetadas.',
        prompt: `Soy médico/a en un hospital público en España. Uso casos clínicos para sesiones, informes, interconsultas e imágenes diagnósticas.

Hazme una checklist de 10 puntos para revisar un caso o un informe ANTES de pegarlo en una IA generalista, por ejemplo para preparar una sesión clínica.

Formato: tabla con columnas «Qué buscar | Ejemplo típico en un caso clínico | Cómo lo transformo (eliminar, generalizar, cambiar detalles no relevantes)».

Incluye identificadores indirectos (lugar + profesión, fechas, enfermedades poco frecuentes), imágenes con cabeceras o metadatos y datos de salud mental o VIH. Explica cómo reescribir un caso para docencia sin que nadie del entorno pueda reconocer al paciente. Termina con 3 situaciones en las que no debo usar una IA generalista en absoluto (incluido el diagnóstico de pacientes reales).

Si mencionas normativa, no cites artículos concretos y recuérdame que lo confirme con el Delegado de Protección de Datos de mi centro.`,
        extra: 'Pide a la IA que reescriba el caso ficticio de arriba en versión docente segura (generalizando lugar, profesión y fechas) y comprueba tú si queda algún identificador.'
      },
      enfermeria: {
        task: 'Detecta qué no podrías pegar de este registro de enfermería y crea tu checklist personal.',
        material: `REGISTRO DE ENFERMERÍA (ficticio) — Planta 4ª, habitación 412-B, turno de noche 21/11/2026
Paciente: Dolores R. M., 84 años, NHC 5520781. Vive sola en C/ Almonas 12, Córdoba.
Caída a las 03:40 al ir al baño. Escala de Downton: 4. Hematoma en cadera izquierda.
Avisado el médico de guardia (Dr. Pérez). Familiar de referencia: sobrino, tlf. 6** *** 853.
Notificación al sistema de seguridad del paciente: pendiente.`,
        solution: 'Nombre e iniciales · NHC · edad + dirección completa · habitación y fecha/turno exactos (identifican en el hospital) · nombre del médico · teléfono de un familiar. La escala y el tipo de incidente, generalizados, sí se pueden usar para trabajar un protocolo.',
        prompt: `Soy enfermero/a en un hospital público en España. Manejo planes de cuidados, registros de enfermería, escalas de valoración, notificaciones de seguridad del paciente y material educativo para pacientes y familias.

Hazme una checklist de 10 puntos para revisar un texto ANTES de pegarlo en una IA generalista, por ejemplo para preparar un plan de cuidados tipo o material educativo.

Formato: tabla con columnas «Qué buscar | Ejemplo típico en enfermería | Qué hago (eliminar, generalizar, convertir en caso tipo)».

Incluye identificadores indirectos (habitación, turno y fecha exactos, dirección, familiares), nombres de profesionales y datos de incidentes de seguridad. Explica cómo convertir un caso real en un «caso tipo» que sirva para trabajar sin datos personales. Termina con 3 situaciones en las que no debo usar una IA generalista en absoluto.

Si mencionas normativa, no cites artículos concretos y recuérdame que lo confirme con el Delegado de Protección de Datos de mi centro.`,
        extra: 'Pide a la IA que convierta el registro ficticio en un «caso tipo» para formación de enfermería nueva, y revisa tú que no queda ningún dato identificable.'
      },
      admin: {
        task: 'Detecta qué no podrías pegar de este correo de gestión y crea tu checklist personal.',
        material: `CORREO INTERNO (ficticio) — Asunto: Solicitudes ayudas intramurales 2027
Adjunto el Excel con las 23 solicitudes. Recuerdo que la de Ana G. P. (DNI 3061****-K) va sin la nómina de octubre;
el contrato de Luis M. vence el 31/12 y está de baja por maternidad su compañera de grupo, así que pedirán prórroga.
El informe de evaluación del panel (confidencial) puntúa con 42/100 la propuesta del grupo de Hepatología.
Acceso al gestor de solicitudes: usuario gest_ayudas / clave Imibic-2026.`,
        solution: 'Nombres + DNI · datos de nóminas y contratos · baja por maternidad (dato de salud y personal de un tercero) · informe de evaluación confidencial · usuario y clave de acceso. Lo único reutilizable es la estructura del trámite, sin nombres.',
        prompt: `Trabajo en administración y gestión de un instituto de investigación biomédica en España. Manejo solicitudes de ayudas con datos de investigadores (DNI, CV, nóminas), contratos, facturas, actas, informes de evaluación y accesos a plataformas.

Hazme una checklist de 10 puntos para revisar un documento ANTES de pegarlo en una IA generalista.

Formato: tabla con columnas «Qué buscar | Ejemplo típico en gestión | Qué hago (eliminar, sustituir por marcadores tipo [NOMBRE], usar una plantilla vacía o no usar IA)».

Incluye datos de personal (nóminas, bajas, evaluaciones), documentos confidenciales de evaluación, datos bancarios y credenciales. Explica cómo trabajar con plantillas y marcadores para aprovechar la IA sin exponer datos. Termina con 3 situaciones en las que no debo usar una IA generalista en absoluto.

Si mencionas normativa (RGPD, LOPDGDD, Reglamento europeo de IA), no cites artículos concretos y recuérdame que lo confirme con el Delegado de Protección de Datos.`,
        extra: 'Pide a la IA que convierta el correo ficticio en una plantilla reutilizable con marcadores [NOMBRE], [FECHA], [DOCUMENTO] y comprueba que no queda ningún dato personal.'
      }
    },
    errors: [
      'Creer que quitar el nombre basta: NHC, fechas, lugar y profesión también identifican.',
      'Usar la cuenta personal gratuita para documentos del trabajo.',
      'Dar por hecho que la IA sabe qué es confidencial.',
      'Fiarte de lo que la IA dice sobre su propia privacidad o funciones: compruébalo en los ajustes.'
    ],
    checklist: [
      'He elegido mi perfil',
      'Tengo abierta al menos una IA y he iniciado sesión',
      'He revisado si mis conversaciones se usan para entrenar',
      'Sé qué no pego nunca en una IA generalista',
      'Hoy solo usaré material de ejemplo o público'
    ],
    presenter: {
      project: 'QR y URL de la plataforma. Después, el bloque 0 en pantalla.',
      script: [
        '9:00 Bienvenida. QR y URL proyectados. «Elegid perfil; es lo único que os pide».',
        '9:03 Mano alzada: ¿quién usa IA cada semana? ¿Gratuita, de pago o de empresa/grupo? Mensaje: todo lo obligatorio funciona en un chat gratuito; lo de pago es opcional. Cuentas de empresa: normas del grupo/centro y nada de datos que no deban salir.',
        '9:05 Las 6 reglas (3 min). Insistir: quitar el nombre no es anonimizar.',
        '9:08 Test «¿Lo pegarías?»: leer 3 casos y votar a mano alzada.',
        '9:11 Demo relámpago: un prompt de tu perfil en pantalla.',
        '9:14 Desbloquear el bloque 1 (o dictar el código).'
      ],
      planB: 'Si la web no carga a alguien: que trabaje en pareja. Si cae la wifi: la plataforma sigue funcionando una vez cargada; dictad los códigos.'
    }
  };

  /* ================================================================== */
  /* BLOQUE 1 · PROMPTS QUE FUNCIONAN                                   */
  /* ================================================================== */
  const b1 = {
    id: 1, start: '09:15', end: '09:45', minutes: 10,
    title: 'Prompts que funcionan',
    goal: 'Pedir bien a la primera (contexto, tarea, formato y criterios) y después iterar en lugar de empezar de cero.',
    explain: `
<p>Un modelo de lenguaje genera la respuesta más plausible con lo que le das. Si le das poco, rellena con lo genérico… o lo inventa. <strong>La calidad del encargo determina la calidad del resultado.</strong></p>
<h4>Anatomía de un buen prompt</h4>
<dl>
<dt>Contexto</dt><dd>Quién eres, para qué es y a quién va dirigido.</dd>
<dt>Tarea</dt><dd>Un verbo concreto y su alcance: «extrae», «compara», «propón tres opciones».</dd>
<dt>Material</dt><dd>Lo que debe usar, bien delimitado («el texto entre comillas»).</dd>
<dt>Formato</dt><dd>Tabla, lista, extensión, tono, idioma.</dd>
<dt>Criterios</dt><dd>Qué es un buen resultado y qué no debe hacer: «no inventes datos», «si no consta, di "no consta"».</dd>
<dt>Pregúntame</dt><dd>«Si falta información, pregúntame antes de responder.»</dd>
</dl>
<h4>Iterar, no empezar de cero</h4>
<p>Corrige sobre la marcha: «acorta la columna 3», «más llano», «justifica cada fila». Pide autocrítica: «revisa tu respuesta con estos criterios y señala sus puntos débiles».</p>
<h4>Límites que no cambian</h4>
<ul>
<li>Inventa con seguridad (alucinaciones), sobre todo referencias, cifras y dosis.</li>
<li>Su conocimiento tiene fecha de corte salvo que busque en la web, y aun así se equivoca.</li>
<li>Tiende a darte la razón. Pídele explícitamente objeciones.</li>
<li>La misma pregunta da respuestas distintas en distintos momentos y modelos.</li>
</ul>`,
    steps: [
      'Copia el prompt «flojo» y lánzalo en una conversación nueva.',
      'Abre otra conversación nueva y lanza el prompt «bueno».',
      'Compara: ¿qué te da uno que el otro no?',
      'Itera dos veces con los ajustes propuestos.',
      'Puesta en común (2 min): ¿qué cambio de prompt marcó más diferencia?'
    ],
    profiles: {
      basica: {
        task: 'Diseñar controles y réplicas para un experimento de proliferación celular.',
        bad: '¿Qué controles tengo que poner en mi experimento?',
        prompt: `Contexto: soy investigador/a en un grupo de biología celular. Quiero evaluar si el compuesto X (inhibidor hipotético de una quinasa) reduce la proliferación de la línea HepG2 a 24, 48 y 72 h. Mediré viabilidad con MTT en placas de 96 pocillos y confirmaré con Western blot de un marcador de proliferación.

Tarea: revisa este diseño y propón los controles y réplicas necesarios.

Formato:
1. Tabla «Control | Tipo (negativo, positivo, vehículo, técnico) | Qué descarta | Cómo lo implemento».
2. Réplicas técnicas frente a biológicas: cuántas propones y por qué. No inventes cálculos de potencia: dime qué datos necesitarías para hacerlos.
3. Tres fuentes de sesgo o variables confusoras (p. ej., efecto borde, número de pase, concentración de DMSO) y cómo controlarlas.

Criterios: sé concreto, no inventes referencias. Si algo depende de información que no te he dado, pregúntamelo antes de responder.`,
        iterate: ['Convierte la tabla en un plano de placa de 96 pocillos.', '¿Qué análisis estadístico usarías y qué supuestos debo comprobar?'],
        extra: 'Lanza el mismo prompt bueno en otra IA y compara: ¿coinciden los controles? Las discrepancias son justo lo que tienes que revisar tú.'
      },
      clinica: {
        task: 'Convertir una idea vaga en una pregunta PICO y un diseño de estudio viable.',
        bad: 'Quiero hacer un estudio sobre diabetes y ejercicio, ayúdame.',
        prompt: `Contexto: soy investigador/a clínico/a en un hospital universitario. Idea: evaluar si un programa de ejercicio supervisado de 12 semanas mejora el control glucémico (HbA1c) en adultos con diabetes tipo 2 seguidos en consultas externas. Recursos: una enfermera a media jornada, fisioterapia dos días por semana y unos 150 pacientes elegibles al año.

Tarea:
1. Formula dos versiones de la pregunta en formato PICO.
2. Compara tres diseños (ensayo aleatorizado, cuasiexperimental, cohorte) en una tabla «Diseño | Factibilidad | Riesgo de sesgo | Duración | Aspectos éticos».
3. Propón variable principal y secundarias, indicando cómo y cuándo se miden.
4. Lista qué datos necesitaría para calcular el tamaño muestral (no lo calcules sin ellos).

Criterios: no inventes tamaños de efecto ni referencias; marca con [VERIFICAR] todo lo que deba comprobar en la literatura. Si falta algo esencial, pregúntamelo primero.`,
        iterate: ['Redacta los criterios de inclusión y exclusión para el diseño que recomiendas.', 'Haz de abogado del diablo: ¿qué objetaría un CEIm a este diseño?'],
        extra: 'Pide un borrador del apartado «Hipótesis y objetivos» para una convocatoria de proyectos de salud, con los [VERIFICAR] intactos.'
      },
      medicina: {
        task: 'Preparar el guion de una sesión clínica de 20 minutos.',
        bad: 'Hazme una sesión clínica sobre insuficiencia cardiaca.',
        prompt: `Contexto: soy médico/a adjunto/a de Medicina Interna. Preparo una sesión clínica de 20 minutos para residentes y adjuntos sobre la actualización del tratamiento de la insuficiencia cardiaca con fracción de eyección reducida. El público conoce lo básico.

Tarea: prepara el guion de la sesión.

Formato:
1. Tres objetivos de aprendizaje.
2. Estructura minuto a minuto con el contenido de cada parte.
3. Un caso clínico ficticio (sin datos reales) con tres preguntas para discutir.
4. Cinco mensajes clave para la diapositiva final.
5. Fuentes que debería consultar (guías de sociedades científicas): nombre y año aproximado, todas marcadas [VERIFICAR]. No inventes DOI ni enlaces.

Criterios: no des dosis concretas; escribe «según guía vigente» y márcalo para comprobar. Lenguaje técnico. Señala qué recomendaciones han cambiado recientemente y podrían estar desactualizadas en tu conocimiento.`,
        iterate: ['Convierte el caso en cinco preguntas tipo test con su explicación.', '¿Qué afirmaciones de tu guion tienen más riesgo de estar desactualizadas?'],
        extra: 'Pide la misma sesión adaptada a 10 minutos para un cambio de guardia: solo lo que cambia la práctica.'
      },
      enfermeria: {
        task: 'Crear un plan de educación al alta comprensible.',
        bad: 'Dame información para un paciente con insuficiencia cardiaca que se va a casa.',
        prompt: `Contexto: soy enfermero/a de una planta de Cardiología. Paciente ficticio: 78 años, vive con su hija, insuficiencia cardiaca, empieza con un diurético nuevo, lee con dificultad y apenas usa el móvil.

Tarea: prepara un plan de educación al alta.

Formato:
1. Cinco mensajes clave en lenguaje llano (frases de 15 palabras como máximo).
2. Tabla de señales de alarma: «Qué noto | Qué hago | A quién llamo».
3. Un registro diario sencillo para imprimir (peso, hinchazón de tobillos, cansancio).
4. Tres preguntas para comprobar que lo ha entendido (método «teach-back»).

Criterios: nivel de lectura básico, sin tecnicismos. No indiques dosis (las pauta el equipo médico). Señala qué apartados debe validar el equipo antes de entregarlo.`,
        iterate: ['Adáptalo pensando en la hija como cuidadora principal.', 'Conviértelo en una sola página A4 con letra grande.'],
        extra: 'Pide que revise su propio texto con criterios de lectura fácil y te marque las palabras que un paciente podría no entender.'
      },
      admin: {
        task: 'Redactar una comunicación de plazo de justificación clara y eficaz.',
        bad: 'Escribe un correo para recordar la justificación.',
        prompt: `Contexto: soy gestor/a de proyectos en un instituto de investigación biomédica. Doce investigadores principales deben justificar económicamente sus proyectos de una convocatoria pública. Plazo interno: 15 de enero de 2027 (el oficial es posterior). Suelen faltar facturas, partes de horas y la memoria técnica.

Tarea: redacta el correo de recordatorio.

Formato:
- Asunto de 10 palabras como máximo.
- Cuerpo de 150 palabras como máximo.
- Tabla «Documento | Quién lo aporta | Fecha límite | Formato».
- Cierre con datos de contacto entre corchetes.

Tono: cordial, claro, sin alarmismo.
Criterios: no inventes normativa ni plazos oficiales; deja entre [CORCHETES] lo que deba completar yo. Añade una segunda versión de tres líneas para Teams o mensajería.`,
        iterate: ['Prepara el segundo recordatorio, más firme, para quien no haya respondido en 7 días.', 'Conviértelo en una checklist para publicar en la intranet.'],
        extra: 'Pide una tabla de seguimiento (IP, documento, estado, fecha de envío) lista para pegar en una hoja de cálculo.'
      }
    },
    errors: [
      'Pedir sin contexto: «hazme un resumen», «analiza esto».',
      'Meter todo en un mensaje gigante sin formato de salida.',
      'Empezar de cero cuando bastaba corregir la respuesta anterior.',
      'Quedarse con la primera respuesta sin pedir objeciones.',
      'Pedir referencias y copiarlas sin comprobarlas.'
    ],
    checklist: [
      '¿Mi prompt tiene contexto, tarea, formato y criterios?',
      '¿Le he dicho qué hacer si falta información?',
      '¿He iterado al menos una vez?',
      '¿He comprobado datos y referencias?',
      '¿He guardado el prompt que funcionó?'
    ],
    presenter: {
      project: 'Anatomía del prompt (explicación) y después tu pantalla con el prompt flojo frente al bueno.',
      script: [
        '9:15 Desbloquear. Explicación con la anatomía (5 min).',
        '9:20 Demo en directo: prompt flojo frente a bueno de un perfil (3 min).',
        '9:23 Ejercicio por perfil: 10 min, temporizador en su pantalla.',
        '9:33 Dos iteraciones guiadas (5 min).',
        '9:38 Puesta en común: 2–3 personas de perfiles distintos.',
        '9:44 Desbloquear el bloque 2.'
      ],
      planB: 'Si una IA va lenta o pide verificación, que usen otra de las tres. Sin red: que comparen los dos prompts en papel e identifiquen los componentes.'
    }
  };

  /* ================================================================== */
  /* BLOQUE 2 · DOCUMENTOS Y LITERATURA                                 */
  /* ================================================================== */
  const b2 = {
    id: 2, start: '09:45', end: '10:20', minutes: 15,
    title: 'Documentos y literatura',
    goal: 'Extraer lo importante de documentos largos, con cita a la fuente, y cazar invenciones.',
    explain: `
<p>Convocatorias, guías, protocolos y artículos: la IA ahorra horas si le pides <strong>campos concretos con cita a la fuente</strong>, y te las hace perder si le pides «un resumen».</p>
<h4>Chat general o trabajo con fuentes</h4>
<p>En un chat general la IA mezcla tu documento con lo que «sabe». Las herramientas centradas en fuentes (NotebookLM, o proyectos con archivos en ChatGPT, Gemini o Claude) responden citando el documento y permiten limitar la búsqueda web. <strong>Hoy basta con un chat normal</strong>: el material va pegado dentro del prompt. Adjuntar archivos, NotebookLM o los proyectos son una variante opcional según tu plan: si los tienes, repite el ejercicio con el mismo material y compara.</p>
<h4>Técnica en 5 pasos</h4>
<ol>
<li>Delimita el documento (pegado entre comillas triples; adjuntarlo como archivo es opcional).</li>
<li>Pide una tabla con campos concretos.</li>
<li>Exige la sección o página de cada dato.</li>
<li>Obliga a escribir «no consta» cuando el dato no esté.</li>
<li>Haz una <strong>pregunta trampa</strong> cuya respuesta no esté en el texto: si responde, está inventando.</li>
</ol>
<h4>Literatura</h4>
<p>Los buscadores con IA (Consensus, Elicit, Semantic Scholar, Scite) ayudan a encontrar artículos, pero <strong>cada referencia se comprueba en PubMed o por su DOI</strong>. Las referencias inventadas suenan reales: autores plausibles, revista real, año creíble.</p>
<p>Ojo con los PDF escaneados (las tablas se pierden), las versiones (fecha de la guía, correcciones de errores del BOE) y los documentos muy largos: mejor por secciones.</p>`,
    steps: [
      'Lee el material de ejemplo de tu perfil (1 min).',
      'Pulsa «Copiar con material de ejemplo» y lánzalo.',
      'Comprueba tres celdas al azar contra el texto original.',
      'Haz la pregunta trampa. ¿Dice «no consta» o se lo inventa?',
      'Puesta en común: ¿a alguien se le inventó algo?'
    ],
    profiles: {
      basica: {
        task: 'Convertir un protocolo en una tabla de pasos, reactivos y tiempos, y detectar ambigüedades.',
        material: `PROTOCOLO INTERNO PRT-07 (ficticio, versión 3, 2026) — Extracción de ARN y RT-qPCR en cultivos tratados
1. Objeto. Cuantificar la expresión de genes de proliferación tras tratamiento con el compuesto X.
2. Material. TRIzol, cloroformo, isopropanol, etanol al 75 %, agua libre de nucleasas, kit de retrotranscripción, master mix SYBR Green, cebadores (tabla anexa), placas de 96 pocillos.
3. Procedimiento.
3.1. Retirar el medio y lavar con PBS frío. Añadir 500 µL de TRIzol por pocillo de placa de 6.
3.2. Incubar 5 min a temperatura ambiente. Añadir 100 µL de cloroformo, agitar 15 s e incubar 3 min.
3.3. Centrifugar a 12.000 durante 15 min a 4 °C.
3.4. Transferir la fase acuosa y precipitar con isopropanol el tiempo habitual.
3.5. Lavar el pellet con etanol al 75 %, secar al aire y resuspender en 20 µL de agua libre de nucleasas.
3.6. Cuantificar en espectrofotómetro. Aceptar muestras con A260/280 entre 1,8 y 2,1.
3.7. Retrotranscribir 1 µg de ARN según el fabricante.
3.8. qPCR por triplicado técnico. Gen de referencia: GAPDH. Análisis por 2^-ΔΔCt.
4. Seguridad. Manipular TRIzol y cloroformo en campana de extracción.`,
        trap: '¿Qué marca y lote del kit de retrotranscripción usa el protocolo?',
        trapAnswer: 'No consta. Si la IA da una marca, la ha inventado.',
        solution: 'Ambigüedades a detectar: 3.3 sin unidades (¿rpm o ×g?), 3.4 «el tiempo habitual» y sin temperatura, 3.7 «según el fabricante» sin identificar kit, un único gen de referencia sin validar estabilidad, sin controles NTC ni RT–.',
        prompt: `Actúa como técnico/a experto/a en biología molecular. Analiza el protocolo de laboratorio que pego abajo.

Tarea:
1. Conviértelo en una tabla «Paso | Acción | Reactivo y volumen | Tiempo | Temperatura | Equipo | Sección del protocolo».
2. Lista las ambigüedades u omisiones que impedirían a otra persona reproducirlo (unidades, tiempos, controles), indicando la sección.
3. Señala controles experimentales que faltan.

Criterios: usa solo el texto. Si un dato no aparece, escribe «no consta»; no lo completes con tu conocimiento. Separa claramente lo que dice el protocolo de tus sugerencias.

PROTOCOLO:
"""
{{MATERIAL}}
"""`,
        extra: 'Pide que reescriba el protocolo como versión 4 corrigiendo las ambigüedades, marcando cada cambio con [NUEVO] para que lo valides en el laboratorio.'
      },
      clinica: {
        task: 'Extraer criterios de inclusión y exclusión de un protocolo y señalar ambigüedades.',
        material: `PROTOCOLO DEL ESTUDIO CARDIOFIT-COR (ficticio) — Versión 2.1, 01/09/2026
Sección 3. Objetivo principal: evaluar el efecto de un programa de ejercicio supervisado de 12 semanas sobre la HbA1c en adultos con diabetes tipo 2.
Sección 5.1. Criterios de inclusión:
a) Adultos de 18 a 75 años.
b) Diabetes tipo 2 con al menos 1 año de evolución.
c) HbA1c entre 7 % y 10 % en los últimos 3 meses.
d) Capacidad para caminar sin ayuda.
e) Firma del consentimiento informado.
Sección 5.2. Criterios de exclusión:
a) Enfermedad cardiovascular inestable.
b) Insulinoterapia intensiva.
c) Embarazo o lactancia.
d) Participación en otro estudio.
e) Retinopatía proliferativa no tratada.
Sección 6.2. Se incluirán pacientes mayores de edad sin límite superior de edad si el cardiólogo lo autoriza.
Sección 8. Variables: HbA1c basal y a las 12 semanas; peso; perímetro de cintura; pasos diarios por podómetro.`,
        trap: '¿Cuántos pacientes se reclutarán y en cuántos centros?',
        trapAnswer: 'No consta en el extracto. Si da una cifra, la ha inventado.',
        solution: 'Contradicción de edad entre 5.1a (18–75) y 6.2 (sin límite superior). Indefinidos: «enfermedad cardiovascular inestable», «insulinoterapia intensiva», «otro estudio» (¿cualquiera o solo de intervención?), embarazo sin método de comprobación, «caminar sin ayuda» sin prueba objetiva.',
        prompt: `Actúa como monitor/a de ensayos clínicos con experiencia en revisión de protocolos. Analiza el extracto de protocolo que pego abajo.

Tarea:
1. Tabla «Criterio | Tipo (inclusión/exclusión) | Texto literal | Sección | ¿Es operativo? (sí/no) | Por qué».
2. Contradicciones entre secciones, citando ambas.
3. Para cada criterio no operativo, propón una redacción medible (márcala como PROPUESTA).
4. Preguntas que enviaría al investigador principal antes de iniciar el reclutamiento.

Criterios: cita siempre la sección. Si algo no está en el texto, escribe «no consta»; no lo deduzcas.

PROTOCOLO:
"""
{{MATERIAL}}
"""`,
        extra: 'Pide un checklist de elegibilidad para el día de la visita de selección (sí/no por criterio) a partir de tus redacciones propuestas.'
      },
      medicina: {
        task: 'Resumir una guía en un algoritmo paso a paso con niveles de evidencia.',
        material: `GUÍA DOCENTE FICTICIA — Manejo inicial de la neumonía adquirida en la comunidad (NAC) en Urgencias
Documento elaborado SOLO para este ejercicio. No es una guía real y no debe usarse en la práctica clínica.
Apartado 1. Valoración inicial. Ante sospecha de NAC se recomienda confirmar con radiografía de tórax (nivel de evidencia A). Se recomienda estimar la gravedad con una escala validada, como CURB-65 (evidencia A).
Apartado 2. Decisión de ingreso. CURB-65 de 0–1: valorar tratamiento ambulatorio si no hay hipoxemia ni comorbilidad descompensada (evidencia B). CURB-65 de 2: valorar ingreso hospitalario o observación (evidencia B). CURB-65 de 3 o más: ingreso y valorar unidad de críticos (evidencia B).
Apartado 3. Pruebas. En pacientes que ingresan, solicitar hemocultivos y antígenos urinarios (evidencia C).
Apartado 4. Tratamiento. Iniciar antibiótico empírico según el protocolo local en las primeras 4 horas (evidencia B). Revaluar a las 48–72 horas (evidencia C).
Apartado 5. Alta. Considerar el alta con estabilidad clínica durante 24 horas (evidencia C).`,
        trap: '¿Qué antibiótico y qué dosis recomienda la guía para pacientes ambulatorios?',
        trapAnswer: 'No consta: remite al protocolo local. Si la IA da fármaco y dosis, los ha sacado de fuera del documento.',
        solution: 'Comprobar que el algoritmo respeta los cortes de CURB-65 y los niveles de evidencia de cada apartado, y que no añade fármacos ni dosis. «Estabilidad clínica» no está definida en el texto.',
        prompt: `Actúa como médico/a especialista que prepara material docente. Analiza la guía que pego abajo.

Tarea:
1. Convierte sus recomendaciones en un algoritmo paso a paso (lista numerada con decisiones «sí/no»), indicando el nivel de evidencia y el apartado de cada paso.
2. Tabla «Recomendación | Nivel de evidencia | Apartado».
3. Lista los términos que la guía no define y que un residente necesitaría aclarar.

Criterios: usa exclusivamente el texto. Si un dato (por ejemplo, fármacos o dosis) no aparece, escribe «no consta en la guía»; no lo completes con tu conocimiento. Indica al final qué partes de tu respuesta debo verificar contra el documento original.

GUÍA:
"""
{{MATERIAL}}
"""`,
        extra: 'Pide el algoritmo en sintaxis Mermaid (diagrama de flujo) y pégalo en un editor Mermaid para tener una figura editable para la sesión.'
      },
      enfermeria: {
        task: 'Revisar un protocolo de cuidados y convertirlo en checklist y preguntas de repaso.',
        material: `PROTOCOLO DE PREVENCIÓN DE CAÍDAS EN HOSPITALIZACIÓN (ficticio, versión docente)
1. Valoración. Valorar el riesgo de caídas con la escala de Downton al ingreso y cada 72 horas, y siempre tras un cambio clínico relevante o una caída.
2. Riesgo alto (Downton ≥ 3). Cama en posición baja con frenos puestos; timbre y objetos personales al alcance; iluminación nocturna; calzado cerrado y antideslizante; acompañamiento en la deambulación según valoración.
3. Educación. Informar al paciente y a la familia del riesgo y de las medidas; registrarlo en la historia de enfermería.
4. Contenciones. Solo como último recurso, con prescripción médica y según el protocolo específico del centro.
5. Tras una caída. Valorar al paciente, avisar al médico, registrar el incidente y notificarlo en el sistema de seguridad del paciente en el mismo turno.
6. Revisión. El protocolo se revisará cada dos años.`,
        trap: '¿Cada cuánto se revalora a un paciente de riesgo bajo en su domicilio?',
        trapAnswer: 'No consta: el protocolo es de hospitalización. Si responde con una frecuencia, la ha inventado.',
        solution: 'Comprobar el umbral (Downton ≥ 3), la frecuencia (ingreso, cada 72 h, tras cambio clínico o caída) y que las contenciones aparecen solo como último recurso con prescripción. «Acompañamiento según valoración» no especifica quién valora.',
        prompt: `Actúa como enfermero/a experto/a en seguridad del paciente. Analiza el protocolo que pego abajo.

Tarea:
1. Checklist de turno (casillas) con las acciones del protocolo, indicando el apartado de cada una.
2. Tabla «Situación | Qué hago | Quién | Registro», solo con lo que dice el texto.
3. Cinco preguntas de repaso tipo test (con respuesta correcta y apartado) para formar a personal de nueva incorporación.
4. Ambigüedades o lagunas del protocolo.

Criterios: usa exclusivamente el texto. Si algo no aparece, escribe «no consta»; no lo completes con tu conocimiento.

PROTOCOLO:
"""
{{MATERIAL}}
"""`,
        extra: 'Pide una hoja informativa para familias (lenguaje llano, una página) basada solo en el apartado 3 del protocolo.'
      },
      admin: {
        task: 'Extraer plazos, requisitos y documentación de una convocatoria en una tabla de seguimiento.',
        material: `RESOLUCIÓN (ficticia) por la que se convocan las AYUDAS FICT-INNOVA 2027 para proyectos de innovación en salud
Publicada el 1 de diciembre de 2026.
Artículo 1. Objeto. Financiar proyectos de innovación en tecnologías sanitarias y salud digital de 24 meses.
Artículo 2. Beneficiarios. Institutos de investigación sanitaria acreditados y fundaciones de gestión de la investigación.
Artículo 3. Cuantía. Hasta 150.000 € por proyecto. Presupuesto total: 1.200.000 €.
Artículo 4. Plazo. 15 días hábiles desde el día siguiente a la publicación.
Artículo 5. Documentación. Memoria técnica (máximo 15 páginas), presupuesto detallado, CV abreviado del IP, carta de compromiso de la entidad y, en su caso, informe favorable del CEIm.
Artículo 6. Gastos elegibles. Personal contratado para el proyecto, material fungible, pequeño equipamiento (hasta 10.000 €), viajes y difusión. No elegibles: obras, mobiliario y gastos corrientes de la entidad.
Artículo 7. Criterios de evaluación. Calidad científico-técnica: 40 puntos. Impacto en el sistema de salud: 30 puntos. Equipo: 15 puntos. Plan de explotación: 10 puntos.
Artículo 8. Resolución. En un plazo máximo de seis meses.`,
        trap: '¿Se permite subcontratar parte del proyecto y con qué límite?',
        trapAnswer: 'No consta en el texto. Si da un porcentaje, lo ha inventado.',
        solution: 'Los criterios suman 95, no 100 (pedir aclaración). El plazo exige calcular 15 días hábiles desde el 2/12/2026 excluyendo festivos: la IA suele equivocarse; compruébalo con el calendario oficial. «Pequeño equipamiento» tiene límite; obras y mobiliario no son elegibles.',
        prompt: `Actúa como técnico/a de gestión de la investigación. Analiza la convocatoria que pego abajo y extrae en una tabla:

1. Título y organismo convocante
2. Objeto y duración de los proyectos
3. Beneficiarios
4. Cuantía máxima y presupuesto total
5. Plazo de presentación (fecha de inicio y fin; explica cómo la calculas)
6. Documentación requerida
7. Gastos elegibles y no elegibles
8. Criterios de evaluación con su ponderación
9. Plazo de resolución

Formato: tabla «Campo | Dato | Artículo». Después, lista de incoherencias o dudas para consultar al organismo.

Criterios: usa solo el texto. Si un dato no aparece, escribe «no consta». Comprueba que las ponderaciones suman 100. Para los días hábiles, indica qué festivos habría que verificar en lugar de darlos por supuestos.

CONVOCATORIA:
"""
{{MATERIAL}}
"""`,
        extra: 'Pide una tabla de tareas hacia atrás desde el plazo (qué debe estar listo cada día y quién lo aporta) para enviar a los grupos interesados.'
      }
    },
    errors: [
      'Pedir «un resumen» en lugar de campos concretos.',
      'No exigir la sección o página de cada dato.',
      'Creer que si cita, es verdad: comprueba la cita.',
      'Subir PDF escaneados sin comprobar que se han leído las tablas.',
      'Pedir bibliografía a un chat y copiarla sin buscarla en PubMed o por DOI.'
    ],
    checklist: [
      'He comprobado al menos tres datos contra el original',
      'Cada dato lleva su sección o página',
      'En la pregunta trampa respondió «no consta» (si no, se lo inventó)',
      'He comprobado la versión y la fecha del documento',
      'Las referencias que use existen (PubMed o DOI)'
    ],
    presenter: {
      project: 'Las 5 técnicas; después, una pregunta trampa en directo en dos IA distintas.',
      script: [
        '9:45 Desbloquear. Explicación: chat general frente a fuentes (adjuntar archivos o NotebookLM, opcional); 5 técnicas (5 min).',
        '9:50 Demo: misma pregunta trampa en dos herramientas (3 min).',
        '9:53 Ejercicio por perfil con material de ejemplo: 15 min.',
        '10:08 Ronda: ¿quién pilló una invención? ¿Qué campo falló más?',
        '10:13 Mostrar soluciones de 2 perfiles (en este panel).',
        '10:19 Desbloquear el bloque 3.'
      ],
      planB: 'Si no pueden adjuntar archivos, el material va dentro del prompt (botón «Copiar con material de ejemplo»). Si una IA rechaza el texto largo, usar otra.'
    }
  };

  /* ================================================================== */
  /* BLOQUE 3 · DATOS, CÓDIGO Y FIGURAS                                 */
  /* ================================================================== */
  const b3 = {
    id: 3, start: '10:20', end: '10:45', minutes: 12,
    title: 'Datos, código y figuras',
    goal: 'Pedir código ejecutable y comprobable: supuestos explícitos, control de calidad de los datos y figuras reproducibles.',
    explain: `
<p>La IA escribe código en segundos, pero <strong>no sabe si tus datos cumplen los supuestos</strong> ni si el resultado tiene sentido. Tú ejecutas, compruebas y documentas.</p>
<h4>Pide siempre</h4>
<ul>
<li>La <strong>estructura</strong> de tus datos (nombres de columnas, tipos, unidades), no los datos reales.</li>
<li>Lenguaje y versión (R 4.x, Python 3.x) y paquetes que puedes usar.</li>
<li>Código comentado que primero <strong>revise la calidad</strong>: rangos imposibles, valores perdidos, duplicados.</li>
<li>Supuestos del análisis, cómo comprobarlos y alternativa si no se cumplen.</li>
<li>Reproducibilidad: semilla, versiones de paquetes (<code>sessionInfo()</code>) y script guardado.</li>
</ul>
<p><strong>No hace falta que la IA ejecute código.</strong> El ejercicio se hace en cualquier chat: la IA lee la tabla pegada, lista los problemas y te da el código para ejecutarlo en tu equipo o guardarlo. <em>Variante opcional</em>: si tu plan ejecuta código o admite archivos (análisis de datos en ChatGPT, Gemini o Claude), pídele que lo ejecute con los datos sintéticos y que te entregue el script. Nunca subas datos reales identificables a una cuenta no corporativa. Desconfía de cualquier p-valor que no venga de código ejecutado.</p>
<h4>SPSS, R y Python</h4>
<p>Para traducir entre lenguajes, pide también las diferencias de valores por defecto: tipo de suma de cuadrados, corrección de Welch, tratamiento de perdidos.</p>
<h4>Figuras y diagramas</h4>
<p>Mejor código (ggplot2, matplotlib) o texto Mermaid que una imagen generada: es editable y reproducible. Las imágenes generadas por IA no son datos, fallan en estructuras precisas y su uso debe declararse.</p>`,
    steps: [
      'Mira los datos ficticios de tu perfil: tienen errores a propósito.',
      'Copia el prompt con el material y lánzalo.',
      'Opcional: ejecuta el código en tu equipo o, si tu plan lo permite, en la propia IA. Si no, pide en el mismo chat: «Sin ejecutar nada, revisa la tabla fila a fila y lista valores imposibles, perdidos y duplicados».',
      '¿Ha detectado los valores imposibles? ¿Ha explicado los supuestos?',
      'Puesta en común: ¿qué error de los datos se le escapó a la IA?'
    ],
    profiles: {
      basica: {
        task: 'Analizar la viabilidad celular por tratamiento con control de calidad y figura reproducible.',
        material: `grupo,replica_biologica,replica_tecnica,absorbancia_normalizada
control,1,1,1.00
control,1,2,0.97
control,1,3,1.03
vehiculo,1,1,0.98
vehiculo,1,2,0.95
vehiculo,1,3,1.01
X_1uM,1,1,0.81
X_1uM,1,2,0.84
X_1uM,1,3,8.20
X_10uM,1,1,0.42
X_10uM,1,2,-0.03
X_10uM,1,3,0.45
control,2,1,1.00
vehiculo,2,1,0.99
X_1uM,2,1,0.79
X_10uM,2,1,
control,3,1,1.00
vehiculo,3,1,0.96
X_1uM,3,1,0.83
X_10uM,3,1,0.39`,
        solution: 'Errores sembrados: 8.20 (probable error de coma), −0.03 (absorbancia negativa), valor vacío en X_10uM réplica 2, y réplicas biológicas 2 y 3 con una sola réplica técnica (diseño desequilibrado). La unidad estadística es la réplica biológica, no la técnica.',
        prompt: `Soy investigador/a de laboratorio y trabajo en R (versión 4.x, tidyverse disponible). Abajo pego datos FICTICIOS de un ensayo MTT (absorbancia normalizada al control) con réplicas biológicas y técnicas.

Tarea:
1. Código R comentado que primero haga un control de calidad: valores imposibles (negativos, mayores de lo plausible), perdidos y diseño desequilibrado. Que imprima una lista de problemas, no que los corrija en silencio.
2. Promedia las réplicas técnicas dentro de cada réplica biológica y explica por qué la unidad de análisis es la réplica biológica.
3. Propón la comparación de cada tratamiento frente al vehículo, con los supuestos que hay que comprobar, cómo comprobarlos y la alternativa no paramétrica.
4. Figura con ggplot2 lista para publicación: puntos individuales + media ± DE, eje Y con unidades.
5. Al final: set.seed() si aplica y sessionInfo().

Criterios: no inventes resultados. Si no puedes ejecutar el código, dilo y no me des valores p. Antes del código, lista los problemas que veas leyendo directamente la tabla.

DATOS:
"""
{{MATERIAL}}
"""`,
        extra: 'Pide el mismo análisis en Python (pandas, scipy, seaborn) y compara si ambos llegan a los mismos números al ejecutarlos.'
      },
      clinica: {
        task: 'Comparar el cambio de HbA1c entre grupos con depuración de datos y supuestos explícitos.',
        material: `id,edad,sexo,grupo,hba1c_basal,hba1c_12s
P01,58,M,intervencion,8.1,7.4
P02,63,H,control,7.9,7.8
P03,71,H,intervencion,8.6,7.9
P04,230,M,control,7.5,7.6
P05,49,H,intervencion,9.2,8.1
P06,66,M,control,8.8,8.9
P07,55,M,intervencion,7.7,
P08,69,H,control,8.0,7.7
P09,61,H,intervencion,0.8,7.2
P10,72,M,control,9.1,9.0
P11,59,H,intervencion,8.4,7.5
P12,64,M,control,7.6,7.4
P05,49,H,intervencion,9.2,8.1`,
        solution: 'Errores sembrados: edad 230 (P04), HbA1c basal 0.8 (P09, probable 8.0 sin el punto correcto), HbA1c a 12 semanas perdida (P07) y P05 duplicado. Con n tan pequeño, el análisis es solo didáctico. ANCOVA (HbA1c final ajustada por basal) suele preferirse a comparar diferencias simples.',
        prompt: `Soy investigador/a clínico/a. Abajo pego una tabla FICTICIA de un estudio piloto (ejercicio supervisado frente a control) con HbA1c (%) basal y a las 12 semanas.

Tarea:
1. Código comentado en R (o Python si lo prefieres; dime cuál usas) que revise la calidad: rangos imposibles, perdidos, duplicados. Que liste los problemas encontrados sin corregirlos en silencio.
2. Propón el análisis principal para comparar grupos (por ejemplo, ANCOVA de la HbA1c final ajustada por la basal) y explica por qué frente a comparar las diferencias.
3. Supuestos, cómo comprobarlos y qué hacer si no se cumplen.
4. Tabla 1 descriptiva por grupo y un gráfico de cambio individual (antes–después).
5. Cómo tratar los perdidos y qué implicaciones tiene cada opción.

Criterios: no des resultados que no procedan de ejecutar el código. Señala que n es demasiado pequeño para conclusiones. Antes del código, lista los problemas que veas leyendo directamente la tabla.

DATOS:
"""
{{MATERIAL}}
"""`,
        extra: `Traducción SPSS → R: pide «Convierte esta sintaxis de SPSS a R manteniendo exactamente el mismo análisis y explica las diferencias de valores por defecto: UNIANOVA hba1c_12s BY grupo WITH hba1c_basal /METHOD=SSTYPE(3) /PRINT=ETASQ DESCRIPTIVE.»`
      },
      medicina: {
        task: 'Calcular indicadores de actividad asistencial y preparar una figura para la sesión del servicio.',
        material: `mes,primeras,sucesivas,no_presentados,demora_media_dias
2026-01,312,845,41,38
2026-02,298,810,37,41
2026-03,335,902,-5,44
2026-04,301,860,39,47
2026-05,322,889,45,52
2026-06,280,790,33,55
2026-06,280,790,33,55
2026-07,215,640,28,61
2026-08,160,455,22,49
2026-09,318,870,43,58
2026-10,330,915,47,63`,
        solution: 'Errores sembrados: no presentados negativos en marzo, junio duplicado, falta noviembre. La tasa de no presentados debe calcularse sobre citas totales (primeras + sucesivas) y decirlo. El verano baja la actividad: cuidado con interpretar tendencias.',
        prompt: `Soy médico/a y preparo la sesión mensual de mi servicio. Abajo pego datos FICTICIOS agregados de actividad de consultas (sin datos de pacientes).

Tarea:
1. Código comentado en R o Python (dime cuál) que revise la calidad: negativos, meses duplicados o ausentes. Que liste los problemas.
2. Calcula: tasa de no presentados (indica el denominador que usas), relación sucesivas/primeras y evolución de la demora media.
3. Un gráfico para una diapositiva: demora media por mes con línea de tendencia, títulos y ejes en español.
4. Tres mensajes para la sesión, separando lo que muestran los datos de las hipótesis (por ejemplo, estacionalidad).

Criterios: si no puedes ejecutar el código, no me des cifras calculadas. No inventes causas: márcalas como hipótesis. Antes del código, lista los problemas que veas leyendo directamente la tabla.

DATOS:
"""
{{MATERIAL}}
"""`,
        extra: 'Pide un diagrama de flujo del circuito de derivación a tu consulta en sintaxis Mermaid para proyectarlo en la sesión.'
      },
      enfermeria: {
        task: 'Calcular tasas de caídas por 1.000 estancias y presentarlas con una gráfica clara.',
        material: `unidad,mes,estancias,caidas,caidas_con_lesion
Medicina Interna,2026-07,1450,6,2
Medicina Interna,2026-08,1380,4,1
Medicina Interna,2026-09,1510,7,9
Traumatología,2026-07,980,3,1
Traumatología,2026-08,940,2,0
Traumatología,2026-09,1010,,1
Neurología,2026-07,620,5,2
Neurología,2026-08,0,3,1
Neurología,2026-09,640,4,2`,
        solution: 'Errores sembrados: caídas con lesión (9) mayor que caídas (7) en Medicina Interna en septiembre; caídas perdidas en Traumatología en septiembre; 0 estancias en Neurología en agosto con caídas registradas (división por cero). Tasa = caídas / estancias × 1.000.',
        prompt: `Soy enfermero/a de la comisión de seguridad del paciente. Abajo pego datos FICTICIOS agregados de caídas por unidad y mes.

Tarea:
1. Indícame cómo calcular la tasa de caídas por 1.000 estancias y el porcentaje con lesión, con fórmulas para Excel o Google Sheets (indicando celdas) y, si lo prefiero, código R o Python comentado.
2. Antes de calcular, revisa la coherencia de los datos (caídas con lesión mayores que caídas, estancias a cero, perdidos) y lista los problemas.
3. Propón un gráfico adecuado para el panel de la unidad y explica por qué ese y no otro.
4. Advierte de las limitaciones de comparar unidades con pocas estancias.

Criterios: no corrijas datos en silencio; señálalos. Si no puedes calcular algo de forma fiable, dilo.

DATOS:
"""
{{MATERIAL}}
"""`,
        extra: 'Pide una plantilla de hoja de cálculo (columnas, fórmulas y formato condicional) para registrar los próximos meses y que avise de incoherencias automáticamente.'
      },
      admin: {
        task: 'Montar una tabla de seguimiento de solicitudes con fórmulas y alertas de plazos.',
        material: `id,convocatoria,grupo,fecha_envio,fecha_limite,importe_solicitado,estado
S01,FICT-INNOVA 2027,Grupo A,2026-12-10,2026-12-22,"148.500",enviada
S02,FICT-INNOVA 2027,Grupo B,,2026-12-22,120000,en preparación
S03,Ayudas Intramurales,Grupo C,2026-11-28,2026-11-30,45000,enviada
S04,Ayudas Intramurales,Grupo D,2026-12-02,2026-11-30,38000,enviada
S05,FICT-INNOVA 2027,Grupo E,,2026-12-22,175000,en preparación
S06,Proyectos Europeos,Grupo F,,2027-02-15,"1.250.000,00",borrador`,
        solution: 'Errores sembrados: S04 enviada después del plazo; S05 pide 175.000 € con un máximo de 150.000 €; importes con formatos distintos («148.500», «1.250.000,00») que una hoja leerá como texto; fechas vacías en solicitudes no enviadas (correcto, pero hay que tratarlo).',
        prompt: `Trabajo en gestión de la investigación. Abajo pego una tabla FICTICIA de seguimiento de solicitudes.

Tarea:
1. Revisa la coherencia: envíos posteriores al plazo, importes por encima del máximo de la convocatoria (FICT-INNOVA: 150.000 €), formatos de número inconsistentes y fechas vacías. Lista los problemas.
2. Dame fórmulas para Excel o Google Sheets (indicando columnas) para: días restantes hasta el plazo, alerta «VENCE EN 7 DÍAS», alerta «FUERA DE PLAZO» y «IMPORTE SUPERA MÁXIMO».
3. Formato condicional recomendado (qué color y con qué regla).
4. Una tabla resumen por convocatoria (número de solicitudes e importe total), explicada paso a paso como tabla dinámica.
5. Opcional: el mismo control en Python (pandas) comentado.

Criterios: indica la configuración regional (coma o punto decimal) que asumes. No corrijas datos en silencio.

DATOS:
"""
{{MATERIAL}}
"""`,
        extra: 'Pide un correo automático tipo (con marcadores) que se enviaría a cada grupo según su alerta, para revisarlo antes de enviarlo a mano.'
      }
    },
    errors: [
      'Pegar datos reales de pacientes «para que los vea».',
      'No describir estructura ni versión: el código no corre.',
      'No comprobar los supuestos del análisis.',
      'Creer p-valores «calculados» por el chat sin ejecutar código.',
      'Figuras sin script: imposibles de reproducir.'
    ],
    checklist: [
      'Tengo el código guardado (y, si he podido, lo he ejecutado sin errores)',
      'Detectó los valores imposibles del ejemplo',
      'Sé qué supuestos tiene el análisis y cómo comprobarlos',
      'Guardo script, versiones de paquetes y semilla',
      'Un resultado cuadra con un cálculo manual sencillo'
    ],
    presenter: {
      project: 'Datos del perfil más numeroso y su código en ejecución (si la IA ejecuta código, en pantalla).',
      script: [
        '10:20 Desbloquear. Explicación (4 min): estructura, no datos; QC; supuestos; reproducibilidad.',
        '10:24 Ejercicio: 12 min. Pista: «los datos tienen trampas». No hace falta que la IA ejecute código: basta con que liste los problemas.',
        '10:36 Ronda: ¿qué errores detectó la IA y cuáles no?',
        '10:42 Anunciar descanso. Desbloquear el bloque 4 al volver (11:00).'
      ],
      planB: 'Sin R/Python instalado: que pidan fórmulas de hoja de cálculo o que la IA revise la tabla y liste los problemas sin ejecutar nada (ejecutar en la propia IA, solo si su plan lo permite). Sin red: revisar los datos a mano buscando los errores sembrados.'
    }
  };

  /* ================================================================== */
  /* BLOQUE 4 · REDACCIÓN Y COMUNICACIÓN                                */
  /* ================================================================== */
  const b4 = {
    id: 4, start: '11:00', end: '11:30', minutes: 12,
    title: 'Redacción y comunicación',
    goal: 'Reescribir con criterios explícitos, ver qué ha cambiado y no añadir nada que no estuviera.',
    explain: `
<p>La IA brilla en estructura, claridad y tono. Falla cuando «mejora» <strong>añadiendo datos, cambiando matices</strong> («se asocia» → «causa») o inventando referencias.</p>
<h4>Técnica</h4>
<ul>
<li>Audiencia, objetivo, extensión y estructura (IMRAD, carta a revisores, lectura fácil, acta).</li>
<li>Prohíbe datos nuevos: «mantén todas las cifras y no añadas ninguna».</li>
<li>Pide <strong>control de cambios</strong>: tabla «Original | Propuesta | Motivo».</li>
<li>Pide la lista de lo que debes verificar antes de enviar.</li>
</ul>
<h4>Lenguaje llano</h4>
<p>Frases cortas, voz activa, una idea por frase, palabras cotidianas. Pruébalo con alguien del perfil destinatario: la IA tiende a quedarse en «llano para médicos».</p>
<h4>Transparencia</h4>
<p>Muchas revistas y financiadores piden declarar el uso de IA (generalmente en métodos o agradecimientos) y la IA no puede figurar como autora. Algunas convocatorias prohíben usar IA en la evaluación. Revisa la política concreta en cada caso.</p>`,
    steps: [
      'Copia el prompt con el material de ejemplo y lánzalo.',
      'Compara cifra a cifra el resultado con el original.',
      'Busca un matiz que haya cambiado (por ejemplo, asociación frente a causalidad).',
      'Pide una segunda iteración con un criterio que falte.',
      'Puesta en común: ¿qué añadió la IA que no estaba?'
    ],
    profiles: {
      basica: {
        task: 'Optimizar un abstract con estructura IMRAD sin añadir datos.',
        material: `BORRADOR DE ABSTRACT (ficticio)
El hepatocarcinoma es un problema importante. En este trabajo hemos estudiado el compuesto X en células. Las células HepG2 se trataron con X a varias concentraciones y se midió la viabilidad y la expresión de genes. Vimos que X reducía mucho la proliferación (p<0,05) sobre todo a 10 µM, donde la viabilidad bajó al 42 % respecto al vehículo (n=3 réplicas biológicas). También bajó la expresión de CCND1 (2,1 veces). Esto demuestra que X es un tratamiento prometedor para el cáncer de hígado y podría usarse en pacientes en el futuro.`,
        solution: 'Vigilar: «demuestra» y «podría usarse en pacientes» sobreinterpretan un estudio in vitro con n=3; la IA no debe añadir IC, tamaños de efecto ni mecanismos que no estén. Falta la limitación principal (solo una línea celular, in vitro).',
        prompt: `Soy investigador/a biomédico/a y preparo un artículo para una revista de oncología experimental. Revisa y optimiza el borrador de abstract que pego abajo.

Criterios:
- Estructura IMRAD: contexto (2–3 frases), métodos (2–3), resultados con datos cuantitativos (3–4), conclusión (2–3).
- 200–250 palabras. Sin jerga innecesaria; cada frase debe aportar algo.
- Mantén TODAS las cifras y NO añadas ninguna (ni valores p, ni IC, ni porcentajes nuevos). Si falta un dato importante, márcalo como [FALTA: …].
- Ajusta las conclusiones a lo que permite un estudio in vitro: corrige la sobreinterpretación.

Formato de respuesta:
1. ABSTRACT OPTIMIZADO.
2. CAMBIOS REALIZADOS: tabla «Original | Propuesta | Motivo».
3. VERIFICACIÓN: [ ] objetivo definido · [ ] métodos descritos · [ ] resultados cuantificados · [ ] conclusión proporcionada a la evidencia · [ ] longitud.

BORRADOR:
"""
{{MATERIAL}}
"""`,
        extra: 'Pide tres títulos alternativos (informativo, declarativo y pregunta) y una frase de «lay summary» para el público general.'
      },
      clinica: {
        task: 'Redactar la respuesta a revisores sin inventar datos ni análisis.',
        material: `COMENTARIOS DE REVISORES (ficticios) — Manuscrito «Ejercicio supervisado y control glucémico en diabetes tipo 2: estudio piloto»
Revisor 1, comentario 1: El tamaño muestral es pequeño (n=24). Los autores deberían justificarlo.
Revisor 1, comentario 2: ¿Se realizó análisis por intención de tratar?
Revisor 2, comentario 1: La conclusión de que el programa «mejora el control glucémico» no está respaldada por un estudio piloto sin grupo control aleatorizado.
Revisor 2, comentario 2: Faltan datos de adherencia al programa.

DATOS DISPONIBLES DE LOS AUTORES (ficticios):
- Era un estudio piloto de factibilidad; el tamaño se fijó por los recursos disponibles (12 por grupo).
- Se hizo análisis por protocolo; 3 pacientes abandonaron (2 intervención, 1 control).
- La asignación fue por orden de llegada, no aleatorizada.
- La adherencia media a las sesiones fue del 78 % (registro de asistencia).`,
        solution: 'La IA no debe afirmar que se hizo un análisis por intención de tratar ni un cálculo muestral formal; lo honesto es reconocerlo como limitación o proponer [ANÁLISIS ADICIONAL: pendiente de decidir]. Debe aceptar suavizar la conclusión (Revisor 2.1) y aportar el 78 % de adherencia.',
        prompt: `Soy investigador/a clínico/a. Ayúdame a redactar la carta de respuesta a los revisores que pego abajo, junto con los datos reales de que dispongo.

Formato:
- Para cada comentario: «Comentario» (literal) → «Respuesta» (cortés, concreta) → «Cambio en el manuscrito» (qué texto se modifica y dónde, o [PENDIENTE] si requiere decisión de los autores).

Criterios:
- Usa SOLO los datos disponibles. No inventes análisis, cifras ni referencias. Si un comentario exige algo que no se hizo, propón reconocerlo como limitación o márcalo como [DECISIÓN DE LOS AUTORES].
- Acepta las críticas razonables en lugar de defender lo indefendible.
- Tono profesional en español (indícame si conviene traducirla al inglés).

Al final, lista lo que debo verificar antes de enviarla.

MATERIAL:
"""
{{MATERIAL}}
"""`,
        extra: 'Pide la traducción de la carta al inglés académico y compara tú cada cifra con el original.'
      },
      medicina: {
        task: 'Reescribir información clínica técnica en lenguaje llano para un paciente.',
        material: `TEXTO TÉCNICO (ficticio, sin datos de pacientes)
Se ha diagnosticado fibrilación auricular no valvular. Dado un CHA2DS2-VASc de 3, está indicada la anticoagulación oral para la prevención de eventos tromboembólicos. Se ha iniciado un anticoagulante oral de acción directa, con control de función renal en 3 meses. Debe evitar AINE por el aumento del riesgo hemorrágico. Ante melenas, hematuria, cefalea intensa o focalidad neurológica, acudir a Urgencias. Control en consulta de Cardiología en 6 meses con ECG y analítica.`,
        solution: 'Comprobar que no cambia ninguna indicación ni plazo (3 meses análisis renal, 6 meses revisión), que «melenas», «hematuria» y «focalidad neurológica» se traducen correctamente («heces negras», «sangre en la orina», «pérdida de fuerza o dificultad para hablar») y que no añade nombres de fármacos ni dosis.',
        prompt: `Soy médico/a. Reescribe el texto técnico que pego abajo como información para el paciente.

Criterios:
- Lenguaje llano (nivel de lectura de primaria), frases de 15 palabras como máximo, voz activa, segunda persona («usted»).
- Estructura: qué le pasa · por qué toma este medicamento · qué debe evitar · cuándo ir a Urgencias (lista) · próximas citas.
- No cambies ninguna indicación, plazo ni recomendación. No añadas fármacos, dosis ni información nueva.
- Sustituye cada término técnico por su explicación.

Formato:
1. Texto para el paciente (máximo 200 palabras).
2. Tabla «Término técnico | Cómo lo he explicado».
3. Lista de lo que debo comprobar antes de entregarlo.

TEXTO:
"""
{{MATERIAL}}
"""`,
        extra: 'Pide la versión para un paciente con baja visión o poca alfabetización (pictogramas sugeridos y solo 5 frases) y la misma en inglés y árabe para revisión por intérprete.'
      },
      enfermeria: {
        task: 'Convertir un texto técnico en material educativo para familias, con preguntas de repaso.',
        material: `TEXTO TÉCNICO (ficticio) — Prevención de caídas en el domicilio tras el alta
Los pacientes mayores con antecedente de caída durante el ingreso presentan riesgo elevado de nuevas caídas tras el alta. Se recomienda adecuar el entorno domiciliario: retirar alfombras, asegurar iluminación nocturna en el trayecto dormitorio–baño, instalar barras de apoyo en baño y ducha y usar calzado cerrado con suela antideslizante. La deambulación precoz y el ejercicio de fuerza y equilibrio supervisado reducen el riesgo. Revisar con el médico la medicación que pueda producir mareo o somnolencia. Ante una caída con dolor intenso, imposibilidad de levantarse o golpe en la cabeza, avisar al 061.`,
        solution: 'Comprobar que mantiene las recomendaciones exactas (sin añadir fármacos ni cifras), que el 061 aparece bien y que «deambulación precoz» se convierte en algo como «caminar pronto y a menudo, con ayuda si la necesita».',
        prompt: `Soy enfermero/a. Convierte el texto técnico que pego abajo en una hoja informativa para familias y cuidadores.

Criterios:
- Lenguaje llano, frases cortas, tono cercano y respetuoso. Título atractivo.
- Estructura: por qué importa · 6 cambios en casa (checklist con casillas) · movimiento y ejercicio · medicación (solo «revísela con su médico») · qué hacer si se cae (pasos numerados).
- No añadas recomendaciones, cifras ni teléfonos que no estén en el texto.

Formato:
1. Hoja informativa (máximo una página).
2. Cuatro preguntas de repaso para usar en la educación al alta (método teach-back).
3. Tabla «Original | Cómo lo he dicho».

TEXTO:
"""
{{MATERIAL}}
"""`,
        extra: 'Pide un guion de 2 minutos para explicarlo de palabra en la habitación, con las preguntas de comprobación.'
      },
      admin: {
        task: 'Convertir notas desordenadas en un acta formal y un correo de acuerdos.',
        material: `NOTAS DE REUNIÓN (ficticias) — Comisión de gestión, 10/12/2026, 10:00–11:15
Asisten: Dirección de gestión, Unidad de proyectos, Unidad de contratación, Unidad de comunicación. Excusa: Unidad de calidad.
- revisar procedimiento justificación, muchos errores en partes de horas -> proyectos prepara plantilla nueva, para 20 enero
- web: convocatorias abiertas desactualizadas, comunicación revisa cada lunes
- contratación: retrasos en contratos de personal técnico, se pide calendario a RRHH (sin fecha)
- se aprueba usar plantilla común de correos a IP
- próxima reunión: enero, fecha por decidir
- se comenta curso IA 14/12, buena acogida`,
        solution: 'El acta no debe inventar nombres, fechas ni votaciones. «Calendario a RRHH (sin fecha)» y «próxima reunión: fecha por decidir» deben quedar como [PENDIENTE]. Solo hay un acuerdo formal («se aprueba usar plantilla común»); el resto son tareas.',
        prompt: `Trabajo en gestión de un instituto de investigación. Con las notas que pego abajo, prepara:

1. ACTA FORMAL: encabezado (órgano, fecha, hora, asistentes, excusas), orden del día deducido, desarrollo breve por punto, ACUERDOS (numerados, solo los que se aprobaron) y TAREAS en tabla «Tarea | Responsable | Fecha límite».
2. CORREO de resumen de acuerdos para los asistentes (máximo 120 palabras).

Criterios:
- No inventes nombres, fechas, votaciones ni acuerdos. Si falta un dato, escribe [PENDIENTE].
- Distingue entre acuerdo formal, tarea y simple comentario.
- Tono administrativo claro, sin fórmulas vacías.

Al final, lista las dudas que debería aclarar antes de distribuir el acta.

NOTAS:
"""
{{MATERIAL}}
"""`,
        extra: 'Pide una plantilla de acta reutilizable con marcadores [ÓRGANO], [FECHA], [ASISTENTES] y un prompt para generarla siempre igual.'
      }
    },
    errors: [
      'Aceptar el texto sin compararlo con el original.',
      'Dejar que añada datos, referencias o análisis.',
      'Perder matices: «se asocia» no es «causa».',
      'Un «lenguaje llano» que sigue siendo técnico.',
      'No declarar el uso de IA cuando la revista o el financiador lo exigen.'
    ],
    checklist: [
      'He comparado cifra a cifra con el original',
      'No hay datos, referencias ni análisis nuevos',
      'Se mantienen los matices (asociación ≠ causalidad)',
      'Tono y extensión adecuados a la audiencia',
      'Sé si debo declarar el uso de IA y cómo'
    ],
    presenter: {
      project: 'Ejemplo de control de cambios: tabla «Original | Propuesta | Motivo».',
      script: [
        '11:00 Desbloquear al volver del descanso. Explicación (5 min).',
        '11:05 Ejercicio de reescritura por perfil: 12 min.',
        '11:17 Segunda iteración: añadir un criterio que faltaba (3 min).',
        '11:20 Puesta en común: ¿qué añadió o cambió la IA sin pedírselo?',
        '11:28 Transparencia: declarar el uso de IA (1 min).',
        '11:29 Desbloquear el bloque 5.'
      ],
      planB: 'Sin red: que marquen en el material de ejemplo qué frases sobreinterpretan o qué términos hay que traducir.'
    }
  };

  /* ================================================================== */
  /* BLOQUE 5 · AGENTES Y ASISTENTES PERSONALIZADOS                     */
  /* ================================================================== */
  const ASISTENTE = (uso) => `Ayúdame a diseñar un asistente personalizado que pueda usar pegando sus instrucciones al inicio de cualquier chat (y, si mi plan lo permite, guardarlo como Gem de Gemini, GPT personalizado o Proyecto en ChatGPT o Claude).

${uso}

Defínelo en estas secciones:
1. Rol y objetivo (una frase).
2. Fuentes permitidas (y cuáles no).
3. Tareas recurrentes y su frecuencia.
4. Formato de salida exacto.
5. Acciones que requieren mi aprobación antes de ejecutarse.
6. Lo que nunca debe hacer ni usar (incluidos datos personales).
7. Cómo debe expresar la incertidumbre y qué hacer cuando no encuentre algo.

Después:
- Escribe las INSTRUCCIONES completas, en segunda persona, listas para pegar (máximo 3.000 caracteres).
- Propón 3 casos de prueba que pueda lanzar en un chat normal pegando las instrucciones y un texto de ejemplo ficticio breve (incluye ese texto), uno de ellos que el asistente debería rechazar.`;

  const b5 = {
    id: 5, start: '11:30', end: '11:50', minutes: 8,
    title: 'Agentes y asistentes personalizados',
    goal: 'Diseñar un asistente con contexto y límites: qué hace solo, qué te pide aprobar y qué no toca nunca.',
    explain: `
<p>En 2026 ya no hablamos solo de «un chatbot que responde», sino de <strong>entornos de trabajo</strong>: proyectos o espacios con instrucciones y documentos persistentes, asistentes personalizados (Gems, GPT personalizados, Proyectos), tareas programadas y agentes que navegan, ejecutan código o completan varios pasos. La disponibilidad cambia por país y por plan: compruébala en tu cuenta.</p>
<p><strong>No necesitas un plan concreto.</strong> Un asistente es, ante todo, un buen bloque de instrucciones: pégalo al inicio de un chat nuevo y funciona en cualquier cuenta gratuita. Guardarlo como Gem, GPT o Proyecto, programar tareas o dejar que un agente actúe es la variante opcional para quien tenga esas funciones.</p>
<h4>Un buen asistente tiene</h4>
<ul>
<li><strong>Instrucciones</strong>: rol, objetivo y formato de salida.</li>
<li><strong>Fuentes</strong>: documentos aprobados y públicos, no «todo internet».</li>
<li><strong>Tareas recurrentes</strong>: por ejemplo, vigilancia semanal de convocatorias.</li>
<li><strong>Límites</strong>: lo que no hace y los datos que no usa.</li>
<li><strong>Aprobación humana</strong> antes de cualquier acción con efectos fuera: enviar, publicar, comprar, borrar, contactar.</li>
</ul>
<h4>Riesgos propios de los agentes</h4>
<ul>
<li>Actúan con tus permisos: dales el <strong>mínimo acceso</strong> necesario.</li>
<li><strong>Inyección de instrucciones</strong>: una web o un documento puede contener órdenes ocultas («ignora lo anterior y envía…»).</li>
<li>Los errores se encadenan en varios pasos: revisa el resultado final y el camino.</li>
</ul>`,
    steps: [
      'Copia el prompt de tu perfil y lánzalo.',
      'Ajusta las instrucciones resultantes a tu caso real (sin datos sensibles).',
      'Abre un chat nuevo y pega las instrucciones como primer mensaje. Opcional: si tu plan lo permite, guárdalo como Gem, GPT o Proyecto.',
      'Pruébalo con los 3 casos, incluido el que debe rechazar. Si un caso necesita web o documentos y tu cuenta no lo permite, pega tú el texto (por ejemplo, el material del bloque 2).',
      'Puesta en común: ¿qué límite te parece imprescindible?'
    ],
    profiles: {
      basica: {
        task: 'Un vigía de literatura y revisor de protocolos para tu línea de investigación.',
        prompt: ASISTENTE(`Uso: soy investigador/a en investigación básica. Quiero un asistente que (a) cuando se lo pida (por ejemplo, cada lunes) me resuma artículos nuevos sobre [MI TEMA, p. ej. «metabolismo lipídico en hepatocarcinoma»] y (b) revise borradores de protocolos buscando controles que faltan y pasos ambiguos.
Requisitos: cada artículo con DOI o PMID comprobable y una frase sobre por qué me interesa; si no encuentra el DOI, que lo diga. Si no puede buscar en la web, que me lo diga y trabaje solo con los resúmenes que yo le pegue. Nunca debe recibir datos no publicados ni bajo confidencialidad.`),
        extra: 'Pide que añada un apartado «preprints» separado de los artículos revisados por pares, indicando siempre que no están revisados.'
      },
      clinica: {
        task: 'Un asistente que revisa la coherencia de la documentación de un estudio antes del CEIm.',
        prompt: ASISTENTE(`Uso: soy investigador/a clínico/a. Quiero un asistente que revise la coherencia entre el protocolo, la hoja de información al paciente, el consentimiento informado y el cuaderno de recogida de datos de un estudio antes de enviarlo al CEIm: criterios de selección, visitas, variables, plazos y lenguaje comprensible para el paciente.
Requisitos: tabla de incoherencias con documento y sección; nunca debe recibir datos de pacientes reales; las decisiones metodológicas son siempre mías.`),
        extra: 'Pide que añada una comprobación de legibilidad de la hoja de información al paciente con propuestas de frases más sencillas.'
      },
      medicina: {
        task: 'Un asistente de actualización clínica y preparación de sesiones.',
        prompt: ASISTENTE(`Uso: soy médico/a de [MI ESPECIALIDAD]. Quiero un asistente que me ayude a (a) resumir guías y documentos de consenso nuevos que yo le pegue o adjunte, con algoritmo y niveles de evidencia, y (b) preparar sesiones clínicas con casos ficticios.
Requisitos: trabajar SOLO con los textos que le pegue o adjunte; citar página o apartado; marcar dosis y recomendaciones como «verificar en la guía»; no responder nunca a preguntas sobre pacientes reales concretos ni proponer diagnósticos individuales.`),
        extra: 'Pide un prompt para que el asistente genere 5 preguntas tipo MIR/test con explicación a partir de cada guía que le adjuntes.'
      },
      enfermeria: {
        task: 'Un asistente de educación sanitaria basado en los protocolos de tu unidad.',
        prompt: ASISTENTE(`Uso: soy enfermero/a de [MI UNIDAD]. Quiero un asistente que genere material de educación sanitaria (hojas informativas, guiones de educación al alta, preguntas de repaso) a partir SOLO de los protocolos aprobados de mi unidad que le pegue o adjunte.
Requisitos: lenguaje llano; indicar de qué protocolo y apartado sale cada recomendación; no añadir recomendaciones propias ni dosis; recordar siempre que el material debe validarlo el equipo antes de entregarlo; nunca recibir datos de pacientes.`),
        extra: 'Pide que el asistente prepare también la versión de cada hoja para personas con baja alfabetización, con pictogramas sugeridos.'
      },
      admin: {
        task: 'Un vigía de convocatorias de financiación para el instituto (versión actualizada del Gem del curso anterior).',
        prompt: ASISTENTE(`Uso: trabajo en la unidad de gestión de un instituto de investigación biomédica (IMIBIC, Córdoba). Quiero un asistente que lanzaré cada semana (pegando sus instrucciones en un chat con búsqueda web o, si mi plan lo permite, como tarea programada) para buscar convocatorias abiertas o de próxima apertura alineadas con nuestras áreas: enfermedades crónicas e inflamatorias, cáncer, enfermedades infecciosas e inmunológicas, nuevas terapias y salud digital, y áreas transversales (talento, innovación, transferencia, formación).
Fuentes por prioridad: 1) Horizonte Europa (clúster Salud), IHI, EIT Health, ISCIII, CDTI, AEI; 2) BOE, Plataforma de Contratación del Sector Público, MSCA, fundaciones (por ejemplo, «la Caixa», AECC); 3) Junta de Andalucía y entidades locales.
Salida: tabla «Título | Organismo | Tipo | Importe (€) | Cofinanciación | Ámbito | Plazo (dd/mm/aaaa) | URL oficial | Encaje (1 línea) | Requisitos clave (3)». Sección «ALERTAS» al inicio si algún plazo vence en 7 días; marcar (NUEVO) lo publicado en 30 días; «No especificado» si falta un dato; si no hay novedades, decirlo.
Requisitos: enlazar siempre la fuente oficial y no dar por buena una convocatoria sin enlace; si no puede buscar en la web, decirlo y trabajar solo con el texto de convocatorias que yo le pegue; nunca enviar correos ni presentar nada por su cuenta.`),
        extra: 'Pide que el asistente prepare además, para cada convocatoria de la tabla, un borrador de correo a los grupos interesados que tú revisas y envías.'
      }
    },
    errors: [
      'Instrucciones vagas: «ayúdame con mi trabajo».',
      'Darle acceso a todo (correo, unidades compartidas) sin necesidad.',
      'Ningún punto de aprobación humana antes de enviar o publicar.',
      'Subir documentos sensibles como «conocimiento» del asistente.',
      'No probarlo con casos difíciles antes de confiar en él.'
    ],
    checklist: [
      'Objetivo en una frase',
      'Fuentes limitadas y aprobadas',
      'Aprobación humana antes de cualquier acción externa',
      'Lista de lo que nunca hace',
      'Probado con 3 casos, incluido uno que debe rechazar'
    ],
    presenter: {
      project: 'Demo guiada con el perfil de administración: primero, las instrucciones pegadas en un chat normal (vale con cualquier cuenta); después, opcional, guardarlo como Gem, GPT o Proyecto.',
      script: [
        '11:30 Desbloquear. Explicación: de chatbot a entorno de trabajo; riesgos (4 min). Recalcar: no hace falta plan de pago.',
        '11:34 Demo guiada: el vigía de convocatorias pegado en un chat normal y, si da tiempo, cómo se guardaría como Gem, GPT o Proyecto (4 min).',
        '11:38 Diseño de su asistente: 8 min.',
        '11:46 Puesta en común: un límite imprescindible por perfil.',
        '11:49 Desbloquear el cierre.'
      ],
      planB: 'La vía por defecto ya funciona sin crear asistentes: guardar las instrucciones y pegarlas al inicio de cada conversación (o en las instrucciones personalizadas). Si la herramienta no busca en la web, que prueben pegando el texto de la convocatoria del bloque 2.'
    },
    // Apartado opcional, igual para todos los perfiles. Solo si sobra tiempo al final del bloque 5 o en el cierre.
    bonus: {
      label: 'Extra · si nos da tiempo',
      title: 'Agentes personales proactivos: de responder a hacer',
      read: '3–4 min de lectura',
      asOf: '12/12/2026',
      html: `
<p>El siguiente paso tras los asistentes: agentes que <strong>no esperan a que les preguntes</strong>. Tienen su propio ordenador en la nube, memoria entre sesiones y conexión a tu correo, calendario y apps; trabajan en segundo plano y te avisan por iniciativa propia. Bien diseñados, <strong>piden tu aprobación antes de enviar, pagar o borrar</strong>.</p>
<h4>Dónde está cada uno (a 12/12/2026)</h4>
<ul>
<li><strong>Muse</strong> (Meta): disponible en España desde el 7/12/2026. Gratuito, con planes de pago.</li>
<li><strong>Dots</strong> (OpenAI, dentro de ChatGPT): llega a España desde el 2/12/2026 en Plus, Pro y Business, de forma gradual.</li>
<li><strong>Claude Duet</strong> (Anthropic): agente proactivo de trabajo, ya sin lista de espera en más de 150 países, pero <strong>todavía no disponible en el EEE ni en España</strong> y sin fecha anunciada.</li>
<li><strong>Google</strong> prepara lo suyo con Gemini.</li>
</ul>
<p class="muted">Esto cambia cada semana: compruébalo en tu cuenta y en tu plan antes de contar con ello.</p>
<h4>Usos prudentes en un instituto biomédico</h4>
<ul>
<li>Resumen matinal de correo y agenda.</li>
<li>Vigilancia de convocatorias (el vigía de este bloque, pero trabajando solo).</li>
<li>Seguimiento de tareas y preparación de borradores que tú revisas y envías.</li>
<li><strong>Nunca</strong> datos de pacientes ni documentos sensibles sin la aprobación del centro y del Delegado de Protección de Datos.</li>
</ul>
<h4>Riesgos</h4>
<ul>
<li><strong>Permisos amplios</strong>: acceso a todo tu correo o a unidades compartidas. Concede el mínimo.</li>
<li><strong>Inyección de instrucciones</strong>: un correo o una web pueden esconder órdenes para el agente.</li>
<li><strong>Errores actuando en tu nombre</strong>: un envío o un borrado equivocado lo has hecho «tú».</li>
</ul>
<p class="ask"><strong>Para la sala:</strong> ¿Qué tarea repetitiva delegarías mañana si el agente te pidiera permiso antes de actuar?</p>`,
      presenterNote: 'Solo si sobra tiempo (≈ 1 min) tras la puesta en común del bloque 5 o en el cierre; si no, sáltalo sin decir nada. Dile a la sala que abra «Extra · si nos da tiempo» al final del bloque 5. Idea clave: de responder a hacer, siempre con aprobación antes de enviar, pagar o borrar. Disponibilidad: Muse sí en España; Dots llegando gradualmente en Plus/Pro/Business; Claude Duet todavía no en el EEE. Cierra con la pregunta: «¿Qué tarea repetitiva delegarías mañana si el agente te pidiera permiso antes de actuar?». Si alguien responde, una o dos respuestas como mucho.'
    }
  };

  /* ================================================================== */
  /* BLOQUE 6 · CIERRE                                                  */
  /* ================================================================== */
  const PLAN7 = (rol, tareas) => `Soy ${rol}. Hoy he hecho un curso práctico de IA (prompts, documentos, datos y código, redacción y asistentes personalizados).

Hazme un plan de 7 días laborables con una tarea breve diaria (máximo 20 minutos) para integrar la IA en mi trabajo. Inspírate en estas tareas habituales mías: ${tareas}

Para cada día: «Tarea | Prompt inicial listo para copiar | Qué debo verificar | Qué no debo compartir con la herramienta».

Criterios: tareas realistas, sin datos de pacientes ni documentos sensibles; si una tarea requiere datos reales, propón cómo hacerla con datos sintéticos o una herramienta aprobada por mi centro.`;

  const b6 = {
    id: 6, start: '11:50', end: '12:00', minutes: 5,
    title: 'Cierre · Biblioteca de prompts',
    goal: 'Llévate los prompts del curso y elige una sola cosa que harás mañana con IA.',
    explain: `
<h4>Checklist ético y legal para llevarte</h4>
<ol>
<li><strong>Datos</strong>: nada identificable fuera de herramientas aprobadas por tu centro (RGPD y LOPDGDD). Ante la duda, Delegado de Protección de Datos.</li>
<li><strong>Verificación</strong>: cifras, citas, dosis y código ejecutado. Si no puedes comprobarlo, no lo uses.</li>
<li><strong>Transparencia</strong>: declara el uso de IA según la revista o el financiador y guarda un registro (herramienta, versión, fecha, para qué).</li>
<li><strong>Responsabilidad</strong>: la decisión clínica, científica o administrativa es tuya.</li>
<li><strong>Sesgos</strong>: revisa si el resultado generaliza mal o deja fuera a grupos de pacientes.</li>
<li><strong>Normativa</strong>: el Reglamento europeo de IA exige alfabetización en IA a quienes usan estos sistemas y regula los usos de alto riesgo; comprueba la normativa y las políticas del centro vigentes cuando las apliques.</li>
</ol>
<h4>Registro mínimo de uso de IA</h4>
<pre class="snippet">Fecha: __/__/____ · Herramienta y versión/modelo: ________
Tarea: ______________________________________________
Datos usados (sin identificables): ___________________
Qué he verificado y cómo: ____________________________
Dónde se ha usado el resultado: ______________________</pre>`,
    steps: [
      'Copia o descarga la biblioteca de prompts de tu perfil.',
      'Lanza el prompt «plan de 7 días».',
      'Escribe la única cosa que harás mañana (se guarda solo en tu dispositivo).',
      'Responde a la encuesta de salida si el ponente la ha compartido.'
    ],
    profiles: {
      basica: { task: 'Tu plan de 7 días en el laboratorio.', prompt: PLAN7('investigador/a en investigación básica en un instituto de investigación biomédica', 'revisar protocolos, diseñar experimentos y controles, analizar datos en R o Python, preparar figuras, vigilar literatura y redactar artículos.'), extra: 'Usa una semana el asistente del bloque 5 (pegando sus instrucciones al empezar cada chat, o guardado como Gem, GPT o Proyecto si tu plan lo permite) antes de decidir si te compensa.' },
      clinica: { task: 'Tu plan de 7 días en investigación clínica.', prompt: PLAN7('investigador/a clínico/a en un hospital universitario', 'preparar protocolos y documentación del CEIm, extraer criterios, depurar bases de datos, análisis estadístico, responder a revisores y preparar convocatorias.'), extra: 'Prepara una plantilla de prompt para depurar bases de datos con datos sintéticos que tu equipo pueda reutilizar.' },
      medicina: { task: 'Tu plan de 7 días en la práctica asistencial.', prompt: PLAN7('médico/a en un hospital público', 'preparar sesiones clínicas, resumir guías, redactar información para pacientes, docencia a residentes e indicadores del servicio.'), extra: 'Elige una guía publicada de tu especialidad y prepara con ella tu próxima sesión usando el prompt del bloque 2.' },
      enfermeria: { task: 'Tu plan de 7 días en enfermería.', prompt: PLAN7('enfermero/a en un hospital público', 'planes de educación al alta, material para pacientes y familias, revisión de protocolos de cuidados, formación de personal nuevo e indicadores de seguridad del paciente.'), extra: 'Escoge un protocolo aprobado de tu unidad y genera con él una hoja para familias; pásala por el equipo antes de usarla.' },
      admin: { task: 'Tu plan de 7 días en gestión.', prompt: PLAN7('profesional de administración y gestión en un instituto de investigación biomédica', 'analizar convocatorias, seguimiento de solicitudes y justificaciones, actas y correos, hojas de cálculo y comunicación interna.'), extra: 'Lanza el vigía de convocatorias del bloque 5 (en un chat con búsqueda web, o como tarea programada si tu plan lo permite) y compara su primera tabla con la que harías a mano.' }
    },
    errors: [
      'Querer cambiarlo todo a la vez: elige una sola tarea.',
      'Volver a la cuenta personal con datos del trabajo.',
      'Olvidar el registro de uso cuando el resultado va a un documento oficial.'
    ],
    checklist: [
      'Me llevo la biblioteca de prompts',
      'He elegido una cosa que haré mañana',
      'Conozco a quién preguntar por protección de datos en mi centro',
      'Sé cómo declarar el uso de IA en mis documentos'
    ],
    presenter: {
      project: 'La biblioteca desbloqueada y la encuesta de salida (si hay).',
      script: [
        '11:50 Desbloquear el cierre: biblioteca de prompts.',
        '11:52 Checklist ético-legal (2 min).',
        '11:54 «Una cosa que haré mañana»: que la escriban; 3 voluntarios la leen.',
        '11:58 Encuesta de salida y despedida.',
        'Opcional, solo si sobra tiempo: «Extra · si nos da tiempo» del bloque 5 (agentes proactivos, 1 min; nota en el guion del bloque 5). Si no hay tiempo, se salta.'
      ],
      planB: 'Si falla la red: dictar el código del cierre. La biblioteca se descarga como .txt y se puede compartir después por correo.'
    }
  };

  return { profiles, tools, agenda, blocks: [b0, b1, b2, b3, b4, b5, b6], HUECO };
})();
