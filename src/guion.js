// Guion del vídeo «GamePulse · entrega final explicada».
// Cada escena: id, parte (0 = sin número), etiqueta (pastilla de arriba) y seg (frases).
// Cada frase es un «cue»: la escena anima cosas en c(i) = inicio de la frase i.
// Marcado {visible|hablado}: en subtítulos sale «visible»; la voz lee «hablado».
const PARTES = ["", "Qué es el éxito", "Los datos", "El modelo", "Las medidas", "Los 8 KPI",
  "Dashboard ejecutivo", "Dashboard Live Ops", "Preguntas de dirección", "Cinco insights",
  "Recomendaciones", "Conclusión", "Cómo defenderlo"];

const GUION = [
{ id: "portada", parte: 0, etiqueta: "", seg: [
  "Esto es GamePulse, un videojuego online inventado para una práctica de {Power BI|Pauer Bi Ai}.",
  "Y la pregunta es solo una: ¿ha sido realmente un éxito la Temporada 4?",
  "Te explico, paso a paso y sin palabras raras, lo que ha entregado nuestro grupo, y al final, cómo defenderlo.",
]},
{ id: "historia", parte: 0, etiqueta: "La historia", seg: [
  "GamePulse se juega en PC, PlayStation y Xbox, en cuatro regiones del mundo.",
  "La Temporada 3 fue de septiembre a febrero. El 1 de marzo de 2026 empezó la Temporada 4, con una gran campaña para atraer jugadores.",
  "Y pasaron más cosas: el 5 de marzo, un pack de pago, el {Founder Pack|Fáunder Pack}; el 18, la versión 4.1; en abril, un parche; y el 5 de mayo, más servidores en Latinoamérica.",
  "Quédate con estas fechas: explican casi todo.",
]},
{ id: "reunion", parte: 0, etiqueta: "La reunión", seg: [
  "Tras unos meses, la empresa se reúne, y cada departamento dice una cosa.",
  "Marketing: «Tenemos muchos más jugadores».",
  "Finanzas: «Los ingresos han crecido».",
  "Soporte: «Las quejas han aumentado».",
  "Tecnología: «Hay problemas de rendimiento».",
  "Cada uno mira solo sus números. La dirección quiere una respuesta con datos. Ese es nuestro trabajo.",
]},
{ id: "kpi", parte: 0, etiqueta: "¿Qué es un KPI?", seg: [
  "Una palabra que vas a oír mucho: KPI, indicador clave.",
  "Si vas al gimnasio, decir «he ido mucho» no sirve: no se puede comprobar.",
  "Pero «he ido 12 días y mi meta eran 10» sí: es un número comparado con una meta.",
  "Y te ayuda a decidir: si cumples, sigues; si no, cambias algo. Eso es un KPI.",
]},
// ───────── PARTE 1
{ id: "p1", parte: 1, etiqueta: "", titulo: true, seg: ["Parte 1. Qué es el éxito."] },
{ id: "exito", parte: 1, etiqueta: "Business Understanding", seg: [
  "Lo primero fue definir «éxito». La dirección quiere saber si el crecimiento es real, si es sostenido y si es sano.",
  "Así que el grupo lo convirtió en cuatro condiciones que se tienen que cumplir a la vez.",
  "Uno: crecimiento real. Más jugadores y más ingresos netos por mes.",
  "Dos: sostenido. Que los nuevos se queden y acaben comprando.",
  "Tres: calidad técnica. Pocos crashes, cuando el juego se cierra de golpe, y poca latencia, el lag.",
  "Y cuatro: soporte y monetización sanos. Pocas quejas y pocos reembolsos.",
  "Dos KPI por condición: ocho KPI. Y si una condición va muy bien, no compensa que otra vaya mal.",
]},
{ id: "preguntas", parte: 1, etiqueta: "Business Understanding", seg: [
  "Luego, la duda se convirtió en ocho preguntas, de la {P1|pe uno} a la {P8|pe ocho}.",
  "¿Hay más jugadores al mes? ¿Los nuevos se quedan? ¿Paga más gente, o cada uno gasta más? ¿Dónde y cuándo falla el juego?",
  "Ninguna es «¿cuántas sesiones hay?»: eso es contar, no investigar.",
  "Y cada público tendrá su dashboard: la dirección, el ejecutivo; Tecnología y Soporte, el de operaciones.",
]},
// ───────── PARTE 2
{ id: "p2", parte: 2, etiqueta: "", titulo: true, seg: ["Parte 2. Los datos."] },
{ id: "hechos", parte: 2, etiqueta: "Data Understanding", seg: [
  "Los datos vienen en tablas de dos tipos.",
  "Las de hechos son como el registro de llamadas del móvil: una fila por cada cosa que pasa. Miles de filas.",
  "Las de dimensiones son como la agenda: una fila por persona o cosa, con su descripción.",
  "El registro dice «llamada al número tal»; la agenda dice que ese número es tu madre. Juntas, tienes la historia.",
]},
{ id: "granularidad", parte: 2, etiqueta: "Data Understanding", seg: [
  "Primera palabra clave: granularidad. Qué representa una fila.",
  "En sesiones, una fila es una sesión de juego: 290.000.",
  "En compras, una compra: 52.000.",
  "En soporte, un ticket, una queja: 22.000.",
  "Como cada tabla cuenta una cosa distinta, no se unen entre sí: se cruzan por lo que comparten, como la fecha, la plataforma o la región.",
  "Y el grupo comprobó que estaban limpias: sin claves repetidas, sin duplicados, y ninguna de las 19 claves externas rota.",
]},
{ id: "limitaciones", parte: 2, etiqueta: "Data Understanding", seg: [
  "Los datos tienen trampas, y el informe dice qué se hizo con cada una.",
  "La gorda: la Temporada 3 dura seis meses y la 4, solo cuatro. Comparar totales es injusto, así que siempre se comparan medias por mes, o porcentajes.",
  "Hay 516 compradores sin ninguna sesión: la conversión se calcula con compradores distintos entre jugadores activos.",
  "Las compras no traen la versión: se deduce por la fecha. Los {FPS|efe pe ese} solo se comparan dentro de cada plataforma.",
  "Y como no hay costes, no se calcula si sale rentable.",
]},
// ───────── PARTE 3
{ id: "p3", parte: 3, etiqueta: "", titulo: true, seg: ["Parte 3. El modelo."] },
{ id: "pkfk", parte: 3, etiqueta: "Modelo de datos", seg: [
  "Para cruzar tablas hay que conectarlas con claves.",
  "La clave principal, la {PK|pe ka}, identifica cada fila sin repetirse: en plataformas, {PL01|pe ele cero uno} es PC, una sola vez.",
  "La clave externa, la {FK|efe ka}, es esa columna dentro de un hecho: en sesiones, {PL01|pe ele cero uno} sale miles de veces.",
  "Por eso las relaciones son de varios a uno.",
  "Y el filtro va en un solo sentido: si eliges PC, se filtran sus sesiones, compras y tickets.",
]},
{ id: "modelo", parte: 3, etiqueta: "Modelo de datos", seg: [
  "El modelo tiene forma de constelación: tres hechos en el centro que comparten dimensiones.",
  "Seis comunes: calendario, jugadores, plataformas, regiones, temporadas y versiones. Y dos propias: los modos, solo para sesiones, y el contenido, solo para compras.",
  "Este es el modelo real en Power BI: los hechos en medio, las dimensiones arriba y abajo.",
  "21 relaciones, todas de varios a uno y en un solo sentido, sin ambigüedades. Y el calendario, marcado como tabla de fechas.",
]},
// ───────── PARTE 4
{ id: "p4", parte: 4, etiqueta: "", titulo: true, seg: ["Parte 4. Las medidas."] },
{ id: "medidas", parte: 4, etiqueta: "Medidas DAX", seg: [
  "Una medida es una fórmula en {DAX|dax} que se recalcula cada vez que filtras.",
  "Se pedían 10. El grupo hizo unas 30 medidas base, en carpetas,",
  "y encima, variantes automáticas: valor de la Temporada 3, de la 4, variación, meta, si cumple y color. 134 en total.",
  "Y todas se comprobaron por otro camino, con Python: 40 de 40 valores idénticos.",
]},
{ id: "tasas", parte: 4, etiqueta: "Medidas DAX", seg: [
  "La idea más importante: tasas, no totales.",
  "La tasa de crashes es sesiones con crash entre todas las sesiones.",
  "El PC acumula el 71 % de los crashes de la Temporada 4.",
  "Parece un desastre, pero también tiene el 43 % de las sesiones. Más juego, más crashes.",
  "La suma dice cuántos; la tasa, con qué frecuencia. Son preguntas distintas.",
]},
{ id: "comprador", parte: 4, etiqueta: "Medidas DAX", seg: [
  "Otra trampa: compra no es comprador.",
  "Hay 52.000 compras, pero solo 3.853 compradores. Uno solo hizo 229 compras.",
  "Por eso las compras se cuentan con {COUNTROWS|caunt rous}, y los compradores con {DISTINCTCOUNT|distinct caunt}.",
  "Y los ingresos, siempre netos: lo cobrado menos lo reembolsado.",
]},
// ───────── PARTE 5
{ id: "p5", parte: 5, etiqueta: "", titulo: true, seg: ["Parte 5. Los ocho KPI."] },
{ id: "kpis", parte: 5, etiqueta: "KPI seleccionados", seg: [
  "Ocho KPI, dos por condición. La meta sale del fichero de objetivos o, si no hay, de la Temporada 3.",
  "Jugadores activos al mes: de 11.192 a 24.027. Cumple. Ingresos netos al mes: de 31.548 a 98.830 euros. Cumple.",
  "Conversión a pago: del 14,1 al 11,6 %, con meta de 13,1. No cumple. Nuevos que siguen al cuarto mes: del 34 al 66 %. Cumple.",
  "Crashes: del 1,52 al 2,36 %, bajo el máximo del 3. Cumple. Sesiones con latencia fuera del objetivo de su región: del 14,6 al 25,6 %. No cumple.",
  "Tickets por 1.000 sesiones: de 79 a 74, con meta de 60. No cumple. Reembolsos: del 2 al 2,5 %. Cumple.",
  "Cinco de ocho en objetivo.",
  "La latencia media global se descartó: cada región tiene su propio objetivo, y la media escondía el problema de Latinoamérica.",
]},
// ───────── PARTE 6
{ id: "p6", parte: 6, etiqueta: "", titulo: true, seg: ["Parte 6. El dashboard ejecutivo."] },
{ id: "dash_ejec", parte: 6, etiqueta: "Dashboard ejecutivo", seg: [
  "El primer dashboard es para la dirección. Se lee de arriba abajo.",
  "La pregunta y el veredicto: éxito parcial, cinco de ocho.",
  "Lo que dijo cada departamento frente a los datos: Marketing, cierto; Finanzas, con riesgo; Soporte, solo en apariencia; Tecnología, cierto y localizado.",
  "El cuadro de los ocho KPI, y cuatro tendencias por mes con títulos que dicen la conclusión.",
  "Abajo, reembolsos por contenido, retención por canal y los eventos.",
  "Y sin segmentadores: la dirección no toca nada y lo entiende en menos de un minuto.",
]},
// ───────── PARTE 7
{ id: "p7", parte: 7, etiqueta: "", titulo: true, seg: ["Parte 7. El dashboard de {Live Operations|laif operéishons}."] },
{ id: "dash_ops", parte: 7, etiqueta: "Dashboard Live Operations", seg: [
  "El segundo es para Tecnología y Soporte: si hay un problema, ¿dónde, cuándo y en qué contexto?",
  "Arriba, filtros con botones y siete indicadores con su meta.",
  "¿Cuándo? La línea de crashes por mes, que baja a días con el {drill-down|dril dáun}.",
  "¿Dónde? Dos mapas de calor: versión por plataforma, y región por mes. Más color, peor.",
  "Un clic en PC con la 4.1, el 7,90 %, filtra todo el panel: el pico es del PC, sube a la vez que los tickets de rendimiento, y afecta a todos los modos.",
  "Y abajo, el contexto: modos de juego, tickets por categoría y eventos.",
]},
// ───────── PARTE 8
{ id: "p8", parte: 8, etiqueta: "", titulo: true, seg: ["Parte 8. Las preguntas de la dirección."] },
{ id: "pd1", parte: 8, etiqueta: "Preguntas de dirección", seg: [
  "Primera: más actividad y más ingresos, ¿basta para hablar de éxito?",
  "No. Solo demuestra la primera condición. Por mes y en neto, sí crece: más 115 % de jugadores e ingresos {×3,1|por 3,1}.",
  "Pero en abril los crashes llegaron al 3,17 %, y los tickets superaron la meta los cuatro meses.",
  "Segunda: una plataforma tiene más incidencias, ¿funciona peor? No necesariamente: con más jugadores, hay más incidencias.",
  "Hay que dividir. El PC sí está peor, 3,86 % frente al 1,15 % de PlayStation. Pero antes de la 4.1 estaba en el 1,7. No es la plataforma: es una versión.",
]},
{ id: "pd3", parte: 8, etiqueta: "Preguntas de dirección", seg: [
  "Tercera: una región concentra problemas de conexión. ¿Qué hay que saber antes de actuar?",
  "Normalizar: Latinoamérica tiene el 24 % de las sesiones, pero el 34 % de los tickets de conectividad. Y usar su objetivo, 95 milisegundos.",
  "Cuándo: el 93 % de sus sesiones lo superaron entre marzo y el 4 de mayo, peor por la noche. Saturación.",
  "Las tres plataformas, igual: es el servidor. El resto de regiones, en 59: grupo de control. Y las sesiones diarias, por 2,8.",
  "Se amplió capacidad el 5 de mayo, y con todavía más jugadores, bajó de 117 a 87 milisegundos.",
]},
{ id: "pd4", parte: 8, etiqueta: "Preguntas de dirección", seg: [
  "Cuarta: un contenido con muchos ingresos, pero muchos reembolsos. ¿Funciona?",
  "El {Founder Pack|Fáunder Pack} es el segundo en dinero neto: 57.159 euros.",
  "Pero se devuelve un 10 %, frente al 1 a 3 % del resto, y se lleva el 48 % de todo lo reembolsado.",
  "Casi todo, en su primera semana. Funciona en dinero, pero falló en expectativas: hay que cambiar cómo se presenta, no retirarlo.",
]},
{ id: "pd5", parte: 8, etiqueta: "Preguntas de dirección", seg: [
  "Y quinta: el juego empeora tras una actualización. ¿Es la causa?",
  "En PC, los crashes pasan del 1,73 % con la 4.0 al 7,90 % con la 4.1. Luego, 4,49 con el parche, y 2,48 con la 4.2.",
  "Las consolas, con la misma versión, siguen entre el 1 y el 1,5 %. Son el grupo de control.",
  "Aun así, la respuesta honesta: asociación fuerte, no causalidad demostrada. Correlación no es causa.",
  "Para demostrarlo haría falta un experimento, como un test {A/B|a be}: unos jugadores con la 4.0 y otros con la 4.1 a la vez.",
]},
// ───────── PARTE 9
{ id: "p9", parte: 9, etiqueta: "", titulo: true, seg: ["Parte 9. Cinco insights."] },
{ id: "insights", parte: 9, etiqueta: "Cinco insights", seg: [
  "Un insight no describe un gráfico: tiene contexto, comparación, patrón y decisión.",
  "Uno: la crisis técnica fue de una versión en PC, no del crecimiento. Decisión: que el control de calidad pueda frenar un despliegue.",
  "Dos: Latinoamérica fue un cuello de botella de capacidad. Decisión: ampliar antes de cada campaña, no después.",
  "Tres: los ingresos crecen, pero los compradores suben un 79 % y los jugadores un 115 %. Decisión: convertir a los nuevos.",
  "Cuatro: un KPI en verde escondía un contenido en rojo, el {Founder Pack|Fáunder Pack}. Decisión: vigilar cada pack en su lanzamiento.",
  "Cinco: la retención mejora en todos los canales, entre el 65 y el 67 %. Decisión: repartir el presupuesto según el coste de captar.",
]},
// ───────── PARTE 10
{ id: "p10", parte: 10, etiqueta: "", titulo: true, seg: ["Parte 10. Tres recomendaciones."] },
{ id: "recos", parte: 10, etiqueta: "Recomendaciones", seg: [
  "Cada recomendación sigue la cadena: evidencia, recomendación y KPI de seguimiento.",
  "Una, Tecnología: la 4.1 multiplicó por 4,6 los crashes en PC. Lanzar cada versión primero al 5 % de los jugadores, y parar si los crashes pasan del 3 %.",
  "Dos, Infraestructura y Marketing: Latinoamérica tardó dos meses en recuperarse. Plan de capacidad por región antes de cada campaña, empezando por el {Free Weekend|Fri Uíkend}.",
  "Tres, Monetización: conversión bajo la meta y el {Founder Pack|Fáunder Pack} con la mitad de los reembolsos. Ofertas de primera compra y vista previa de los packs.",
]},
// ───────── PARTE 11
{ id: "p11", parte: 11, etiqueta: "", titulo: true, seg: ["Parte 11. La conclusión."] },
{ id: "conclusion", parte: 11, etiqueta: "Conclusión", seg: [
  "Seis perspectivas. Negocio y producto: crecen y retienen el doble.",
  "Monetización: conversión a la baja. Tecnología: dos crisis, localizadas y corregidas.",
  "Operaciones: tickets sobre la meta, con pico de 109 en marzo y 61 en junio. Y experiencia: marzo y abril, malos para PC y Latinoamérica.",
  "Veredicto: éxito parcial. El crecimiento llegó antes que la capacidad técnica y de soporte.",
  "Será un éxito pleno si la conversión vuelve al 13,1 %, los tickets bajan de 60, y el PC recupera sus crashes de antes.",
]},
// ───────── PARTE 12
{ id: "p12", parte: 12, etiqueta: "", titulo: true, seg: ["Y para acabar: cómo defenderlo."] },
{ id: "defensa1", parte: 12, etiqueta: "Defensa oral", seg: [
  "La defensa dura de cinco a siete minutos. Un orden que funciona:",
  "la respuesta, las cuatro condiciones, el dashboard ejecutivo, el clic en PC con la 4.1, y las recomendaciones.",
  "Y las preguntas que te puede hacer el profesor.",
]},
{ id: "defensa2", parte: 12, etiqueta: "Preguntas del profesor", seg: [
  "¿Por qué no unís las tablas de hechos? Por su granularidad distinta: se duplicarían cifras.",
  "¿Por qué un solo sentido? Para que el filtro no llegue por dos caminos.",
  "¿Por qué medias mensuales? Porque las temporadas no duran lo mismo.",
  "¿Cómo sabéis que las medidas están bien? Python: 40 de 40.",
  "¿La 4.1 causó los crashes? Asociación fuerte, no causalidad: faltaría un test {A/B|a be}.",
  "¿Por qué éxito parcial? Cinco de ocho, y una condición no compensa otra.",
]},
{ id: "cierre", parte: 0, etiqueta: "Resumen", seg: [
  "Datos, métricas, KPI, insights y decisiones: ese es el camino. Si lo entiendes, sabes defenderlo. Mucha suerte.",
]},
];
if (typeof module !== "undefined") module.exports = { GUION, PARTES };
