// BORRADOR: primera versión, más larga, del guion. No es compatible con las escenas actuales (otro
// número de frases por escena y una escena «defensa3» que no existe). Se guarda como referencia.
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
  "La pregunta que teníamos que responder es solo una: ¿ha sido realmente un éxito la Temporada 4?",
  "En este vídeo te explico, paso a paso y sin palabras raras, lo que ha entregado nuestro grupo: el informe, el modelo, las medidas y los dos dashboards.",
  "Y al final, cómo defenderlo delante del profesor.",
]},
{ id: "historia", parte: 0, etiqueta: "La historia", seg: [
  "Primero, la historia. GamePulse se juega en PC, PlayStation y Xbox, en cuatro regiones del mundo.",
  "La Temporada 3 fue de septiembre a febrero. El 1 de marzo de 2026 empezó la Temporada 4, con contenido nuevo y una gran campaña para atraer jugadores.",
  "Pero en esos meses pasaron más cosas. El 5 de marzo salió un pack de pago, el {Founder Pack|Fáunder Pack}. El 18 de marzo, la versión 4.1 del juego. El 12 de abril, un parche, la 4.1.2.",
  "Y el 5 de mayo se ampliaron los servidores de Latinoamérica y salió la versión 4.2.",
  "Quédate con estas fechas, porque van a explicar casi todo.",
]},
{ id: "reunion", parte: 0, etiqueta: "La reunión", seg: [
  "Tras unos meses de Temporada 4, la empresa se reúne. Y cada departamento dice una cosa distinta.",
  "Marketing: «¡Es un éxito! Tenemos muchos más jugadores».",
  "Finanzas: «Los ingresos han crecido. La estrategia funciona».",
  "Soporte: «Las quejas han aumentado».",
  "Y Tecnología: «Hay problemas de rendimiento en algunas plataformas y regiones».",
  "¿Quién tiene razón? Cada uno mira solo sus números. La dirección quiere una respuesta con datos, y una herramienta para seguir vigilándolo. Ese es nuestro trabajo.",
]},
{ id: "kpi", parte: 0, etiqueta: "¿Qué es un KPI?", seg: [
  "Antes de seguir, una palabra que vas a oír todo el rato: KPI. Significa indicador clave.",
  "Imagina que vas al gimnasio. Decir «he ido mucho» no sirve de nada: no se puede comprobar.",
  "En cambio, «este mes he ido 12 días y mi meta eran 10» sí es útil: es un número, comparado con una meta.",
  "Y te ayuda a decidir: si cumples, sigues igual; si no, cambias algo.",
  "Eso es un KPI: un número, con una meta, que sirve para tomar una decisión. Métricas puede haber cientos; KPI, solo unos pocos.",
]},
// ───────── PARTE 1
{ id: "p1", parte: 1, etiqueta: "", titulo: true, seg: ["Parte 1. Qué entendemos por éxito."] },
{ id: "exito", parte: 1, etiqueta: "Business Understanding", seg: [
  "Lo primero fue decidir qué significa «éxito». Si no lo defines antes, cada uno lo interpreta a su manera.",
  "La dirección quiere saber si el crecimiento es real: comparando periodos equivalentes y con el dinero que de verdad se queda la empresa.",
  "Si es sostenido: que no sea solo un pico por la campaña.",
  "Y si es sano: que no se haya conseguido a costa de que el juego funcione peor o de que el soporte se desborde.",
  "Con eso, el grupo definió el éxito como cuatro condiciones que se tienen que cumplir a la vez.",
  "Uno: crecimiento real. Más jugadores y más ingresos netos por mes.",
  "Dos: crecimiento sostenido. Que los nuevos se queden y acaben comprando.",
  "Tres: calidad técnica. Pocos crashes, que es cuando el juego se cierra de golpe, y poca latencia, que es el retraso de la conexión, el lag.",
  "Y cuatro: soporte y monetización sanos. Pocas quejas y pocos reembolsos.",
  "Cada condición se mide con dos KPI. Cuatro por dos: ocho KPI. Y una regla: si una condición va muy bien, no compensa que otra vaya mal.",
]},
{ id: "preguntas", parte: 1, etiqueta: "Business Understanding", seg: [
  "Después, el grupo convirtió la duda en ocho preguntas concretas, de la {P1|pe uno} a la {P8|pe ocho}.",
  "Por ejemplo: ¿hay más jugadores al mes que en la Temporada 3? ¿Los nuevos siguen jugando? ¿Crecen los ingresos porque paga más gente, o porque cada uno gasta más?",
  "¿Dónde y cuándo falla el juego: en qué plataforma, región o versión? ¿Crecen las quejas más que la actividad?",
  "Fíjate en que ninguna es «¿cuántas sesiones hay?». Eso es contar, no investigar. Una buena pregunta compara y lleva a una decisión.",
  "Y pensamos en quién usará el resultado. Dirección, Marketing y Finanzas mirarán el dashboard ejecutivo. Tecnología, {Live Ops|laif ops} y Soporte, el de operaciones.",
]},
// ───────── PARTE 2
{ id: "p2", parte: 2, etiqueta: "", titulo: true, seg: ["Parte 2. Los datos."] },
{ id: "hechos", parte: 2, etiqueta: "Data Understanding", seg: [
  "Vamos con los datos. Nos dieron un montón de tablas en ficheros {CSV|ce ese uve}, y hay dos tipos.",
  "Las tablas de hechos son como el registro de llamadas del móvil: una fila por cada cosa que pasa. Miles y miles de filas.",
  "Las tablas de dimensiones son como la agenda de contactos: una fila por cada persona o cosa, con su descripción. Pocas filas.",
  "El registro dice «llamada al número tal, cinco minutos». La agenda dice que ese número es tu madre. Juntas, tienes la historia completa.",
  "En GamePulse hay tres tablas de hechos: sesiones de juego, compras y tickets de soporte. Y dimensiones como jugadores, plataformas, regiones, versiones o el calendario.",
]},
{ id: "granularidad", parte: 2, etiqueta: "Data Understanding", seg: [
  "Aquí aparece la primera palabra importante: granularidad. Es, simplemente, qué representa una fila.",
  "En la tabla de sesiones, una fila es una sesión de juego. Hay 290.000.",
  "En la de compras, una fila es una compra: 52.000.",
  "Y en la de soporte, una fila es un ticket, una queja: 22.000.",
  "Como cada tabla cuenta una cosa distinta, nunca se unen directamente entre sí. Se cruzan a través de lo que comparten: la fecha, el jugador, la plataforma o la región.",
  "Y antes de nada, el grupo comprobó que los datos estaban limpios: claves sin repetir, ninguna fila duplicada, y ninguna de las 19 claves externas apuntando a algo que no existe.",
]},
{ id: "limitaciones", parte: 2, etiqueta: "Data Understanding", seg: [
  "Los datos también tienen trampas. El grupo las apuntó, con lo que hizo en cada caso.",
  "La más importante: la Temporada 3 dura seis meses y la Temporada 4 solo cuatro. Si comparas totales, la 3 gana solo por durar más. Por eso siempre se comparan medias por mes, o porcentajes.",
  "Hay 516 compradores que no tienen ninguna sesión. Por eso la conversión se calcula como compradores distintos entre jugadores activos del mes.",
  "Las compras no dicen en qué versión del juego se hicieron: se deduce por la fecha.",
  "Los {FPS|efe pe ese}, las imágenes por segundo, dependen del aparato: las consolas van a unas 60 y el PC a unas 100. Así que solo se comparan dentro de la misma plataforma.",
  "Y no hay costes ni encuestas. Así que no se calcula si sale rentable, y el informe lo dice claramente.",
]},
// ───────── PARTE 3
{ id: "p3", parte: 3, etiqueta: "", titulo: true, seg: ["Parte 3. El modelo de datos."] },
{ id: "pkfk", parte: 3, etiqueta: "Modelo de datos", seg: [
  "Para que Power BI pueda cruzar las tablas, hay que conectarlas. Y para eso sirven las claves.",
  "La clave principal, o {PK|pe ka}, es la columna que identifica cada fila sin repetirse. En la tabla de plataformas, {PL01|pe ele cero uno} es PC, y aparece una sola vez.",
  "La clave externa, o {FK|efe ka}, es esa misma columna dentro de una tabla de hechos. En las sesiones, {PL01|pe ele cero uno} aparece miles de veces: una por cada sesión jugada en PC.",
  "Por eso las relaciones son de varios a uno: muchas filas de hechos apuntan a una sola fila de la dimensión.",
  "Y el filtro va en un solo sentido: de la dimensión al hecho. Si eliges PC, se filtran sus sesiones, sus compras y sus tickets. Nunca al revés.",
]},
{ id: "modelo", parte: 3, etiqueta: "Modelo de datos", seg: [
  "Con eso, el grupo montó el modelo. Tiene forma de constelación: tres tablas de hechos en el centro que comparten las mismas dimensiones.",
  "Seis dimensiones comunes: calendario, jugadores, plataformas, regiones, temporadas y versiones.",
  "Y dos propias: los modos de juego solo filtran sesiones, y el contenido solo filtra compras. Los eventos cuelgan del calendario, para saber qué pasó cada día.",
  "Este es el modelo real en Power BI. En la fila del medio, los tres hechos. Arriba y abajo, las seis dimensiones compartidas. A los lados, las propias y las tablas de apoyo.",
  "En total, 21 relaciones, todas de varios a uno y con filtro en un solo sentido. Ninguna ambigua ni bidireccional. Y el calendario está marcado como tabla de fechas.",
]},
// ───────── PARTE 4
{ id: "p4", parte: 4, etiqueta: "", titulo: true, seg: ["Parte 4. Las medidas."] },
{ id: "medidas", parte: 4, etiqueta: "Medidas DAX", seg: [
  "Una medida es una fórmula que Power BI recalcula cada vez que filtras algo. Se escriben en un lenguaje llamado {DAX|dax}.",
  "El enunciado pedía al menos 10. El grupo creó unas 30 medidas base, ordenadas en carpetas: actividad, monetización, calidad técnica, soporte y contexto.",
  "Encima, unas variantes automáticas: el valor de la Temporada 3, el de la 4, la variación, la meta, si cumple y el color de cada KPI. En total, 134 medidas.",
  "Y algo que da mucha confianza: los resultados se comprobaron por otro camino, con Python, leyendo directamente los {CSV|ce ese uve}. 40 de 40 valores idénticos.",
  "Porque que Power BI enseñe un número no significa que sea correcto.",
]},
{ id: "tasas", parte: 4, etiqueta: "Medidas DAX", seg: [
  "Ahora, la idea más importante de la práctica: tasas, no totales.",
  "La tasa de crashes es el número de sesiones en las que el juego se cerró de golpe, dividido entre todas las sesiones.",
  "¿Por qué no contar los crashes y ya está? Mira: el PC acumula el 71 % de todos los crashes de la Temporada 4.",
  "Parece un desastre. Pero es que el PC también tiene el 43 % de las sesiones. Si se juega más, hay más crashes, aunque el juego funcione igual.",
  "Para comparar de verdad, hay que dividir. La suma responde a «¿cuántos?». La tasa responde a «¿con qué frecuencia?». Son preguntas distintas.",
]},
{ id: "comprador", parte: 4, etiqueta: "Medidas DAX", seg: [
  "Segunda trampa: una compra no es un comprador.",
  "Hay 52.000 compras, pero solo 3.853 personas distintas que compraron. Un solo jugador llegó a hacer 229 compras.",
  "Si para la conversión se contaran compras en lugar de personas, saldría un porcentaje absurdo. Por eso las compras se cuentan con {COUNTROWS|caunt rous} y los compradores con {DISTINCTCOUNT|distinct caunt}.",
  "Y tercera: los ingresos, siempre netos. Lo cobrado menos lo devuelto en reembolsos. Es el dinero que de verdad se queda la empresa.",
]},
// ───────── PARTE 5
{ id: "p5", parte: 5, etiqueta: "", titulo: true, seg: ["Parte 5. Los ocho KPI."] },
{ id: "kpis", parte: 5, etiqueta: "KPI seleccionados", seg: [
  "De todas las métricas, solo ocho se convierten en KPI: dos por condición. La meta sale del fichero de objetivos y, cuando no hay, la referencia es la Temporada 3.",
  "Condición uno. Jugadores activos al mes: de 11.192 a 24.027, con meta de 14.841. Cumple. Ingresos netos al mes: de 31.548 a 98.830 euros. Cumple de sobra.",
  "Condición dos. Conversión a pago, el porcentaje de jugadores que compra algo: baja del 14,1 al 11,6 %, y la meta es 13,1. No cumple. Nuevos que siguen jugando al cuarto mes: del 34,4 al 65,6 %. El doble. Cumple.",
  "Condición tres. Tasa de crashes: del 1,52 al 2,36 %, por debajo del máximo, que es 3. Cumple. Sesiones con latencia por encima del objetivo de su región: del 14,6 al 25,6 %. No cumple.",
  "Condición cuatro. Tickets por cada 1.000 sesiones: de 79,2 a 74,2, pero la meta es 60. No cumple. Tasa de reembolso: del 2 al 2,5 %, por debajo del 4. Cumple.",
  "Resultado: cinco de ocho KPI en objetivo.",
  "Y cada KPI sirve para decidir algo. Los crashes, si retirar o corregir una versión. La latencia, si ampliar servidores en una región. Los tickets, cuánta gente poner en soporte.",
  "También hay métricas descartadas como KPI. La latencia media global escondía el problema de Latinoamérica, porque cada región tiene su propio objetivo: Europa, 65 milisegundos; Latinoamérica, 95. Por eso se cambió por el porcentaje de sesiones fuera del objetivo de su región.",
]},
// ───────── PARTE 6
{ id: "p6", parte: 6, etiqueta: "", titulo: true, seg: ["Parte 6. El dashboard ejecutivo."] },
{ id: "dash_ejec", parte: 6, etiqueta: "Dashboard ejecutivo", seg: [
  "Ahora, los dashboards. El primero es para la dirección, y responde a: ¿cómo funciona el juego como negocio y como producto?",
  "Se lee de arriba abajo. Arriba, la pregunta y el veredicto: éxito parcial, cinco de ocho.",
  "Debajo, lo que dijo cada departamento frente a lo que dicen los datos. Marketing: cierto. Finanzas: cierto, con riesgo. Soporte: solo en apariencia. Tecnología: cierto y localizado.",
  "Luego, el cuadro de los ocho KPI, con la Temporada 3, la 4, la variación, la meta y si cumple.",
  "Cuatro tendencias por mes, una por condición, con títulos que dicen la conclusión en lugar de describir el gráfico. Por ejemplo: «El crecimiento es real y se sostiene».",
  "Después, dos hallazgos de negocio: los reembolsos por contenido y la retención por canal. Y abajo, un pie con los eventos, para entender cada pico.",
  "Una decisión de diseño: esta página no tiene segmentadores, ni filtros que tocar. La dirección no tiene que configurar nada, y la conclusión se lee en menos de un minuto.",
]},
// ───────── PARTE 7
{ id: "p7", parte: 7, etiqueta: "", titulo: true, seg: ["Parte 7. El dashboard de {Live Operations|laif operéishons}."] },
{ id: "dash_ops", parte: 7, etiqueta: "Dashboard Live Operations", seg: [
  "El segundo dashboard es para Tecnología, {Live Ops|laif ops} y Soporte. Su pregunta: si hay un problema, ¿dónde, cuándo y en qué contexto?",
  "Arriba, los filtros: el periodo y dos filas de botones, por modo de juego y por tipo de incidencia, sin desplegables. Y siete indicadores operativos, cada uno con su meta.",
  "¿Cuándo? La línea mensual de crashes y desconexiones. Con la jerarquía del calendario se puede bajar de meses a días. Eso es el {drill-down|dril dáun}.",
  "¿Dónde? Dos mapas de calor. Uno cruza versión con plataforma, para los crashes. El otro, región con mes, para la latencia. Cuanto más intenso el color, peor.",
  "Y un clic en una celda filtra todo el panel. Por ejemplo, un clic en PC con la versión 4.1, el 7,90 %, muestra que el pico de abril es del PC, que coincide con más tickets de rendimiento, y que afecta a todos los modos de juego por igual.",
  "¿En qué contexto? La tabla por modo de juego, los tickets por categoría y la lista de eventos. Con un aviso importante: coincidir en el tiempo no demuestra la causa.",
]},
// ───────── PARTE 8
{ id: "p8", parte: 8, etiqueta: "", titulo: true, seg: ["Parte 8. Las preguntas de la dirección."] },
{ id: "pd1", parte: 8, etiqueta: "Preguntas de dirección", seg: [
  "La dirección hizo cinco preguntas. Primera: más actividad y más ingresos, ¿basta para hablar de éxito?",
  "Respuesta: no. Solo demuestra la primera condición, y hay que comprobarla bien: por mes y con ingresos netos. Hecho eso, sí: más 115 % de jugadores al mes, ingresos {×3,1|por 3,1}, y se juega más: de 1,4 a 2 sesiones por jugador y mes.",
  "Pero más jugadores no significa mejor experiencia. En abril los crashes llegaron al 3,17 %, una de cada cuatro sesiones superó la latencia objetivo de su región, y los tickets superaron la meta los cuatro meses.",
  "Segunda: una plataforma acumula más incidencias, ¿funciona peor? No necesariamente. Si tiene más jugadores, tendrá más incidencias aunque funcione igual.",
  "Hay que dividir entre las sesiones y comparar en igualdad de condiciones. El PC sí está peor: 3,86 % de crashes frente al 1,15 % de PlayStation. Pero antes de la versión 4.1 estaba entre el 1,7 y el 2 %. No es la plataforma: es una versión en esa plataforma.",
  "Y en tickets, el PC tiene más del doble que Xbox en total, pero por cada 1.000 sesiones la diferencia es pequeña: 77,7 frente a 66,1.",
]},
{ id: "pd3", parte: 8, etiqueta: "Preguntas de dirección", seg: [
  "Tercera: una región concentra problemas de conexión. ¿Qué hay que saber antes de actuar? El grupo respondió con siete pasos.",
  "Uno, normalizar: Latinoamérica tiene el 24 % de las sesiones, pero el 34 % de los tickets de conectividad. Dos, usar su propio objetivo: 95 milisegundos, no la meta global de 85.",
  "Tres, cuándo: el 93 % de sus sesiones superaron el objetivo entre el 1 de marzo y el 4 de mayo, y empeoraba por la noche: 132 milisegundos, frente a 110 por la mañana. Eso es saturación.",
  "Cuatro, ¿depende de la plataforma? No: las tres tienen 102 milisegundos. Apunta a los servidores, no al aparato del jugador. Cinco, grupo de control: el resto de regiones se mantiene en 59.",
  "Seis, la carga: las sesiones diarias de Latinoamérica se multiplicaron por 2,8. Y siete, lo que falta: datos de capacidad de servidores y de red.",
  "Con eso se decide ampliar capacidad, que es lo que se hizo el 5 de mayo. Desde entonces, con todavía más jugadores, la latencia bajó a 87 milisegundos, y la desconexión, del 3,6 al 1,5 %.",
]},
{ id: "pd4", parte: 8, etiqueta: "Preguntas de dirección", seg: [
  "Cuarta: un contenido genera muchos ingresos, pero también muchos reembolsos. ¿Funciona?",
  "Es el Legendary {Founder Pack|Fáunder Pack}: el segundo contenido que más dinero neto deja en la Temporada 4. 57.159 euros, el 14 %.",
  "Pero se devuelve el 10 % de las veces, cuando el resto está entre el 1 y el 3 %. Y él solo genera el 48 % de todo el dinero reembolsado.",
  "Los reembolsos se concentran en su lanzamiento: un 20 % la primera semana, un 2,5 % a mediados de abril. Son iguales en todas las plataformas y regiones, y quien pide el reembolso sigue jugando.",
  "Conclusión: funciona en dinero, pero tuvo un problema de expectativas al salir. Hay que cambiar cómo se presenta, no retirarlo.",
]},
{ id: "pd5", parte: 8, etiqueta: "Preguntas de dirección", seg: [
  "Y quinta, la más delicada: el juego empeora después de una actualización. ¿Es la actualización la causa?",
  "Lo que sí se puede afirmar: los crashes en PC pasaron del 1,73 % con la versión 4.0 al 7,90 % con la 4.1. Bajaron al 4,49 % con el parche 4.1.2, y al 2,48 % con la 4.2.",
  "Las consolas, con la misma actualización, se quedaron entre el 1 y el 1,5 %. Son el grupo de control: lo que no cambia, para poder comparar.",
  "Además, el aumento es igual en todas las regiones y modos, coincide con una caída de los {FPS|efe pe ese} del PC de 106 a 82, y baja por etapas con cada corrección. La llegada de jugadores no lo explica: las consolas también crecieron y no empeoraron.",
  "Aun así, la respuesta honesta es: asociación fuerte, no causalidad demostrada. Que dos cosas pasen a la vez no prueba que una cause la otra. Correlación no es causa.",
  "Para demostrarlo haría falta un experimento: por ejemplo, jugadores de PC con la 4.0 y con la 4.1 a la vez, un test {A/B|a be}, o los registros de cada crash con su versión.",
]},
// ───────── PARTE 9
{ id: "p9", parte: 9, etiqueta: "", titulo: true, seg: ["Parte 9. Cinco insights."] },
{ id: "insights", parte: 9, etiqueta: "Cinco insights", seg: [
  "Un insight no es describir un gráfico. Cada uno de los cinco tiene cuatro piezas: contexto, comparación, patrón y decisión.",
  "Uno: la crisis técnica fue de una versión en PC, no del crecimiento. 7,9 % de crashes en PC con la 4.1, mientras las consolas seguían planas. Decisión: el control de calidad de las versiones de PC tiene que poder frenar un despliegue.",
  "Dos: Latinoamérica fue un cuello de botella de capacidad. Subió de 82 a 117 milisegundos con casi el triple de sesiones diarias, y tras ampliar bajó a 87. Decisión: planificar la capacidad antes de cada campaña, no después.",
  "Tres: los ingresos crecen por dos palancas, pero una se debilita. Los compradores suben un 79 % y el gasto por comprador un 76 %, pero los jugadores suben un 115 %. Decisión: el siguiente crecimiento tiene que venir de convertir a los nuevos.",
  "Cuatro: un KPI en verde escondía un contenido en rojo. El reembolso global, 2,54 %, parece sano, pero el {Founder Pack|Fáunder Pack} se lleva el 48 % del dinero devuelto. Decisión: vigilar cada pack premium durante su lanzamiento.",
  "Cinco: la Temporada 4 retiene mejor, y no depende del canal. Todos los canales de captación quedan entre el 65 y el 67 %. Decisión: repartir el presupuesto según lo que cuesta captar a cada jugador, porque todos retienen igual.",
]},
// ───────── PARTE 10
{ id: "p10", parte: 10, etiqueta: "", titulo: true, seg: ["Parte 10. Tres recomendaciones."] },
{ id: "recos", parte: 10, etiqueta: "Recomendaciones", seg: [
  "Las recomendaciones siguen siempre la misma cadena: evidencia, recomendación y KPI de seguimiento. Así cada propuesta se apoya en un dato y se puede vigilar.",
  "Uno, para Tecnología. Evidencia: la 4.1 multiplicó por 4,6 los crashes en PC durante 25 días. Recomendación: lanzar cada versión de PC primero al 5 % de los jugadores durante 48 horas, y si los crashes de ese grupo superan el 3 %, se para. KPI: crashes por versión y plataforma en sus siete primeros días.",
  "Dos, para Infraestructura y Marketing. Evidencia: Latinoamérica pasó de 82 a 117 milisegundos con 2,8 veces más sesiones diarias, y no se arregló hasta dos meses después. Recomendación: cada campaña, con su plan de capacidad por región, empezando por el {Free Weekend|Fri Uíkend} y la Temporada 5. KPI: sesiones fuera de objetivo, con alerta si pasan del 20 % tres días seguidos.",
  "Tres, para Monetización. Evidencia: la conversión, por debajo de la meta los cuatro meses, y el {Founder Pack|Fáunder Pack} con el 48 % de los reembolsos. Recomendación: ofertas de primera compra para los jugadores activos que nunca han comprado, y una vista previa del contenido en los packs premium. KPI: conversión a pago, con meta del 13,1 %, y reembolso de cada contenido en sus primeros 14 días.",
]},
// ───────── PARTE 11
{ id: "p11", parte: 11, etiqueta: "", titulo: true, seg: ["Parte 11. La conclusión."] },
{ id: "conclusion", parte: 11, etiqueta: "Conclusión", seg: [
  "El grupo valora la Temporada 4 desde seis perspectivas.",
  "Negocio: jugadores, más 115 %, e ingresos, {×3,1|por 3,1}, por encima de sus metas todos los meses. Producto: los nuevos se quedan el doble, en todos los canales, y se juega más.",
  "Monetización: ingresos sólidos, pero la conversión cae y un pack concentra casi la mitad de los reembolsos. Tecnología: dos crisis, crashes en PC y latencia en Latinoamérica. Localizadas y corregidas: a medias en PC, del todo en Latinoamérica.",
  "Operaciones: tickets por encima de la meta los cuatro meses, con un pico de 109 en marzo, aunque en junio bajan a 61. Y experiencia del jugador: marzo y abril fueron malos para PC y Latinoamérica; en junio, todo vuelve a la normalidad.",
  "Veredicto: parcialmente. La Temporada 4 sí es un éxito de negocio y de producto. Pero todavía no es un éxito completo: el crecimiento llegó antes que la capacidad técnica y de soporte, y durante dos meses lo pagaron los jugadores de PC y de Latinoamérica.",
  "Será un éxito pleno si la conversión vuelve al 13,1 %, si los tickets bajan de 60 por cada 1.000 sesiones, y si el PC recupera su tasa de crashes de antes. Son justo los KPI que el dashboard deja vigilados.",
  "Lo que todavía no se puede saber: si es rentable, porque no hay datos de costes; ni la retención a largo plazo, porque solo hay cuatro meses de Temporada 4.",
]},
// ───────── PARTE 12
{ id: "p12", parte: 12, etiqueta: "", titulo: true, seg: ["Y para acabar: cómo defenderlo."] },
{ id: "defensa1", parte: 12, etiqueta: "Defensa oral", seg: [
  "La presentación oral dura de cinco a siete minutos. Un orden que funciona:",
  "Empieza por la respuesta: éxito parcial, cinco de ocho KPI. Luego, cómo definisteis el éxito, con las cuatro condiciones. Después, el dashboard ejecutivo, en un minuto.",
  "Luego, un recorrido por el de {Live Ops|laif ops}: el clic en PC con la 4.1. Y cierra con las tres recomendaciones y lo que falta para un éxito pleno.",
  "Y ahora, las preguntas que te puede hacer el profesor, con la respuesta corta.",
]},
{ id: "defensa2", parte: 12, etiqueta: "Preguntas del profesor", seg: [
  "«¿Por qué no habéis relacionado las tablas de hechos entre sí?» Porque cada una tiene una granularidad distinta y no comparten clave. Unirlas por jugador crearía una relación de muchos a muchos y duplicaría cifras. Se cruzan por las dimensiones.",
  "«¿Por qué las relaciones son de un solo sentido?» Para que el filtro vaya siempre de la dimensión a los hechos, sin poder llegar a una tabla por dos caminos.",
  "«¿Por qué de varios a uno?» Porque en la dimensión cada clave aparece una sola vez, y lo comprobamos, y en los hechos aparece muchas veces.",
  "«¿Por qué comparáis medias mensuales?» Porque la Temporada 3 dura seis meses y la 4, cuatro. Comparar totales favorecería a la 3.",
  "«¿Cómo sabéis que las medidas están bien?» Porque se calcularon también con Python, directamente desde los {CSV|ce ese uve}: 40 de 40 valores iguales.",
]},
{ id: "defensa3", parte: 12, etiqueta: "Preguntas del profesor", seg: [
  "«¿De dónde sale la versión de las compras?» De la fecha de la compra y de las fechas de vigencia de cada versión.",
  "«¿Por qué el filtro de modo de juego no afecta a tickets ni compras?» Porque esas tablas no tienen modo de juego. Mezclarlas daría un número falso.",
  "«¿La versión 4.1 causó los crashes?» Asociación fuerte, no causalidad demostrada. Hay grupo de control, las consolas, pero para probarlo haría falta un test {A/B|a be}.",
  "«¿Por qué el dashboard ejecutivo no tiene filtros?» Para que la dirección lea la conclusión en menos de un minuto sin configurar nada. Los filtros están en el de {Live Ops|laif ops}.",
  "«¿Por qué decís éxito parcial?» Porque el éxito son cuatro condiciones a la vez, y la mejora de una no compensa otra. Se cumplen cinco de ocho KPI.",
  "«¿Es rentable?» No se puede saber: no hay datos de costes. Por eso no calculamos el retorno de la inversión, y lo decimos en el informe.",
]},
{ id: "cierre", parte: 0, etiqueta: "Resumen", seg: [
  "Y esa es la idea de toda la práctica: de los datos a las métricas, de las métricas a los KPI, de los KPI a los insights, y de los insights a las decisiones.",
  "Si entiendes este camino, sabes defender el trabajo. Mucha suerte.",
]},
];
if (typeof module !== "undefined") module.exports = { GUION, PARTES };
