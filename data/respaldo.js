/* =====================================================================
   AI PULSE · data/respaldo.js  (ARCHIVO GENERADO AUTOMÁTICAMENTE)
   ---------------------------------------------------------------------
   Copia de data/noticias.json, modelos.json, timeline.json y
   ubicaciones.json generada con herramientas/generar-respaldo.js.
   Solo se utiliza cuando la web se abre sin servidor (file://) y el
   navegador bloquea AJAX. No editar a mano: modificar los JSON y
   volver a ejecutar el generador.
   Generado: 2026-12-13T17:47:39.261Z
   ===================================================================== */
window.AIPULSE_RESPALDO = {
  "noticias": {
    "edicion": "2026-12-13",
    "descripcion": "Noticias editoriales de AI PULSE verificadas en sus fuentes originales.",
    "categorias": [
      {
        "id": "modelos",
        "nombre": "Modelos IA",
        "color": "#1F4E79"
      },
      {
        "id": "investigacion",
        "nombre": "Investigación",
        "color": "#2F6B3F"
      },
      {
        "id": "empresas",
        "nombre": "Empresas",
        "color": "#9A5B00"
      },
      {
        "id": "etica",
        "nombre": "Ética y regulación",
        "color": "#5B4B8A"
      },
      {
        "id": "herramientas",
        "nombre": "Herramientas IA",
        "color": "#545454"
      }
    ],
    "tiposFuente": [
      {
        "id": "anuncio",
        "nombre": "Anuncio corporativo"
      },
      {
        "id": "investigacion",
        "nombre": "Publicación científica"
      },
      {
        "id": "preprint",
        "nombre": "Preprint sin revisión por pares"
      },
      {
        "id": "regulacion",
        "nombre": "Fuente institucional"
      },
      {
        "id": "contrastada",
        "nombre": "Noticia contrastada"
      },
      {
        "id": "analisis",
        "nombre": "Análisis"
      }
    ],
    "noticias": [
      {
        "id": "n001",
        "titular": "OpenAI lanza GPT-6.3 Astra, su nuevo modelo insignia para programación y trabajo profesional",
        "subtitulo": "El modelo llega a ChatGPT, Codex y la API con el mismo precio que su predecesor y con resultados en programación con agentes que, según la compañía, superan a los de sus principales rivales.",
        "contenido": [
          "OpenAI presentó el 11 de diciembre de 2026 GPT-6.3 Astra, la nueva versión de su modelo insignia. La compañía lo describe como su modelo más capaz para programación, trabajo profesional y diseño, y empezó a desplegarlo ese mismo día en ChatGPT y Codex para los planes Plus, Pro, Business, Edu y Enterprise, así como en la API con el identificador gpt-6.3-astra.",
          "El precio en la API no cambia respecto a GPT-6.2 Astra: 8 dólares por millón de tokens de entrada, 0,40 dólares por millón de tokens de entrada en caché y 40 dólares por millón de tokens de salida. OpenAI añade que el límite de uso en ChatGPT se triplica para los planes Plus, Pro y Business y que la velocidad en la API aumenta un 25 %.",
          "En las pruebas publicadas por la propia empresa, GPT-6.3 Astra obtiene un 67,3 % en Terminal-Bench 4.1, una evaluación de programación con agentes, con un coste de 4,40 dólares por tarea. En la misma tabla, Claude Opus 5.5 y Claude Fable 5.2 alcanzan un 65,8 % y Gemini 4 Neon, un 61,2 %. En el índice de inteligencia de Artificial Analysis (versión 5.0.2), en cambio, Claude Fable 5.2 queda ligeramente por delante: 64,8 puntos frente a 64,0.",
          "El lanzamiento incluye un modo persistente, disponible en Codex y en la Responses API, que permite al modelo trabajar hasta 24 horas en un mismo problema. Según OpenAI, con este modo resuelve el 78,5 % de un conjunto de problemas abiertos de investigación matemática, frente al 67,3 % que obtiene con el máximo nivel de esfuerzo estándar.",
          "En materia de seguridad, la compañía indica que el modelo se sitúa en los mismos umbrales de su Preparedness Framework que la versión anterior: nivel crítico en ciberseguridad y nivel alto en riesgos biológicos y químicos y en automejora de la IA. Los detalles se recogen en la ficha de sistema publicada junto al anuncio."
        ],
        "puntosClave": [
          "Disponible desde el 11 de diciembre en ChatGPT, Codex y la API.",
          "Precio en la API sin cambios: 8 $ de entrada y 40 $ de salida por millón de tokens.",
          "67,3 % en Terminal-Bench 4.1, según los datos de OpenAI.",
          "Nuevo modo persistente de hasta 24 horas por problema."
        ],
        "contexto": "Las cifras de rendimiento proceden de OpenAI y no han sido verificadas de forma independiente por AI PULSE. Las comparaciones entre modelos de distintas empresas pueden variar según la configuración de cada prueba.",
        "categoria": "modelos",
        "etiquetas": [
          "OpenAI",
          "GPT-6.3 Astra",
          "programación",
          "Codex",
          "API"
        ],
        "fuente": "OpenAI",
        "tipoFuente": "anuncio",
        "urlFuente": "https://openai.com/index/introducing-gpt-6-3-astra/",
        "fuentesAdicionales": [
          {
            "nombre": "OpenAI · Ficha de sistema de GPT-6.3 Astra",
            "url": "https://deploymentsafety.openai.com/gpt-6-3-astra"
          }
        ],
        "fechaPublicacion": "2026-12-11",
        "fechaVerificacion": "2026-12-13",
        "imagen": "img/noticias/n001.svg",
        "altImagen": "Ilustración abstracta de un núcleo luminoso del que salen líneas de código hacia una órbita, en tonos azules.",
        "creditoImagen": "Ilustración vectorial original de AI PULSE. No es una fotografía del acontecimiento.",
        "destacada": true,
        "ultimaHora": true
      },
      {
        "id": "n002",
        "titular": "Anthropic eleva su evaluación del riesgo de desalineación y retrasa el preentrenamiento de su próximo modelo",
        "subtitulo": "La empresa actualiza su informe de riesgos de agosto: el riesgo de desalineación pasa de «muy bajo» a «bajo» y el de la I+D automatizada en IA, a «incierto».",
        "contenido": [
          "Anthropic publicó el 10 de diciembre de 2026 una actualización de las evaluaciones de riesgo incluidas en su Risk Report de agosto. La compañía considera ahora que el riesgo de desalineación es «bajo», frente al «muy bajo» anterior, y precisa que el cambio es una medida de precaución que no responde a ningún incidente interno.",
          "La evaluación del riesgo asociado a la automatización de la investigación y el desarrollo en IA pasa de «bajo» a «incierto». Anthropic aclara que esa calificación no equivale a un riesgo medio o alto y atribuye la revisión, sobre todo, a la seguridad: según el texto, ningún desarrollador de modelos de frontera cuenta hoy con protecciones suficientes para impedir que los atacantes más sofisticados roben los pesos de un modelo.",
          "Como consecuencia, la empresa retrasa hasta enero el preentrenamiento de su próximo modelo de frontera y advierte de que podría aplazarlo de nuevo si no está satisfecha con los avances. Los trabajos de menor escala, los experimentos de preentrenamiento y el post-entrenamiento de modelos ya existentes continúan.",
          "Anthropic también está probando un periodo de espera de 14 días antes de utilizar nuevos modelos de frontera en investigación de capacidades. Además, exigirá evaluaciones de riesgo antes del aprendizaje por refuerzo y del despliegue interno de un modelo al que denomina «Model 7», que no se ha publicado. El próximo informe de riesgos completo llegará en los próximos meses, según la compañía."
        ],
        "puntosClave": [
          "Riesgo de desalineación: de «muy bajo» a «bajo», como medida de precaución.",
          "Riesgo de I+D automatizada en IA: de «bajo» a «incierto».",
          "El preentrenamiento del próximo modelo de frontera se retrasa hasta enero.",
          "Periodo de espera de 14 días en fase de prueba."
        ],
        "contexto": "La actualización menciona al Responsible Scaling Officer de Anthropic, cuya aprobación será necesaria para entrenamientos o despliegues más potentes. AI PULSE reproduce la formulación de la fuente primaria, que habla de un retraso «hasta enero».",
        "categoria": "etica",
        "etiquetas": [
          "Anthropic",
          "seguridad",
          "riesgos",
          "alineación",
          "Claude"
        ],
        "fuente": "Anthropic",
        "tipoFuente": "anuncio",
        "urlFuente": "https://www.anthropic.com/news/risk-report-updates",
        "fuentesAdicionales": [],
        "fechaPublicacion": "2026-12-10",
        "fechaVerificacion": "2026-12-13",
        "imagen": "img/noticias/n002.svg",
        "altImagen": "Ilustración de un indicador semicircular de riesgo cuya aguja avanza del verde hacia el ámbar.",
        "creditoImagen": "Ilustración vectorial original de AI PULSE. No es una fotografía del acontecimiento.",
        "destacada": true,
        "ultimaHora": true
      },
      {
        "id": "n003",
        "titular": "OpenAI y Anthropic detectan debilidades en parte de la criptografía de internet al probar modelos no publicados",
        "subtitulo": "Ambas empresas lo comunicaron al Gobierno de Estados Unidos y adelantan al primer semestre de 2027 la migración de sus sistemas a criptografía poscuántica.",
        "contenido": [
          "OpenAI y Anthropic publicaron el 5 de diciembre de 2026 una declaración conjunta en la que explican que investigadores de ambas compañías encontraron, de forma independiente, debilidades en algunos sistemas criptográficos utilizados en internet mientras evaluaban modelos que todavía no se han lanzado.",
          "Según el comunicado, las debilidades residen en las matemáticas subyacentes, han existido siempre y no afectan a los estándares de criptografía poscuántica del NIST. Las dos empresas informaron con rapidez al Gobierno de Estados Unidos y lo consultaron sobre qué información divulgar y en qué momento.",
          "El acceso a los hallazgos está restringido: no se publican los métodos ni el calendario exacto del descubrimiento. Ambas compañías adelantan al primer semestre de 2027 la migración de sus propios sistemas a criptografía poscuántica y señalan que los sistemas críticos terminarán antes.",
          "El anuncio llega tres días después de otra declaración, firmada el 2 de diciembre por Amazon, Anthropic, Apple, Cloudflare, Google, Meta, Microsoft, OpenAI y Oracle, en apoyo de la recomendación del Gobierno estadounidense de acelerar la adopción de los estándares poscuánticos del NIST. Hugging Face, por su parte, ha empezado a admitir claves poscuánticas en el acceso SSH a su plataforma."
        ],
        "puntosClave": [
          "Hallazgo independiente en ambas empresas durante pruebas de modelos no publicados.",
          "Los estándares poscuánticos del NIST no se ven afectados.",
          "Métodos y calendario del descubrimiento no publicados.",
          "Migración poscuántica propia adelantada al primer semestre de 2027."
        ],
        "contexto": "AI PULSE ha contrastado la información en las publicaciones oficiales de las dos empresas. Por decisión de las propias compañías, no hay detalles técnicos públicos sobre las vulnerabilidades.",
        "categoria": "etica",
        "etiquetas": [
          "OpenAI",
          "Anthropic",
          "criptografía",
          "poscuántica",
          "NIST",
          "ciberseguridad"
        ],
        "fuente": "Anthropic y OpenAI",
        "tipoFuente": "contrastada",
        "urlFuente": "https://www.anthropic.com/news/joint-statement-cryptography",
        "fuentesAdicionales": [
          {
            "nombre": "OpenAI · Declaración conjunta sobre criptografía",
            "url": "https://openai.com/index/joint-statement-recent-advances-cryptography/"
          },
          {
            "nombre": "Anthropic · Declaración conjunta sobre la transición poscuántica (2 de diciembre)",
            "url": "https://www.anthropic.com/news/joint-statement-post-quantum-cryptography"
          },
          {
            "nombre": "Hugging Face · Post-quantum SSH on the Hub",
            "url": "https://huggingface.co/blog/ssh-post-quantum"
          }
        ],
        "fechaPublicacion": "2026-12-05",
        "fechaVerificacion": "2026-12-13",
        "imagen": "img/noticias/n003.svg",
        "altImagen": "Ilustración de un candado formado por una retícula de puntos sobre un fondo violeta oscuro.",
        "creditoImagen": "Ilustración vectorial original de AI PULSE. No es una fotografía del acontecimiento.",
        "destacada": true,
        "ultimaHora": false
      },
      {
        "id": "n004",
        "titular": "La UE empieza a aplicar la prohibición de las aplicaciones de IA de «desnudo» y de la IA que genera material de abuso sexual infantil",
        "subtitulo": "Desde el 2 de diciembre de 2026, la Ley de IA prohíbe los sistemas que generan contenido sexual explícito no consentido, una de las novedades introducidas por el AI Omnibus.",
        "contenido": [
          "Desde el 2 de diciembre de 2026, el Reglamento de Inteligencia Artificial de la Unión Europea (AI Act) se aplica a los sistemas de IA que generan contenido sexual explícito o íntimo no consentido, incluidas las llamadas aplicaciones de «nudificación», y material de abuso sexual infantil. La Comisión Europea lo anunció en un comunicado publicado ese mismo día.",
          "La prohibición forma parte del AI Omnibus, el paquete de modificaciones a la Ley de IA que la Comisión propuso el 19 de noviembre de 2025 y que entró en vigor el 27 de julio de 2026. Según la Comisión, las enmiendas se adoptaron en junio de 2026.",
          "El mismo paquete aplaza las obligaciones para los sistemas de alto riesgo: las del anexo III se aplicarán a partir del 2 de diciembre de 2027, y las de los sistemas integrados en productos del anexo I, como maquinaria, juguetes o ascensores, a partir del 2 de agosto de 2028.",
          "El AI Omnibus también extiende las obligaciones simplificadas a las pequeñas empresas de mediana capitalización, crea un espacio controlado de pruebas a escala de la UE, simplifica la obligación de alfabetización en IA y amplía la capacidad de supervisión de la Oficina de IA."
        ],
        "puntosClave": [
          "Prohibición aplicable desde el 2 de diciembre de 2026.",
          "Forma parte del AI Omnibus, en vigor desde el 27 de julio de 2026.",
          "Alto riesgo del anexo III: a partir del 2 de diciembre de 2027.",
          "Alto riesgo en productos del anexo I: a partir del 2 de agosto de 2028."
        ],
        "contexto": "Según la página oficial de la Comisión sobre el enfoque europeo de la inteligencia artificial, la Oficina de IA y las autoridades nacionales aplican la Ley de IA desde el 2 de agosto de 2026.",
        "categoria": "etica",
        "etiquetas": [
          "Unión Europea",
          "AI Act",
          "regulación",
          "AI Omnibus",
          "Comisión Europea"
        ],
        "fuente": "Comisión Europea",
        "tipoFuente": "regulacion",
        "urlFuente": "https://digital-strategy.ec.europa.eu/en/news/eu-ban-ai-nudification-apps-starts-apply",
        "fuentesAdicionales": [
          {
            "nombre": "Comisión Europea · AI Omnibus enters into force",
            "url": "https://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force"
          },
          {
            "nombre": "Comisión Europea · European approach to artificial intelligence",
            "url": "https://digital-strategy.ec.europa.eu/en/policies/european-approach-artificial-intelligence"
          }
        ],
        "fechaPublicacion": "2026-12-02",
        "fechaVerificacion": "2026-12-13",
        "imagen": "img/noticias/n004.svg",
        "altImagen": "Ilustración de un escudo rodeado por un círculo de doce estrellas sobre fondo violeta.",
        "creditoImagen": "Ilustración vectorial original de AI PULSE. No es una fotografía del acontecimiento.",
        "destacada": true,
        "ultimaHora": false
      },
      {
        "id": "n005",
        "titular": "Google presenta Gemini 4 Live y Gemini 4 Live Translate para conversaciones de voz y traducción en tiempo real",
        "subtitulo": "Google afirma que el nuevo modelo reduce más de tres veces el tiempo hasta la primera respuesta de audio frente a Gemini 3.8 Live.",
        "contenido": [
          "Google anunció el 2 de diciembre de 2026 Gemini 4 Live y Gemini 4 Live Translate, dos modelos diseñados para mantener conversaciones de voz en tiempo real y para traducir el habla de forma simultánea.",
          "Según la compañía, Gemini 4 Live reduce más de tres veces el tiempo hasta el primer audio respecto a Gemini 3.8 Live: la latencia inicial baja a 0,39 segundos, desde más de un segundo. En la prueba Tau Voice v2 obtiene un 79,6 %, frente al 65,1 % del modelo anterior.",
          "Gemini 4 Live Translate reduce la espera inicial de traducción de más de tres segundos a menos de dos y funciona en más de 70 idiomas. Está disponible en Google Translate para Android e iOS y en Google Meet para los suscriptores que cumplen los requisitos.",
          "Los desarrolladores disponen de más de 2000 voces predefinidas en Google AI Studio y en la Gemini Live API. Cada flujo de audio generado incorpora la marca de agua SynthID. Gemini 4 Live llega también a la aplicación Gemini, a Search Live y a gafas inteligentes con Gemini integrado."
        ],
        "puntosClave": [
          "Latencia inicial de 0,39 segundos, según Google.",
          "79,6 % en Tau Voice v2, frente al 65,1 % de Gemini 3.8 Live.",
          "Traducción simultánea en más de 70 idiomas.",
          "Marca de agua SynthID en cada flujo de audio."
        ],
        "contexto": "Las métricas de latencia y rendimiento son las comunicadas por Google en su anuncio oficial.",
        "categoria": "modelos",
        "etiquetas": [
          "Google",
          "Gemini",
          "voz",
          "traducción",
          "tiempo real"
        ],
        "fuente": "Google",
        "tipoFuente": "anuncio",
        "urlFuente": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/",
        "fuentesAdicionales": [],
        "fechaPublicacion": "2026-12-02",
        "fechaVerificacion": "2026-12-13",
        "imagen": "img/noticias/n005.svg",
        "altImagen": "Ilustración de ondas sonoras concéntricas que se transforman en dos burbujas de diálogo.",
        "creditoImagen": "Ilustración vectorial original de AI PULSE. No es una fotografía del acontecimiento.",
        "destacada": true,
        "ultimaHora": false
      },
      {
        "id": "n006",
        "titular": "Google lanza Gemini Transcribe 1, sus nuevos modelos de transcripción de voz a texto",
        "subtitulo": "La familia incluye una versión en tiempo real para 88 idiomas y otra por lotes para 93 idiomas capaz de procesar grabaciones de hasta ocho horas.",
        "contenido": [
          "Google presentó el 10 de diciembre de 2026 dos modelos de reconocimiento de voz: Gemini Transcribe Live 1, para transcripción en tiempo real, y Gemini Transcribe 1, para procesamiento por lotes. Ambos están disponibles desde ese día a través de la Gemini API y de Google AI Studio.",
          "La versión en tiempo real admite 88 idiomas, incluido el audio telefónico de 8 kHz. La versión por lotes admite 93 idiomas, procesa grabaciones de hasta ocho horas con marcas de tiempo por palabra y, en audios de menos de 15 minutos, puede distinguir hasta ocho hablantes.",
          "Los dos modelos aceptan un vocabulario personalizado de hasta 1000 términos para mejorar el reconocimiento de nombres propios y jerga técnica. Google cita una tasa de error por palabra del 2,2 % para Gemini Transcribe 1 en la clasificación de Artificial Analysis.",
          "Además de la API, la tecnología llega a Gemini para empresas, a la aplicación Gemini y a los subtítulos automáticos de YouTube."
        ],
        "puntosClave": [
          "Dos modelos: en tiempo real (88 idiomas) y por lotes (93 idiomas).",
          "Grabaciones de hasta ocho horas con marcas de tiempo por palabra.",
          "Vocabulario personalizado de hasta 1000 términos.",
          "Tasa de error por palabra del 2,2 %, según la clasificación citada por Google."
        ],
        "contexto": "La tasa de error por palabra (WER, por sus siglas en inglés) mide el porcentaje de palabras transcritas incorrectamente: cuanto más baja, mejor.",
        "categoria": "herramientas",
        "etiquetas": [
          "Google",
          "Gemini",
          "transcripción",
          "voz",
          "API"
        ],
        "fuente": "Google",
        "tipoFuente": "anuncio",
        "urlFuente": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/",
        "fuentesAdicionales": [],
        "fechaPublicacion": "2026-12-10",
        "fechaVerificacion": "2026-12-13",
        "imagen": "img/noticias/n006.svg",
        "altImagen": "Ilustración de una forma de onda de audio que se convierte en líneas de texto.",
        "creditoImagen": "Ilustración vectorial original de AI PULSE. No es una fotografía del acontecimiento.",
        "destacada": false,
        "ultimaHora": true
      },
      {
        "id": "n007",
        "titular": "Nano Banana 3 llega con edición por capas y exportación en SVG",
        "subtitulo": "El nuevo modelo de imagen de Google permite aislar objetos, separar una imagen en capas y cambiar colores mediante códigos hexadecimales.",
        "contenido": [
          "Google DeepMind presentó el 8 de diciembre de 2026 Nano Banana 3, la nueva versión de su modelo de generación y edición de imágenes. El despliegue es global y llega a la aplicación Gemini, a la Búsqueda de Google y a Gemini Notebook; los suscriptores de Google AI Pro y Ultra también pueden usarlo en Google Docs, Slides y Drive.",
          "Entre sus funciones destacan la posibilidad de aislar un objeto con un toque, un garabato o una instrucción; separar una imagen plana en capas de fondo, objetos y texto; cambiar colores mediante un código hexadecimal; modificar el estilo de un texto indicando el nombre de una fuente, y generar fondos transparentes.",
          "A través de la API y de Google Flow, el modelo puede exportar en formato SVG con texto totalmente editable. Genera imágenes nativas en resolución 1K y 2K y permite escalarlas hasta 4K y 8K.",
          "Todas las imágenes incluyen la marca de agua invisible SynthID y credenciales de contenido C2PA, dos mecanismos pensados para identificar el contenido generado por IA."
        ],
        "puntosClave": [
          "Separación de una imagen en capas de fondo, objetos y texto.",
          "Exportación en SVG con texto editable mediante la API y Google Flow.",
          "Resolución nativa 1K y 2K, con escalado hasta 8K.",
          "Marca de agua SynthID y credenciales C2PA en todas las imágenes."
        ],
        "contexto": "Google indica que la disponibilidad y las funciones concretas varían según el producto y que algunas funciones están reservadas a mayores de 18 años.",
        "categoria": "herramientas",
        "etiquetas": [
          "Google DeepMind",
          "Nano Banana",
          "imagen",
          "SVG",
          "edición"
        ],
        "fuente": "Google",
        "tipoFuente": "anuncio",
        "urlFuente": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/",
        "fuentesAdicionales": [],
        "fechaPublicacion": "2026-12-08",
        "fechaVerificacion": "2026-12-13",
        "imagen": "img/noticias/n007.svg",
        "altImagen": "Ilustración de tres capas de imagen translúcidas superpuestas en perspectiva.",
        "creditoImagen": "Ilustración vectorial original de AI PULSE. No es una fotografía del acontecimiento.",
        "destacada": false,
        "ultimaHora": false
      },
      {
        "id": "n008",
        "titular": "AlphaFold Kinome predice qué quinasas activan cada proteína de la célula",
        "subtitulo": "Google DeepMind publica más de 150 millones de predicciones de señalización celular en seis especies, gratuitas para la investigación no comercial.",
        "contenido": [
          "Google DeepMind presentó el 10 de diciembre de 2026 AlphaFold Kinome, un sistema basado en AlphaFold 3 que predice qué quinasas, las enzimas que añaden grupos fosfato a otras proteínas, actúan sobre cada sitio de una proteína. Cada interacción incluye una puntuación de confianza.",
          "El equipo ha publicado más de 150 millones de predicciones en seis especies, la humana y cinco organismos modelo, que se incorporan a la AlphaFold Database en colaboración con EMBL-EBI. Las predicciones precalculadas son gratuitas para la investigación no comercial.",
          "En la evaluación con las 372 quinasas de serina y treonina humanas activas, la quinasa correcta aparece normalmente entre las 12 primeras candidatas, frente a las 33 de los cribados de péptidos en laboratorio. Según DeepMind, esto reduce la lista de candidatos en casi dos tercios.",
          "Aunque se entrenó solo con datos de humano y ratón, el sistema alcanzó una mediana de posición 4 en la levadura de fisión sin ningún ejemplo de entrenamiento de esa especie. Experimentos con la quinasa Ark1 en el Francis Crick Institute confirmaron objetivos predichos por el modelo."
        ],
        "puntosClave": [
          "Más de 150 millones de predicciones en seis especies.",
          "Integradas en la AlphaFold Database junto a EMBL-EBI.",
          "Reduce casi dos tercios la lista típica de candidatas.",
          "Validación experimental en el Francis Crick Institute."
        ],
        "contexto": "La fosforilación es uno de los principales mecanismos con los que la célula activa o desactiva proteínas. Conocer qué quinasa actúa sobre cada sitio ayuda a entender rutas de señalización relacionadas con muchas enfermedades.",
        "categoria": "investigacion",
        "etiquetas": [
          "Google DeepMind",
          "AlphaFold",
          "biología",
          "proteínas",
          "ciencia"
        ],
        "fuente": "Google DeepMind",
        "tipoFuente": "investigacion",
        "urlFuente": "https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/",
        "fuentesAdicionales": [],
        "fechaPublicacion": "2026-12-10",
        "fechaVerificacion": "2026-12-13",
        "imagen": "img/noticias/n008.svg",
        "altImagen": "Ilustración de una red de nodos conectados que recuerda a un mapa de señalización celular, en tonos cian.",
        "creditoImagen": "Ilustración vectorial original de AI PULSE. No es una fotografía del acontecimiento.",
        "destacada": true,
        "ultimaHora": true
      },
      {
        "id": "n009",
        "titular": "CellGemma, un modelo abierto para predecir cómo responden las células a fármacos y alteraciones genéticas",
        "subtitulo": "Google DeepMind lo publica con licencia Apache 2.0 y asegura que funciona en una sola GPU de estación de trabajo.",
        "contenido": [
          "Google DeepMind publicó el 1 de diciembre de 2026 CellGemma, un modelo abierto que predice la respuesta de las células ante fármacos, citocinas, alteraciones genéticas realizadas con CRISPR y tratamientos de tumores de pacientes. Se distribuye con licencia Apache 2.0 y sus pesos están disponibles en Hugging Face.",
          "El modelo se basa en la arquitectura Gemma 4 E4B y se entrenó con más de 564 millones de estados celulares. Según sus autores, puede ejecutarse en una única GPU de estación de trabajo, sin necesidad de un clúster en la nube. Su vocabulario incluye cerca de 20 000 tokens dedicados a genes, de modo que cada gen humano corresponde a un único token.",
          "Google indica que tiene una sexta parte del tamaño del modelo de 27 000 millones de parámetros que presentó el año anterior y que capta casi un 50 % más de señal biológica que un promedio estadístico simple.",
          "En el laboratorio, más de un millón de simulaciones virtuales sobre cerca de 20 000 genes y 15 000 fármacos permitieron priorizar compuestos que aumentaron la expresión de GPNMB en líneas celulares de cáncer de tiroides. Las células tratadas previamente fueron eliminadas por células CAR-T dirigidas contra GPNMB, que por sí solas no lograban eliminarlas."
        ],
        "puntosClave": [
          "Modelo abierto con licencia Apache 2.0 y pesos en Hugging Face.",
          "Entrenado con más de 564 millones de estados celulares.",
          "Funciona en una sola GPU de estación de trabajo, según Google.",
          "Resultados preliminares en cáncer de tiroides junto a terapia CAR-T."
        ],
        "contexto": "Los resultados de laboratorio descritos son preliminares y proceden de la publicación de Google DeepMind. No se trata de un tratamiento aprobado.",
        "categoria": "investigacion",
        "etiquetas": [
          "Google DeepMind",
          "Gemma",
          "biología",
          "cáncer",
          "código abierto"
        ],
        "fuente": "Google DeepMind",
        "tipoFuente": "investigacion",
        "urlFuente": "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/",
        "fuentesAdicionales": [],
        "fechaPublicacion": "2026-12-01",
        "fechaVerificacion": "2026-12-13",
        "imagen": "img/noticias/n009.svg",
        "altImagen": "Ilustración de células circulares con núcleos luminosos agrupadas sobre fondo azul oscuro.",
        "creditoImagen": "Ilustración vectorial original de AI PULSE. No es una fotografía del acontecimiento.",
        "destacada": false,
        "ultimaHora": false
      },
      {
        "id": "n010",
        "titular": "DeepMind propone dos modelos para aliviar la congestión de la red eléctrica en milisegundos",
        "subtitulo": "CANOS-PST y CANOS-Switch combinan redes neuronales de grafos con un solucionador de flujo de potencia; todavía no se han desplegado en redes reales.",
        "contenido": [
          "Google DeepMind presentó el 11 de diciembre de 2026 dos métodos de aprendizaje automático para reducir la congestión de las redes de transporte eléctrico: CANOS-PST, que ajusta los transformadores desfasadores, y CANOS-Switch, que decide qué interruptores de subestación abrir o cerrar.",
          "Ambos modelos combinan una red neuronal de grafos con un solucionador diferenciable de flujo de potencia. En una red con más de 1000 subestaciones y 29 transformadores desfasadores, CANOS-PST redujo un 31 % las sobrecargas de línea, un resultado equivalente al de un optimizador tradicional, pero entre dos y tres órdenes de magnitud más rápido.",
          "CANOS-Switch redujo las sobrecargas un 21 % en una red con 15 interruptores, frente al 10 % de un solucionador aproximado rápido y al 20 % de un optimizador más lento y preciso.",
          "DeepMind subraya que los modelos no están desplegados y que deben ser evaluados por especialistas antes de utilizarse en una sala de control. Las pruebas se realizaron con datos sintéticos inspirados en redes de transporte estadounidenses. Los trabajos se han publicado como preprints en arXiv."
        ],
        "puntosClave": [
          "CANOS-PST: 31 % menos sobrecargas, entre 100 y 1000 veces más rápido.",
          "CANOS-Switch: 21 % menos sobrecargas en una red de 15 interruptores.",
          "Probado con datos sintéticos; no desplegado en redes reales.",
          "Publicado como preprint, sin revisión por pares."
        ],
        "contexto": "Según la misma publicación, la congestión de la red costó más de 17 000 millones de dólares en Estados Unidos en 2025, y la gestión de la congestión en Europa se estimó en 8900 millones de euros en 2024.",
        "categoria": "investigacion",
        "etiquetas": [
          "Google DeepMind",
          "energía",
          "redes eléctricas",
          "grafos",
          "arXiv"
        ],
        "fuente": "Google DeepMind",
        "tipoFuente": "preprint",
        "urlFuente": "https://deepmind.google/blog/canos-pst-and-canos-switch-easing-power-grid-congestion/",
        "fuentesAdicionales": [
          {
            "nombre": "arXiv · Preprint de CANOS-PST (2612.08029)",
            "url": "https://arxiv.org/abs/2612.08029"
          },
          {
            "nombre": "arXiv · Preprint de CANOS-Switch (2612.11860)",
            "url": "https://doi.org/10.48550/arXiv.2612.11860"
          }
        ],
        "fechaPublicacion": "2026-12-11",
        "fechaVerificacion": "2026-12-13",
        "imagen": "img/noticias/n010.svg",
        "altImagen": "Ilustración de una red eléctrica esquemática con nodos y líneas, algunas resaltadas en ámbar.",
        "creditoImagen": "Ilustración vectorial original de AI PULSE. No es una fotografía del acontecimiento.",
        "destacada": false,
        "ultimaHora": true
      },
      {
        "id": "n011",
        "titular": "Mistral presenta Crash Dynamics, un modelo fundacional de física para predecir choques de vehículos",
        "subtitulo": "El modelo, también llamado Crashtral, predice en segundos la deformación de un vehículo en un impacto frontal; sus pesos abiertos llegarán en enero de 2027.",
        "contenido": [
          "Mistral AI presentó el 3 de diciembre de 2026 Mistral Crash Dynamics, también conocido como Crashtral, un modelo fundacional de física que predice cómo se deforma un vehículo en un choque frontal. La empresa afirma que ofrece predicciones en segundos con precisión milimétrica.",
          "El modelo se entrenó con 40 000 simulaciones de choque de vehículos completos correspondientes a ocho modelos de coche, y su versión más grande tiene 1500 millones de parámetros.",
          "Para adaptarse a un camión que no había visto, necesitó 44 simulaciones hasta alcanzar la precisión objetivo, frente a las 108 del mejor modelo preentrenado con un único vehículo. Stellantis lo está evaluando con sus propios datos de choque.",
          "Por ahora se ofrece como versión preliminar. Mistral anuncia que publicará los pesos abiertos en Hugging Face en enero de 2027. El artículo técnico está disponible en arXiv."
        ],
        "puntosClave": [
          "Entrenado con 40 000 simulaciones de ocho vehículos.",
          "Versión más grande: 1500 millones de parámetros.",
          "Se adapta a un vehículo nuevo con 44 simulaciones.",
          "Pesos abiertos previstos para enero de 2027."
        ],
        "contexto": "Los modelos fundacionales de física buscan sustituir parte de las simulaciones numéricas, que pueden tardar horas, por predicciones rápidas aprendidas a partir de datos.",
        "categoria": "modelos",
        "etiquetas": [
          "Mistral AI",
          "física",
          "automoción",
          "simulación",
          "Europa"
        ],
        "fuente": "Mistral AI",
        "tipoFuente": "anuncio",
        "urlFuente": "https://mistral.ai/news/mistral-crash-dynamics/",
        "fuentesAdicionales": [
          {
            "nombre": "arXiv · Artículo técnico (2612.04257)",
            "url": "https://arxiv.org/abs/2612.04257"
          }
        ],
        "fechaPublicacion": "2026-12-03",
        "fechaVerificacion": "2026-12-13",
        "imagen": "img/noticias/n011.svg",
        "altImagen": "Ilustración en malla de alambre de la silueta frontal de un coche con zonas de deformación resaltadas.",
        "creditoImagen": "Ilustración vectorial original de AI PULSE. No es una fotografía del acontecimiento.",
        "destacada": false,
        "ultimaHora": false
      },
      {
        "id": "n012",
        "titular": "NVIDIA lleva a NeurIPS 2026 una batería de modelos abiertos para la investigación",
        "subtitulo": "Entre ellos figuran Nemotron-Labs-Sigma, que genera bloques de texto en una sola pasada, y STRATA, un modelo de simulación atmosférica global.",
        "contenido": [
          "NVIDIA presentó el 7 de diciembre de 2026 los modelos abiertos y los trabajos de investigación que lleva a NeurIPS, la conferencia de aprendizaje automático que se celebra en Sídney hasta el 12 de diciembre, con eventos satélite en Atlanta y París.",
          "Según la empresa, Nemotron-Labs-Sigma es el primer modelo de la gama de 8000 millones de parámetros construido sobre Nemotron que escribe bloques de texto de una vez: genera más de 16 tokens por pasada en tareas de razonamiento matemático y programación. Está publicado en Hugging Face.",
          "El artículo sobre Nemotron-Cascade obtuvo un premio al mejor artículo en NeurIPS. NVIDIA afirma que su modelo de 14 000 millones de parámetros supera a su modelo maestro, DeepSeek-R1-0528, en pruebas de programación.",
          "STRATA, desarrollado con el Lawrence Berkeley National Laboratory y el Pacific Northwest National Laboratory, produce simulaciones globales estables de 24 horas con una resolución de unos 5 kilómetros y alrededor de 50 veces menos energía."
        ],
        "puntosClave": [
          "NeurIPS 2026 se celebra en Sídney hasta el 12 de diciembre.",
          "Nemotron-Labs-Sigma: más de 16 tokens por pasada.",
          "Nemotron-Cascade recibe un premio al mejor artículo.",
          "STRATA: simulaciones globales de 24 horas con unos 50 veces menos energía."
        ],
        "contexto": "Las cifras proceden del blog oficial de NVIDIA. NeurIPS es una de las conferencias científicas de referencia en aprendizaje automático.",
        "categoria": "investigacion",
        "etiquetas": [
          "NVIDIA",
          "NeurIPS",
          "Nemotron",
          "código abierto",
          "clima"
        ],
        "fuente": "NVIDIA",
        "tipoFuente": "anuncio",
        "urlFuente": "https://blogs.nvidia.com/blog/neurips-open-models-research/",
        "fuentesAdicionales": [],
        "fechaPublicacion": "2026-12-07",
        "fechaVerificacion": "2026-12-13",
        "imagen": "img/noticias/n012.svg",
        "altImagen": "Ilustración de un chip cuadrado con pistas luminosas que se extienden hacia el exterior.",
        "creditoImagen": "Ilustración vectorial original de AI PULSE. No es una fotografía del acontecimiento.",
        "destacada": false,
        "ultimaHora": false
      },
      {
        "id": "n013",
        "titular": "Hugging Face incorpora claves poscuánticas al acceso SSH de su plataforma",
        "subtitulo": "El 9 de diciembre rotó las claves de sus servidores y dejó de aceptar firmas RSA con SHA-1 y claves DSA.",
        "contenido": [
          "Hugging Face anunció el 8 de diciembre de 2026 que el 9 de diciembre, a las 09:00 UTC, rotaría las claves de host SSH de hf.co, ssh.hf.space y ssh.hf.jobs. Cada nuevo conjunto incluye una clave de host poscuántica.",
          "El intercambio híbrido de claves mlkem768x25519-sha256 está activo desde el 3 de diciembre y, desde el 7 de diciembre, los usuarios pueden añadir claves ssh-mldsa44-ed25519 en la configuración de su cuenta. Estas claves requieren OpenSSH 10.6 o una versión posterior.",
          "Tras el cambio, los servidores rechazan las firmas ssh-rsa con SHA-1 y las claves DSA. Las claves RSA de cualquier tamaño, Ed25519 y ECDSA siguen funcionando, y ni los tokens ni el acceso por HTTPS se ven afectados.",
          "La publicación enmarca el cambio en la declaración conjunta de OpenAI y Anthropic del 5 de diciembre sobre debilidades en parte de la criptografía de internet."
        ],
        "puntosClave": [
          "Rotación de claves de host el 9 de diciembre a las 09:00 UTC.",
          "Claves ssh-mldsa44-ed25519 disponibles desde el 7 de diciembre.",
          "Se rechazan firmas RSA con SHA-1 y claves DSA.",
          "Tokens y acceso HTTPS, sin cambios."
        ],
        "contexto": "La criptografía poscuántica agrupa algoritmos diseñados para resistir ataques de futuros ordenadores cuánticos. Su adopción es opcional por ahora en la plataforma.",
        "categoria": "herramientas",
        "etiquetas": [
          "Hugging Face",
          "SSH",
          "poscuántica",
          "seguridad",
          "desarrolladores"
        ],
        "fuente": "Hugging Face",
        "tipoFuente": "anuncio",
        "urlFuente": "https://huggingface.co/blog/ssh-post-quantum",
        "fuentesAdicionales": [],
        "fechaPublicacion": "2026-12-08",
        "fechaVerificacion": "2026-12-13",
        "imagen": "img/noticias/n013.svg",
        "altImagen": "Ilustración de una terminal de comandos con una llave formada por puntos conectados.",
        "creditoImagen": "Ilustración vectorial original de AI PULSE. No es una fotografía del acontecimiento.",
        "destacada": false,
        "ultimaHora": false
      },
      {
        "id": "n014",
        "titular": "OpenAI extiende los «dots» de ChatGPT a más planes y al Espacio Económico Europeo",
        "subtitulo": "Los asistentes llegan al plan Plus en todo el mundo y se activan por defecto en ChatGPT Enterprise, con prueba gratuita hasta el 13 de enero de 2027.",
        "contenido": [
          "OpenAI anunció el 2 de diciembre de 2026 que los dots, asistentes de ChatGPT capaces de encargarse de tareas y de su seguimiento, pasan a estar disponibles en el plan Plus en todo el mundo y en los planes Pro, Business Standard y Business Premium.",
          "La función se amplía también al Espacio Económico Europeo, el Reino Unido y Suiza, y se activa por defecto en ChatGPT Enterprise. Los clientes de Enterprise pueden probarla gratis hasta el 13 de enero de 2027; la facturación comienza el 14 de enero.",
          "En Estados Unidos, los usuarios de Plus y Pro disponen además de ChatGPT Wallet para dots.",
          "Ese mismo día, OpenAI y Salesforce anunciaron la ampliación de su alianza para llevar flujos de trabajo de ventas, marketing y operaciones de ingresos a ChatGPT y a los dots mediante un complemento actualizado."
        ],
        "puntosClave": [
          "Disponibles en Plus, Pro, Business Standard y Business Premium.",
          "Llegan al Espacio Económico Europeo, el Reino Unido y Suiza.",
          "Activados por defecto en Enterprise, gratis hasta el 13 de enero de 2027.",
          "Integración ampliada con Salesforce."
        ],
        "contexto": "La descripción de los dots como asistentes que gestionan tareas se basa en los casos de uso publicados por OpenAI en sus historias de clientes.",
        "categoria": "herramientas",
        "etiquetas": [
          "OpenAI",
          "ChatGPT",
          "dots",
          "agentes",
          "Salesforce"
        ],
        "fuente": "OpenAI",
        "tipoFuente": "anuncio",
        "urlFuente": "https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/",
        "fuentesAdicionales": [
          {
            "nombre": "OpenAI · Alianza ampliada con Salesforce",
            "url": "https://openai.com/index/expanding-our-salesforce-partnership/"
          }
        ],
        "fechaPublicacion": "2026-12-02",
        "fechaVerificacion": "2026-12-13",
        "imagen": "img/noticias/n014.svg",
        "altImagen": "Ilustración de varios puntos de colores conectados alrededor de una ventana de conversación.",
        "creditoImagen": "Ilustración vectorial original de AI PULSE. No es una fotografía del acontecimiento.",
        "destacada": false,
        "ultimaHora": false
      },
      {
        "id": "n015",
        "titular": "Anthropic cierra su salida a bolsa con unos 93 500 millones de dólares brutos",
        "subtitulo": "La empresa cotiza en el Nasdaq Global Select Market con el símbolo ANT desde el 19 de noviembre de 2026.",
        "contenido": [
          "Anthropic anunció el 20 de noviembre de 2026 el cierre de su oferta pública inicial: 1127 millones de acciones de clase A a 83 dólares por acción, incluidos 147 millones correspondientes al ejercicio completo de la opción de compra de los colocadores.",
          "La operación generó unos 93 500 millones de dólares brutos. Si se suma una colocación privada simultánea de 313 253 007 acciones de clase N, por unos 26 000 millones de dólares, el total asciende a unos 119 500 millones.",
          "De las acciones vendidas en la oferta, 1 103 351 354 correspondieron a la propia Anthropic y 23 648 646 a accionistas vendedores.",
          "Los títulos comenzaron a negociarse el 19 de noviembre de 2026 en el Nasdaq Global Select Market con el símbolo «ANT»."
        ],
        "puntosClave": [
          "1127 millones de acciones de clase A a 83 dólares.",
          "Unos 93 500 millones de dólares brutos en la oferta.",
          "Unos 119 500 millones con la colocación privada simultánea.",
          "Cotiza en el Nasdaq con el símbolo ANT."
        ],
        "contexto": "Se incluye como contexto económico, aunque es anterior al periodo de siete días que cubre esta edición. AI PULSE no ofrece recomendaciones de inversión.",
        "categoria": "empresas",
        "etiquetas": [
          "Anthropic",
          "bolsa",
          "Nasdaq",
          "inversión",
          "OPV"
        ],
        "fuente": "Anthropic",
        "tipoFuente": "anuncio",
        "urlFuente": "https://www.anthropic.com/news/ipo-close",
        "fuentesAdicionales": [],
        "fechaPublicacion": "2026-11-20",
        "fechaVerificacion": "2026-12-13",
        "imagen": "img/noticias/n015.svg",
        "altImagen": "Ilustración de un gráfico de barras ascendente con una línea de tendencia luminosa.",
        "creditoImagen": "Ilustración vectorial original de AI PULSE. No es una fotografía del acontecimiento.",
        "destacada": false,
        "ultimaHora": false
      },
      {
        "id": "n016",
        "titular": "La ciberseguridad se convierte en el gran escaparate empresarial de la IA",
        "subtitulo": "Mozilla, GoDaddy e Intuit muestran usos defensivos de los modelos de OpenAI, mientras la Comisión Europea lanza un reto para escalar soluciones europeas.",
        "contenido": [
          "La primera quincena de diciembre ha dejado varios anuncios que sitúan la ciberseguridad en el centro de la adopción empresarial de la IA. El 11 de diciembre, OpenAI publicó que Mozilla notificó 146 errores de Firefox en unas tres semanas de pruebas con GPT-6 Cyber; los ingenieros de Mozilla evalúan los hallazgos y revisan las correcciones.",
          "En los días previos, OpenAI difundió otros casos de clientes: GoDaddy utiliza la herramienta Daybreak para revisar código, clasificar vulnerabilidades y realizar ejercicios de red team, e Intuit ha creado con OpenAI NightFalcon, un sistema para automatizar investigaciones de seguridad. El 1 de diciembre, OpenAI y AWS ampliaron su alianza para ayudar a las empresas a reforzar sus defensas y llevar la IA a producción.",
          "En el ámbito público, la Comisión Europea lanzó el 11 de diciembre un EU Grand Challenge para ayudar a escalar soluciones europeas de ciberseguridad basadas en IA.",
          "Conviene recordar que los casos de clientes son publicaciones corporativas: describen resultados comunicados por las propias empresas y no evaluaciones independientes."
        ],
        "puntosClave": [
          "Mozilla notificó 146 errores de Firefox en unas tres semanas con GPT-6 Cyber.",
          "GoDaddy e Intuit aplican herramientas de OpenAI a tareas defensivas.",
          "OpenAI y AWS amplían su alianza en seguridad.",
          "La Comisión Europea lanza un reto sobre ciberseguridad con IA."
        ],
        "contexto": "Este texto es un análisis de AI PULSE elaborado a partir de varias fuentes primarias. Las cifras de cada caso proceden de las empresas implicadas.",
        "categoria": "empresas",
        "etiquetas": [
          "OpenAI",
          "Mozilla",
          "ciberseguridad",
          "Comisión Europea",
          "empresas"
        ],
        "fuente": "Análisis de AI PULSE",
        "tipoFuente": "analisis",
        "urlFuente": "https://openai.com/business/customer-stories/mozilla-firefox-security/",
        "fuentesAdicionales": [
          {
            "nombre": "OpenAI · Caso de cliente de GoDaddy",
            "url": "https://openai.com/business/customer-stories/godaddy/"
          },
          {
            "nombre": "OpenAI · Caso de cliente de Intuit",
            "url": "https://openai.com/business/customer-stories/intuit/"
          },
          {
            "nombre": "OpenAI · Alianza ampliada con AWS en re:Invent",
            "url": "https://openai.com/index/openai-aws-reinvent-2026/"
          },
          {
            "nombre": "Comisión Europea · Reto sobre ciberseguridad con IA",
            "url": "https://digital-strategy.ec.europa.eu/en/news/commission-launches-challenge-ai-powered-cybersecurity"
          }
        ],
        "fechaPublicacion": "2026-12-11",
        "fechaVerificacion": "2026-12-13",
        "imagen": "img/noticias/n016.svg",
        "altImagen": "Ilustración de un escudo hexagonal formado por líneas de circuito.",
        "creditoImagen": "Ilustración vectorial original de AI PULSE. No es una fotografía del acontecimiento.",
        "destacada": false,
        "ultimaHora": true
      },
      {
        "id": "n017",
        "titular": "OpenAI amplía acuerdos con el sector público de California, Millennium y Mazda",
        "subtitulo": "La compañía rebaja el precio de ChatGPT Enterprise para las administraciones californianas y explora el diseño de automóviles con agentes de IA.",
        "contenido": [
          "OpenAI anunció el 4 de diciembre de 2026 que las agencias estatales y locales de California que cumplan los requisitos podrán contratar ChatGPT Enterprise sin cuota mensual de plataforma por usuario y con un 50 % de descuento en el uso.",
          "El 8 de diciembre comunicó un acuerdo plurianual con la firma Millennium que amplía su acceso a ChatGPT y Codex. Según OpenAI, sus ingenieros seguirán trabajando con los equipos de Millennium.",
          "Un día después, OpenAI y Mazda explicaron cómo exploran el uso de agentes de IA en el diseño de automóviles, con simulaciones para probar componentes ante choques y mejorar la aerodinámica.",
          "Los tres anuncios proceden de publicaciones corporativas de OpenAI. En el momento de la verificación, AI PULSE no había encontrado cobertura independiente de estos acuerdos."
        ],
        "puntosClave": [
          "California: ChatGPT Enterprise sin cuota por usuario y con un 50 % de descuento.",
          "Acuerdo plurianual con Millennium para ChatGPT y Codex.",
          "Mazda explora agentes de IA para el diseño de vehículos."
        ],
        "contexto": "Los acuerdos con administraciones públicas y grandes empresas son uno de los principales indicadores de la adopción de la IA generativa en entornos profesionales.",
        "categoria": "empresas",
        "etiquetas": [
          "OpenAI",
          "sector público",
          "California",
          "Mazda",
          "empresas"
        ],
        "fuente": "OpenAI",
        "tipoFuente": "anuncio",
        "urlFuente": "https://openai.com/index/expanding-ai-access-california-government/",
        "fuentesAdicionales": [
          {
            "nombre": "OpenAI · Acuerdo con Millennium",
            "url": "https://openai.com/index/millennium-expands-openai-access/"
          },
          {
            "nombre": "OpenAI · Mazda y el diseño de automóviles",
            "url": "https://openai.com/index/mazda-openai-automotive-design-astra/"
          }
        ],
        "fechaPublicacion": "2026-12-04",
        "fechaVerificacion": "2026-12-13",
        "imagen": "img/noticias/n017.svg",
        "altImagen": "Ilustración de un apretón de manos estilizado formado por líneas geométricas.",
        "creditoImagen": "Ilustración vectorial original de AI PULSE. No es una fotografía del acontecimiento.",
        "destacada": false,
        "ultimaHora": false
      }
    ]
  },
  "modelos": {
    "actualizado": "2026-12-13",
    "nota": "Las cifras de rendimiento son las comunicadas por cada organización y no constituyen una evaluación independiente.",
    "modelos": [
      {
        "id": "m01",
        "nombre": "GPT-6.3 Astra",
        "organizacion": "OpenAI",
        "fechaLanzamiento": "2026-12-11",
        "tipo": "lenguaje",
        "acceso": "API y aplicación",
        "pesosAbiertos": false,
        "caracteristica": "Modelo insignia para programación, trabajo profesional y diseño, con modo persistente de hasta 24 horas.",
        "dato": "67,3 % en Terminal-Bench 4.1 (según OpenAI)",
        "url": "https://openai.com/index/introducing-gpt-6-3-astra/",
        "noticia": "n001"
      },
      {
        "id": "m02",
        "nombre": "Gemini Transcribe 1",
        "organizacion": "Google",
        "fechaLanzamiento": "2026-12-10",
        "tipo": "voz",
        "acceso": "API",
        "pesosAbiertos": false,
        "caracteristica": "Transcripción por lotes en 93 idiomas y grabaciones de hasta ocho horas; incluye la variante Live 1 en tiempo real.",
        "dato": "2,2 % de tasa de error por palabra (según Google)",
        "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/",
        "noticia": "n006"
      },
      {
        "id": "m03",
        "nombre": "AlphaFold Kinome",
        "organizacion": "Google DeepMind",
        "fechaLanzamiento": "2026-12-10",
        "tipo": "ciencia",
        "acceso": "Base de datos pública",
        "pesosAbiertos": false,
        "caracteristica": "Predice qué quinasas actúan sobre cada sitio de una proteína; basado en AlphaFold 3.",
        "dato": "Más de 150 millones de predicciones en seis especies",
        "url": "https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/",
        "noticia": "n008"
      },
      {
        "id": "m04",
        "nombre": "Nano Banana 3",
        "organizacion": "Google DeepMind",
        "fechaLanzamiento": "2026-12-08",
        "tipo": "imagen",
        "acceso": "API y aplicación",
        "pesosAbiertos": false,
        "caracteristica": "Generación y edición de imágenes por capas, con exportación en SVG y texto editable.",
        "dato": "Resolución nativa 1K y 2K, escalado hasta 8K",
        "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/",
        "noticia": "n007"
      },
      {
        "id": "m05",
        "nombre": "Mistral Crash Dynamics",
        "organizacion": "Mistral AI",
        "fechaLanzamiento": "2026-12-03",
        "tipo": "ciencia",
        "acceso": "Versión preliminar",
        "pesosAbiertos": false,
        "caracteristica": "Modelo fundacional de física que predice la deformación de un vehículo en un choque frontal. Pesos abiertos anunciados para enero de 2027.",
        "dato": "1500 millones de parámetros en su versión más grande",
        "url": "https://mistral.ai/news/mistral-crash-dynamics/",
        "noticia": "n011"
      },
      {
        "id": "m06",
        "nombre": "Gemini 4 Live",
        "organizacion": "Google",
        "fechaLanzamiento": "2026-12-02",
        "tipo": "voz",
        "acceso": "API y aplicación",
        "pesosAbiertos": false,
        "caracteristica": "Conversación por voz en tiempo real; su variante Live Translate traduce más de 70 idiomas.",
        "dato": "0,39 s de latencia inicial (según Google)",
        "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/",
        "noticia": "n005"
      },
      {
        "id": "m07",
        "nombre": "CellGemma",
        "organizacion": "Google DeepMind",
        "fechaLanzamiento": "2026-12-01",
        "tipo": "ciencia",
        "acceso": "Pesos en Hugging Face",
        "pesosAbiertos": true,
        "caracteristica": "Predice la respuesta celular a fármacos y alteraciones genéticas. Licencia Apache 2.0, basado en Gemma 4 E4B.",
        "dato": "Entrenado con más de 564 millones de estados celulares",
        "url": "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/",
        "noticia": "n009"
      },
      {
        "id": "m08",
        "nombre": "Mistral Multimodal Embed",
        "organizacion": "Mistral AI",
        "fechaLanzamiento": "2026-11-30",
        "tipo": "embeddings",
        "acceso": "Pesos abiertos",
        "pesosAbiertos": true,
        "caracteristica": "Modelo de representaciones vectoriales para imágenes, vídeos y texto multilingüe.",
        "dato": "1200 millones de parámetros",
        "url": "https://mistral.ai/news/mistral-multimodal-embed/",
        "noticia": ""
      },
      {
        "id": "m09",
        "nombre": "Claude Fable 5.2",
        "organizacion": "Anthropic",
        "fechaLanzamiento": "2026-11-09",
        "tipo": "lenguaje",
        "acceso": "API y aplicación",
        "pesosAbiertos": false,
        "caracteristica": "Modelo de la familia Claude presentado junto a Claude Mythos 5.2.",
        "dato": "64,8 en el índice de Artificial Analysis v5.0.2 (citado por OpenAI)",
        "url": "https://www.anthropic.com/claude-fable-and-mythos-5-2",
        "noticia": ""
      },
      {
        "id": "m10",
        "nombre": "Claude Haiku 5.5",
        "organizacion": "Anthropic",
        "fechaLanzamiento": "2026-10-07",
        "tipo": "lenguaje",
        "acceso": "API y aplicación",
        "pesosAbiertos": false,
        "caracteristica": "Versión de la gama Haiku, la línea más ligera de modelos Claude.",
        "dato": "Anunciado en el blog oficial de Anthropic",
        "url": "https://www.anthropic.com/news",
        "noticia": ""
      }
    ]
  },
  "timeline": {
    "actualizado": "2026-12-13",
    "eventos": [
      {
        "fecha": "2026-07-27",
        "titulo": "Entra en vigor el AI Omnibus",
        "descripcion": "El paquete de modificaciones a la Ley de IA de la UE, propuesto el 19 de noviembre de 2025, entra en vigor en toda la Unión.",
        "categoria": "etica",
        "estado": "realizado",
        "url": "https://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force",
        "noticia": "n004"
      },
      {
        "fecha": "2026-08-02",
        "titulo": "Comienza la aplicación de la Ley de IA",
        "descripcion": "La Oficina de IA y las autoridades nacionales empiezan a hacer cumplir el Reglamento europeo de IA.",
        "categoria": "etica",
        "estado": "realizado",
        "url": "https://digital-strategy.ec.europa.eu/en/policies/european-approach-artificial-intelligence",
        "noticia": ""
      },
      {
        "fecha": "2026-10-07",
        "titulo": "Anthropic presenta Claude Haiku 5.5",
        "descripcion": "Nueva versión de la gama más ligera de modelos Claude.",
        "categoria": "modelos",
        "estado": "realizado",
        "url": "https://www.anthropic.com/news",
        "noticia": ""
      },
      {
        "fecha": "2026-11-09",
        "titulo": "Llegan Claude Fable 5.2 y Claude Mythos 5.2",
        "descripcion": "Anthropic presenta dos nuevos modelos de la familia Claude.",
        "categoria": "modelos",
        "estado": "realizado",
        "url": "https://www.anthropic.com/claude-fable-and-mythos-5-2",
        "noticia": ""
      },
      {
        "fecha": "2026-11-19",
        "titulo": "Anthropic empieza a cotizar en el Nasdaq",
        "descripcion": "Las acciones comienzan a negociarse con el símbolo ANT; la oferta cierra el 20 de noviembre.",
        "categoria": "empresas",
        "estado": "realizado",
        "url": "https://www.anthropic.com/news/ipo-close",
        "noticia": "n015"
      },
      {
        "fecha": "2026-12-01",
        "titulo": "Google DeepMind publica CellGemma",
        "descripcion": "Modelo abierto para predecir respuestas celulares, con licencia Apache 2.0.",
        "categoria": "investigacion",
        "estado": "realizado",
        "url": "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/",
        "noticia": "n009"
      },
      {
        "fecha": "2026-12-02",
        "titulo": "La UE prohíbe las aplicaciones de IA de «nudificación»",
        "descripcion": "Empieza a aplicarse la prohibición de la IA que genera contenido sexual no consentido y material de abuso sexual infantil.",
        "categoria": "etica",
        "estado": "realizado",
        "url": "https://digital-strategy.ec.europa.eu/en/news/eu-ban-ai-nudification-apps-starts-apply",
        "noticia": "n004"
      },
      {
        "fecha": "2026-12-02",
        "titulo": "Google lanza Gemini 4 Live",
        "descripcion": "Modelos de voz y traducción simultánea en tiempo real.",
        "categoria": "modelos",
        "estado": "realizado",
        "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/",
        "noticia": "n005"
      },
      {
        "fecha": "2026-12-03",
        "titulo": "Mistral presenta Crash Dynamics",
        "descripcion": "Modelo fundacional de física para simular choques de vehículos.",
        "categoria": "modelos",
        "estado": "realizado",
        "url": "https://mistral.ai/news/mistral-crash-dynamics/",
        "noticia": "n011"
      },
      {
        "fecha": "2026-12-05",
        "titulo": "Declaración conjunta de OpenAI y Anthropic sobre criptografía",
        "descripcion": "Ambas empresas informan de debilidades en parte de la criptografía de internet y adelantan su migración poscuántica.",
        "categoria": "etica",
        "estado": "realizado",
        "url": "https://www.anthropic.com/news/joint-statement-cryptography",
        "noticia": "n003"
      },
      {
        "fecha": "2026-12-08",
        "titulo": "Google DeepMind lanza Nano Banana 3",
        "descripcion": "Nuevo modelo de imagen con edición por capas y exportación en SVG.",
        "categoria": "herramientas",
        "estado": "realizado",
        "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/",
        "noticia": "n007"
      },
      {
        "fecha": "2026-12-10",
        "titulo": "Anthropic actualiza su evaluación de riesgos",
        "descripcion": "Eleva el riesgo de desalineación a «bajo» y retrasa hasta enero el preentrenamiento de su próximo modelo.",
        "categoria": "etica",
        "estado": "realizado",
        "url": "https://www.anthropic.com/news/risk-report-updates",
        "noticia": "n002"
      },
      {
        "fecha": "2026-12-10",
        "titulo": "AlphaFold Kinome y Gemini Transcribe 1",
        "descripcion": "Google DeepMind publica predicciones de señalización celular y Google lanza sus modelos de transcripción.",
        "categoria": "investigacion",
        "estado": "realizado",
        "url": "https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/",
        "noticia": "n008"
      },
      {
        "fecha": "2026-12-11",
        "titulo": "OpenAI lanza GPT-6.3 Astra",
        "descripcion": "Nuevo modelo insignia disponible en ChatGPT, Codex y la API.",
        "categoria": "modelos",
        "estado": "realizado",
        "url": "https://openai.com/index/introducing-gpt-6-3-astra/",
        "noticia": "n001"
      },
      {
        "fecha": "2026-12-12",
        "titulo": "Termina NeurIPS 2026 en Sídney",
        "descripcion": "Último día de la conferencia de aprendizaje automático, con eventos satélite en Atlanta y París.",
        "categoria": "investigacion",
        "estado": "realizado",
        "url": "https://blogs.nvidia.com/blog/neurips-open-models-research/",
        "noticia": "n012"
      },
      {
        "fecha": "2027-01-14",
        "titulo": "Fin de la prueba gratuita de dots en ChatGPT Enterprise",
        "descripcion": "OpenAI empezará a facturar los dots a los clientes de Enterprise.",
        "categoria": "herramientas",
        "estado": "previsto",
        "url": "https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/",
        "noticia": "n014"
      },
      {
        "fecha": "2027-12-02",
        "titulo": "Se aplican las normas de alto riesgo del anexo III",
        "descripcion": "Fecha aplazada por el AI Omnibus para los sistemas de IA de alto riesgo del anexo III.",
        "categoria": "etica",
        "estado": "previsto",
        "url": "https://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force",
        "noticia": "n004"
      },
      {
        "fecha": "2028-08-02",
        "titulo": "Alto riesgo en productos del anexo I",
        "descripcion": "Las normas para la IA integrada en productos como maquinaria, juguetes o ascensores empiezan a aplicarse.",
        "categoria": "etica",
        "estado": "previsto",
        "url": "https://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force",
        "noticia": "n004"
      }
    ]
  },
  "ubicaciones": {
    "actualizado": "2026-12-13",
    "nota": "Coordenadas aproximadas a nivel de sede, campus o recinto. Sirven para situar cada organización en el mapa, no como dirección postal.",
    "tipos": [
      {
        "id": "empresa",
        "nombre": "Empresas",
        "icono": "img/iconos/pin-empresa.svg"
      },
      {
        "id": "investigacion",
        "nombre": "Centros de investigación",
        "icono": "img/iconos/pin-investigacion.svg"
      },
      {
        "id": "institucion",
        "nombre": "Instituciones",
        "icono": "img/iconos/pin-institucion.svg"
      },
      {
        "id": "evento",
        "nombre": "Acontecimientos",
        "icono": "img/iconos/pin-evento.svg"
      }
    ],
    "ubicaciones": [
      {
        "id": "u01",
        "nombre": "OpenAI",
        "tipo": "empresa",
        "ciudad": "San Francisco (EE. UU.)",
        "lat": 37.7706,
        "lon": -122.3903,
        "descripcion": "Lanzó GPT-6.3 Astra el 11 de diciembre de 2026.",
        "noticia": "n001",
        "url": "https://openai.com/news/"
      },
      {
        "id": "u02",
        "nombre": "Anthropic",
        "tipo": "empresa",
        "ciudad": "San Francisco (EE. UU.)",
        "lat": 37.7887,
        "lon": -122.3967,
        "descripcion": "Actualizó su evaluación de riesgos el 10 de diciembre de 2026.",
        "noticia": "n002",
        "url": "https://www.anthropic.com/news"
      },
      {
        "id": "u03",
        "nombre": "Google",
        "tipo": "empresa",
        "ciudad": "Mountain View (EE. UU.)",
        "lat": 37.422,
        "lon": -122.0841,
        "descripcion": "Presentó Gemini 4 Live y Gemini Transcribe 1.",
        "noticia": "n005",
        "url": "https://blog.google/"
      },
      {
        "id": "u04",
        "nombre": "NVIDIA",
        "tipo": "empresa",
        "ciudad": "Santa Clara (EE. UU.)",
        "lat": 37.3707,
        "lon": -121.9638,
        "descripcion": "Llevó a NeurIPS 2026 una batería de modelos abiertos.",
        "noticia": "n012",
        "url": "https://blogs.nvidia.com/"
      },
      {
        "id": "u05",
        "nombre": "Google DeepMind",
        "tipo": "investigacion",
        "ciudad": "Londres (Reino Unido)",
        "lat": 51.5333,
        "lon": -0.1259,
        "descripcion": "Publicó AlphaFold Kinome, CellGemma y los modelos CANOS.",
        "noticia": "n008",
        "url": "https://deepmind.google/discover/blog/"
      },
      {
        "id": "u06",
        "nombre": "Francis Crick Institute",
        "tipo": "investigacion",
        "ciudad": "Londres (Reino Unido)",
        "lat": 51.5316,
        "lon": -0.1288,
        "descripcion": "Validó experimentalmente predicciones de AlphaFold Kinome.",
        "noticia": "n008",
        "url": "https://www.crick.ac.uk/"
      },
      {
        "id": "u07",
        "nombre": "EMBL-EBI",
        "tipo": "investigacion",
        "ciudad": "Hinxton (Reino Unido)",
        "lat": 52.0797,
        "lon": 0.1868,
        "descripcion": "Aloja la AlphaFold Database, que incorpora las predicciones de AlphaFold Kinome.",
        "noticia": "n008",
        "url": "https://www.ebi.ac.uk/"
      },
      {
        "id": "u08",
        "nombre": "Mistral AI",
        "tipo": "empresa",
        "ciudad": "París (Francia)",
        "lat": 48.8708,
        "lon": 2.3317,
        "descripcion": "Presentó Mistral Crash Dynamics el 3 de diciembre de 2026.",
        "noticia": "n011",
        "url": "https://mistral.ai/news"
      },
      {
        "id": "u09",
        "nombre": "Hugging Face",
        "tipo": "empresa",
        "ciudad": "Nueva York (EE. UU.)",
        "lat": 40.7128,
        "lon": -74.006,
        "descripcion": "Incorporó claves poscuánticas al acceso SSH de su plataforma.",
        "noticia": "n013",
        "url": "https://huggingface.co/blog"
      },
      {
        "id": "u10",
        "nombre": "Comisión Europea",
        "tipo": "institucion",
        "ciudad": "Bruselas (Bélgica)",
        "lat": 50.8436,
        "lon": 4.3823,
        "descripcion": "Aplica desde el 2 de diciembre la prohibición de las aplicaciones de «nudificación».",
        "noticia": "n004",
        "url": "https://digital-strategy.ec.europa.eu/en/news"
      },
      {
        "id": "u11",
        "nombre": "NIST",
        "tipo": "institucion",
        "ciudad": "Gaithersburg (EE. UU.)",
        "lat": 39.1336,
        "lon": -77.2167,
        "descripcion": "Responsable de los estándares de criptografía poscuántica, no afectados por las debilidades comunicadas el 5 de diciembre.",
        "noticia": "n003",
        "url": "https://www.nist.gov/"
      },
      {
        "id": "u12",
        "nombre": "Lawrence Berkeley National Laboratory",
        "tipo": "investigacion",
        "ciudad": "Berkeley (EE. UU.)",
        "lat": 37.8762,
        "lon": -122.2475,
        "descripcion": "Codesarrolló con NVIDIA el modelo atmosférico STRATA.",
        "noticia": "n012",
        "url": "https://www.lbl.gov/"
      },
      {
        "id": "u13",
        "nombre": "Pacific Northwest National Laboratory",
        "tipo": "investigacion",
        "ciudad": "Richland (EE. UU.)",
        "lat": 46.348,
        "lon": -119.278,
        "descripcion": "Codesarrolló con NVIDIA el modelo atmosférico STRATA.",
        "noticia": "n012",
        "url": "https://www.pnnl.gov/"
      },
      {
        "id": "u14",
        "nombre": "NeurIPS 2026",
        "tipo": "evento",
        "ciudad": "Sídney (Australia)",
        "lat": -33.8752,
        "lon": 151.1988,
        "descripcion": "Conferencia de aprendizaje automático celebrada hasta el 12 de diciembre de 2026.",
        "noticia": "n012",
        "url": "https://blogs.nvidia.com/blog/neurips-open-models-research/"
      },
      {
        "id": "u15",
        "nombre": "AWS re:Invent 2026",
        "tipo": "evento",
        "ciudad": "Las Vegas (EE. UU.)",
        "lat": 36.1212,
        "lon": -115.1697,
        "descripcion": "Escenario de la ampliación de la alianza entre OpenAI y AWS, el 1 de diciembre de 2026.",
        "noticia": "n016",
        "url": "https://openai.com/index/openai-aws-reinvent-2026/"
      },
      {
        "id": "u16",
        "nombre": "Mazda",
        "tipo": "empresa",
        "ciudad": "Hiroshima (Japón)",
        "lat": 34.3765,
        "lon": 132.5049,
        "descripcion": "Explora con OpenAI el diseño de automóviles con agentes de IA.",
        "noticia": "n017",
        "url": "https://openai.com/index/mazda-openai-automotive-design-astra/"
      },
      {
        "id": "u17",
        "nombre": "Universidad Alfonso X el Sabio",
        "tipo": "institucion",
        "ciudad": "Madrid (España)",
        "lat": 40.4326651,
        "lon": -3.7088895,
        "descripcion": "Universidad en la que se ha desarrollado AI PULSE. Coordenadas del ejemplo de Leaflet visto en clase.",
        "noticia": "",
        "url": "https://www.uax.com/"
      }
    ]
  }
};
