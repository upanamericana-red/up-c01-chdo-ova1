/* =========================================================
   CURSO · Del comportamiento individual a la dinámica de los equipos (C1 · OVA 1 · semanas 2, 3 y 4)
   ---------------------------------------------------------
   Cliente:   Posgrados Panamericana · Universidad Panamericana
   Insumo:    ../insumos/ (DI, figuras, medios, preguntas; ver insumos/LEEME.md)
   Preset visual: upanamericana  (ver instituciones/upanamericana/INSTITUCION.md)
   Versión template: hibrida

   Texto literal del DI (insumos/di/). Criterios de maqueta: insumos/CRITERIOS-MAQUETA.md (los del
   C2 · OVA 1). Lo que falta o no coincide en los insumos: insumos/ERRORES-ORIGEN-2026-12-27.md.
   ========================================================= */

module.exports = {

  brand: {
    // Logo negativo (blanco): el que va sobre el sidebar verde hondo. En el tema «clara»
    // la skin lo cambia por la versión verde. El móvil/colapsado lleva el bloque apilado.
    name: '',
    sub:  '',
    logo:       'assets/img/logos/up-logo-blanco.svg',
    logoMobile: 'assets/img/logos/up-marca-blanco.svg',
  },

  course: {
    code:             'SEMANAS 2, 3 Y 4',
    name:             'Del comportamiento individual a la dinámica de los equipos',
    subtitle:         'Comportamiento Humano y Dinámica Organizacional',
    duration:         '',
    iso:              '',
    licencia:         '',
    preset:           'upanamericana',
    pdf:              '',
    portadaFullBleed: true,
    cierreTemario:    false,   // el Word no dice «unidad»: el índice no agrupa las pantallas finales (criterio del C2 · OVA 1)
  },

  /* TEXTOS DE LA INTERFAZ · lo que el motor pinta fuera del contenido del curso. `voz` es el tratamiento
     (tú o usted) de los textos que escribe el motor, como los de Relacionar (KIT-016). Es la voz de
     instituciones/upanamericana/catalogo.json; tests/voz-curso.test.js avisa si se separan. */
  textos: {
    voz: 'tú',
  },

  /* MENÚ · la estructura RED (la misma de Scala Learning):
       - `tipo: 'especial'`  → secciones estructurales que tiene toda unidad
                               (inicio, contenido, introducción, conclusión,
                               evaluación, glosario, referencias, créditos). Icono, no número.
       - `tipo: 'tema'`      → contenido temático, numerado 1, 2, 3…
     Las `secciones` con `ancla` aparecen en el menú como sub-ítems y bajan a la
     `.up-seccion` con ese `id` (único en todo el curso). */
  menu: [
    { id: 'portada',      titulo: 'Inicio',                  tipo: 'especial', icon: 'mdi:home-outline' },
    { id: 'temario',      titulo: 'Contenido',              tipo: 'especial', icon: 'mdi:map-outline' },

    { id: 'introduccion', titulo: 'Introducción',            tipo: 'especial', icon: 'mdi:information-variant' },

    /* Los temas, sus títulos y las secciones de cada pantalla salen del DI (/ova-auditar-insumos
       y /ova-maquetar): «Tema 1» y «Tema 2» solo marcan el lugar. Cada tema lleva su identificador
       semanal en `rotulo` («S1», «S2»…): es lo que muestra el chip del menú (ronda del 2026-10-26). */
    { id: 'tema1',        titulo: 'Fundamentos contemporáneos del comportamiento organizacional', tipo: 'tema', numero: 1, rotulo: 'S2',
      secciones: [ { titulo: '1.1 Niveles individual, grupal y organizacional', ancla: 'tema1-1' },
                   { titulo: '1.2 Evidencia y teorías contemporáneas', ancla: 'tema1-2' },
                   { titulo: '1.3 Diversidad e inclusión', ancla: 'tema1-3' },
                   { titulo: '1.4 Nuevas configuraciones del trabajo', ancla: 'tema1-4' } ] },
    { id: 'tema2',        titulo: 'Comportamiento individual y toma de decisiones', tipo: 'tema', numero: 2, rotulo: 'S3',
      secciones: [ { titulo: '2.1 Personalidad, valores y actitudes', ancla: 'tema2-1' },
                   { titulo: '2.2 Motivación y compromiso', ancla: 'tema2-2' },
                   { titulo: '2.3 Emociones en el trabajo', ancla: 'tema2-3' },
                   { titulo: '2.4 Percepción, sesgos cognitivos y decisiones sobre personas', ancla: 'tema2-4' } ] },
    { id: 'tema3',        titulo: 'Dinámica de grupos y equipos', tipo: 'tema', numero: 3, rotulo: 'S4',
      secciones: [ { titulo: '3.1 Formación y desarrollo de equipos', ancla: 'tema3-1' },
                   { titulo: '3.2 Roles, normas y cohesión', ancla: 'tema3-2' },
                   { titulo: '3.3 Comunicación y colaboración', ancla: 'tema3-3' },
                   { titulo: '3.4 Conflicto, negociación y poder', ancla: 'tema3-4' } ] },

    /* Cierre en el orden del Word: «Ponte a prueba», «Conclusión», «Referencias» y «Créditos». */
    { id: 'evaluacion',   titulo: 'Ponte a prueba',          tipo: 'especial', icon: 'mdi:clipboard-check-outline' },
    /* Glosario sigue oculto: el Word no lo trae. */
    { id: 'conclusion',   titulo: 'Conclusión',              tipo: 'especial', icon: 'mdi:flag-outline' },
    // { id: 'glosario',     titulo: 'Glosario',                tipo: 'especial', icon: 'mdi:book-open-variant-outline' },
    { id: 'referencias',  titulo: 'Referencias',             tipo: 'especial', icon: 'mdi:bookmark-outline' },
    /* Créditos: pantalla propia después de Referencias (KIT-018), con los cargos y las personas de la
       sección «Créditos» del Word. */
    { id: 'creditos',     titulo: 'Créditos',                tipo: 'especial', icon: 'mdi:account-group-outline' },
  ],

  /* REFERENCIAS · APA literal del DI §Referencias. Estilo de la línea: autor y año sin
     negrilla, título de la obra en cursiva, URL en texto sin hipervínculo. */
  referencias: [],

  creditos: {
    institucion: 'Posgrados Panamericana · Universidad Panamericana',
  },
};
