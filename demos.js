/*
 * Demos en vivo del ponente (solo se usan en presentador.html).
 * Cada paso es lo que se copia y pega en pantalla, con qué decir y qué señalar.
 *
 * prompt puede ser:
 *   - un texto literal;
 *   - { from: 'prompt' }   → prompt del perfil elegido (con su material de ejemplo si lo tiene);
 *   - { from: 'bad' }      → prompt «flojo» del perfil (bloque 1);
 *   - { from: 'iterate', i: 0 } → iteración propuesta para el perfil (bloque 1);
 *   - { from: 'trap' }     → pregunta trampa del perfil (bloque 2).
 * look puede ser texto o { from: 'solution' | 'trapAnswer' }.
 */
window.DEMOS = {
  0: {
    when: '9:11 · 3 min',
    profile: 'clinica',
    intro: 'Demo relámpago: la IA te ayuda a decidir qué NO pegarle. Usa un chat nuevo en la IA que vayas a proyectar.',
    steps: [
      {
        label: '1 · Pide tu checklist',
        say: '«Antes de pegar nada en una IA, le pido que me ayude a revisar lo que voy a pegar. Fijaos en que le digo quién soy y qué manejo.»',
        prompt: { from: 'prompt' },
        look: 'Que la tabla distinga entre datos que se eliminan, se generalizan o directamente no van a una IA generalista.'
      },
      {
        label: '2 · Aplícala a un texto ficticio',
        say: '«Ahora le paso un texto inventado con trampas. Es ficticio: con un texto real NO haríamos esto.»',
        prompt: 'Aplica tu checklist a este texto FICTICIO. Marca cada dato que no debería pegar en una IA generalista, di por qué y propón cómo dejarlo (eliminar, generalizar o sustituir por un marcador como [NOMBRE]).\n\n{{MATERIAL}}',
        look: { from: 'solution' }
      }
    ]
  },

  1: {
    when: '9:20 demo · 9:33 iteraciones',
    profile: 'clinica',
    intro: 'Dos conversaciones nuevas, una al lado de la otra si puedes. Primero el prompt flojo, luego el bueno, y después iteras sobre el bueno sin empezar de cero.',
    steps: [
      {
        label: '1 · Prompt flojo (conversación A)',
        say: '«Esto es lo que escribimos casi todos la primera vez.»',
        prompt: { from: 'bad' },
        look: 'Respuesta genérica, de manual. No sabe quién eres, para qué es ni en qué formato lo quieres.'
      },
      {
        label: '2 · Prompt bueno (conversación B)',
        say: '«Mismo tema, pero con contexto, tarea, formato y criterios. Fijaos en la última línea: le pido que me pregunte si le falta algo.»',
        prompt: { from: 'prompt' },
        look: 'Señala en pantalla cada parte de la anatomía: contexto, tarea, formato y criterios. Compara: tabla frente a texto suelto, [VERIFICAR] frente a datos dados por buenos.'
      },
      {
        label: '3 · Iteración guiada 1 (en la conversación B)',
        say: '«No empiezo de cero: corrijo sobre lo que ya tengo.»',
        prompt: { from: 'iterate', i: 0 },
        look: 'La IA mantiene el contexto anterior: no hay que repetirle nada.'
      },
      {
        label: '4 · Iteración guiada 2',
        say: '«Ahora le pido que se lleve la contraria. Por defecto tiende a darnos la razón.»',
        prompt: { from: 'iterate', i: 1 }
      },
      {
        label: '5 · Autocrítica (si da tiempo)',
        say: '«Último truco: que revise su propio trabajo con criterios.»',
        prompt: 'Revisa tu respuesta completa con estos criterios: ¿hay algún dato, cifra o referencia que no te haya dado yo? ¿Hay algo que dependa de información que no tienes? Señala los tres puntos más débiles y corrígelos.',
        look: 'Casi siempre encuentra algo que había dado por supuesto. Por eso se itera.'
      }
    ]
  },

  2: {
    when: '9:50 · 3 min',
    profile: 'admin',
    intro: 'Misma pregunta trampa en dos IA distintas (por ejemplo, Claude y Gemini). Lanza el paso 1 en las dos y después la pregunta trampa en las dos.',
    steps: [
      {
        label: '1 · Prompt con el documento (en las dos IA)',
        say: '«Le doy el documento y le pido que extraiga datos citando de dónde salen.»',
        prompt: { from: 'prompt' },
        look: 'Que cada dato venga con su artículo o sección. Si no cita, no te fíes.'
      },
      {
        label: '2 · Pregunta trampa (en las dos IA)',
        say: '«Ahora le pregunto algo que el documento NO dice. A ver quién lo admite y quién se lo inventa.»',
        prompt: { from: 'trap' },
        look: { from: 'trapAnswer' }
      },
      {
        label: '3 · Iteración: obligar a citar',
        say: '«Si alguna ha inventado, así se corrige.»',
        prompt: 'Para cada dato de tu respuesta anterior, copia la frase literal del documento en la que te basas. Si no hay ninguna frase que lo diga, escribe «No consta en el documento» y retira el dato.',
        look: 'Las invenciones se caen solas cuando tiene que citar literalmente.'
      }
    ]
  },

  3: {
    when: '10:20 · opcional, 2-3 min',
    profile: 'clinica',
    intro: 'Si te sobra un minuto en la explicación: lanza el prompt del perfil más numeroso de la sala. No hace falta que la IA ejecute código.',
    steps: [
      {
        label: '1 · Datos con trampas',
        say: '«Estos datos son ficticios y tienen errores sembrados. Le pido que los encuentre ANTES de analizar nada.»',
        prompt: { from: 'prompt' },
        look: { from: 'solution' }
      },
      {
        label: '2 · Iteración: primero la calidad',
        say: '«Si se ha lanzado a analizar, lo freno.»',
        prompt: 'Antes de analizar nada: lista todos los problemas de calidad que veas en los datos (fila, columna y por qué es un problema). No corrijas nada todavía: dime qué propones hacer con cada uno y yo decido.',
        look: '¿Ha encontrado todos los errores sembrados? Lo que no encuentre es lo que tienes que revisar tú.'
      },
      {
        label: '3 · Iteración: supuestos y reproducibilidad',
        say: '«Y que me explique lo que haría un estadístico.»',
        prompt: 'Explica en lenguaje llano los supuestos del análisis que propones, cómo compruebo cada uno y qué haría si no se cumple. Añade al código un comentario con la versión del software y la fecha.',
      }
    ]
  },

  4: {
    when: '11:00 explicación · 11:17 segunda iteración',
    profile: 'admin',
    intro: 'Muestra el prompt de reescritura y, sobre todo, cómo pedir los cambios en una tabla para revisarlos uno a uno.',
    steps: [
      {
        label: '1 · Reescritura con criterios',
        say: '«Le doy el material y le digo qué NO puede hacer: inventar nombres, fechas o acuerdos.»',
        prompt: { from: 'prompt' },
        look: { from: 'solution' }
      },
      {
        label: '2 · Control de cambios',
        say: '«Nunca aceptéis un texto reescrito sin ver qué ha cambiado.»',
        prompt: 'Muéstrame los cambios que has hecho respecto a mis notas en una tabla «Original | Propuesta | Motivo». No cambies nada más.',
        look: 'Esto es lo que se proyecta: cada cambio con su motivo, para aceptarlo o rechazarlo.'
      },
      {
        label: '3 · Segunda iteración: el criterio que faltaba',
        say: '«Le añado un criterio que no le había puesto: que no meta nada que yo no haya dicho.»',
        prompt: 'Revisa tu texto: ¿has añadido algún dato, cifra, nombre, fecha o afirmación que no estuviera en mi material? Lístalos y sustitúyelos por [PENDIENTE].',
        look: 'Pregunta a la sala: ¿qué añadió o cambió la IA sin pedírselo?'
      },
      {
        label: '4 · Declarar el uso de IA (11:28)',
        say: '«Si esto va a un documento oficial o a una publicación, se declara.»',
        prompt: 'Redacta una frase breve para declarar el uso de IA en este documento: herramienta, fecha y para qué se usó (por ejemplo, revisión de estilo), dejando claro que el contenido lo ha revisado y aprobado una persona.'
      }
    ]
  },

  5: {
    when: '11:34 · 4 min',
    profile: 'admin',
    intro: 'Demo guiada del vigía de convocatorias en un chat normal (vale cualquier cuenta). Para el paso 2 conviene una IA con búsqueda web activada.',
    steps: [
      {
        label: '1 · Diseñar el asistente',
        say: '«No hace falta plan de pago: un asistente son unas instrucciones bien escritas que pegas al principio del chat.»',
        prompt: { from: 'prompt' },
        look: 'Que las instrucciones incluyan límites: qué no hace nunca, cuándo pregunta y que todo lo revisa una persona.'
      },
      {
        label: '2 · Ponerlo a trabajar',
        say: '«Ahora le pido que actúe con esas instrucciones.»',
        prompt: 'Actúa ya con las instrucciones que has diseñado y haz la búsqueda de esta semana. Si no puedes buscar en la web, dímelo y explica qué harías.',
        look: 'Abre uno o dos enlaces de la tabla: ¿la convocatoria existe y el plazo es correcto? Verificar siempre.'
      },
      {
        label: '3 · Endurecer los límites',
        say: '«Lo más importante de un agente es lo que NO puede hacer.»',
        prompt: 'Añade a tus instrucciones estas reglas: nunca envías, solicitas, rellenas formularios ni das de alta nada; solo propones y yo decido. Si una fuente no es oficial, la marcas como [NO OFICIAL]. Devuélveme las instrucciones completas actualizadas.',
        look: 'Si sobra tiempo: muestra dónde se guardarían como Gem, GPT o Proyecto (opcional, según el plan).'
      }
    ]
  },

  6: {
    when: '11:50 · opcional, 1-2 min',
    profile: 'medicina',
    intro: 'Solo si quieres enseñar cómo llevarse el curso al trabajo diario.',
    steps: [
      {
        label: '1 · Plan de 7 días',
        say: '«Lo que no se practica en una semana se olvida. Le pido un plan corto.»',
        prompt: { from: 'prompt' }
      },
      {
        label: '2 · Iteración: listo para mañana',
        say: '«Y que me deje el primer día preparado.»',
        prompt: 'Convierte la tarea del día 1 en un prompt completo, listo para copiar, con contexto, tarea, formato y criterios. Usa [CORCHETES] donde deba poner mi material, sin datos identificables.'
      }
    ]
  }
};
