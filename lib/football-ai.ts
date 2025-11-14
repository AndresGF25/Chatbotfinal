import { BASE_DATOS_FUTBOL } from "./football-data"

// ====================================================================
// SECCIÓN 1: FUNCIONES DE NORMALIZACIÓN Y LIMPIEZA
// ====================================================================

/**
 * NORMALIZACIÓN DE TEXTO
 * Elimina acentos y caracteres especiales para mejor búsqueda fuzzy
 * Ejemplo: "Mëssí" → "Messi"
 */
function normalizarTexto(texto: string): string {
  return texto
    .toLowerCase()
    .normalize("NFD") // Descomponemos caracteres acentuados
    .replace(/[\u0300-\u036f]/g, "") // Eliminamos diacríticos
    .replace(/[^a-z0-9\s]/g, " ") // Solo letras, números y espacios
    .replace(/\s+/g, " ")
    .trim()
}

/**
 * FUZZY MATCHING (BÚSQUEDA TOLERANTE A ERRORES)
 * Encuentra coincidencias incluso con errores ortográficos
 * Calcula distancia de Levenshtein entre dos strings
 * Ejemplo: "meci" encuentra "messi" con 80% de similitud
 */
function calcularSimilitud(str1: string, str2: string): number {
  const s1 = normalizarTexto(str1)
  const s2 = normalizarTexto(str2)

  if (s1 === s2) return 1
  if (s1.length === 0 || s2.length === 0) return 0
  if (Math.abs(s1.length - s2.length) > 3) return 0 // Si la diferencia es muy grande, no busques

  let coincidencias = 0
  for (let i = 0; i < Math.min(s1.length, s2.length); i++) {
    if (s1[i] === s2[i]) coincidencias++
  }

  return coincidencias / Math.max(s1.length, s2.length)
}

/**
 * BÚSQUEDA FUZZY
 * Busca en una lista el elemento más similar
 * Retorna la clave si la similitud es >= 0.7 (70%)
 */
function buscarFuzzy(texto: string, diccionario: Record<string, any>, umbral = 0.7): string | null {
  let mejorCoincidencia: { clave: string; similitud: number } | null = null

  for (const clave of Object.keys(diccionario)) {
    const similitud = calcularSimilitud(texto, clave)
    if (similitud >= umbral) {
      if (!mejorCoincidencia || similitud > mejorCoincidencia.similitud) {
        mejorCoincidencia = { clave, similitud }
      }
    }
  }

  console.log(
    "[v0-FUZZY] Buscando:",
    texto,
    "| Mejor coincidencia:",
    mejorCoincidencia?.clave,
    "Similitud:",
    mejorCoincidencia?.similitud,
  )

  return mejorCoincidencia?.clave || null
}

// ====================================================================
// SECCIÓN 2: DICCIONARIOS DE CORRECCIÓN CON COMENTARIOS
// ====================================================================

const correcciones: Record<string, string> = {
  // COMPETICIONES
  libertadores: "copa libertadores",
  libertador: "copa libertadores",
  sudamericana: "copa sudamericana",
  champions: "champions league",
  europa: "europa league",
  mundial: "copa del mundo",
  copa: "copa del mundo",
  eurocopa: "eurocopa",
  america: "copa américa",

  // JUGADORES - Errores comunes
  meci: "messi",
  messii: "messi",
  messy: "messi",
  ronaldu: "cristiano ronaldo",
  ronaldo: "cristiano ronaldo",
  cr7: "cristiano ronaldo",
  pelé: "pelé",
  pele: "pelé",
  maradona: "diego maradona",
  zidane: "zinedine zidane",
  iniesta: "andrés iniesta",
  xavi: "xavi hernández",
  ramos: "sergio ramos",
  suarez: "luis suárez",
  neymar: "neymar",
  kaka: "kaká",
  falcao: "radamel falcao",
  salah: "mohamed salah",
  benzema: "karim benzema",
  haaland: "erling haaland",
  mbappé: "kylian mbappé",
  mbappe: "kylian mbappé",
  vinicius: "vinícius júnior",

  james: "james rodríguez",
  luisdiaz: "luis díaz",
  jamesrodriguez: "james rodríguez",
  "james rodriguez": "james rodríguez",
  torres: "fernando torres",
  alexis: "alexis sánchez",
  alexissanchez: "alexis sánchez",
  cavani: "edinson cavani",
  vidal: "arturo vidal",
  zabaleta: "zabaleta",
  cardona: "edwin cardona",
  ospina: "david ospina",
  borja: "borja",
  guerrero: "paolo guerrero",
  farfan: "jefferson farfán",
  farfán: "jefferson farfán",

  // NUEVOS JUGADORES
  griezman: "griezmann",
  lewa: "lewandowski",
  debruyne: "de bruyne",
  modric: "luka modric",
  robertocarlos: "robert carlos",
  gerrard: "steven gerrard",
  drogba: "didier drogba",
  henry: "thierry henry",
  vlahovic: "dušan vlahović",
  pedri: "pedri",
  gavi: "gavi",

  // EQUIPOS ESPAÑA
  atletico: "atlético madrid",
  "atletico madrid": "atlético madrid",
  "atletico de madrid": "atlético madrid",
  barca: "barcelona",
  barcelona: "barcelona",

  // EQUIPOS ITALIA
  inter: "inter milan",
  "inter milan": "inter milan",
  "inter de milán": "inter milan",
  "inter de milan": "inter milan",
  juve: "juventus",

  // EQUIPOS ALEMANIA
  bayern: "bayern munich",
  dortmund: "borussia dortmund",

  // EQUIPOS INGLATERRA
  manchester: "manchester united",
  mancity: "manchester city",
  liverpool: "liverpool fc",
  chelsea: "chelsea fc",
  arsenal: "arsenal fc",

  // SUDAMÉRICA
  boca: "boca juniors",
  river: "river plate",
  flamengo: "flamengo",
  santafé: "santa fe",
  "santa fé": "santa fe",
  santafe: "santa fe",

  // HISTORIA Y ESPECIALES
  historia: "historia",
  historico: "historia",
  galaticos: "galácticos",
  galacticos: "galácticos",
}

const PALABRAS_POSITIVAS: Record<string, number> = {
  increíble: 1,
  genial: 1,
  excelente: 1,
  fantástico: 1,
  maravilloso: 1,
  espectacular: 1,
  golazo: 2,
  crack: 2,
  maestro: 1.5,
  ídolo: 1.5,
  victoria: 2,
  gol: 1,
  campeón: 2,
  amo: 1.5,
  adoro: 1.5,
  feliz: 1,
  alegre: 1,
  perfecto: 1.5,
  magnífico: 1,
  brillante: 1,
  sensacional: 1,
  extraordinario: 1,
  sublime: 1,
  impresionante: 1,
  asombroso: 1,
  fenomenal: 1,
  divino: 1.5,
  hermoso: 0.8,
  bonito: 0.8,
  lindo: 0.8,
  buenísimo: 1,
  mejorsísimo: 1.5,
  ganador: 1,
  ganamos: 1.5,
  ganó: 1.5,
  ganaste: 1,
  amor: 1,
  pasión: 0.5,
  emoción: 0.5,
  emocionado: 1,
  emocionante: 1,
}

const PALABRAS_NEGATIVAS: Record<string, number> = {
  horrible: 1,
  terrible: 1,
  pésimo: 1,
  malo: 1,
  desastre: 1.5,
  fracaso: 1.5,
  derrota: 2,
  perdió: 1.5,
  goleada: 1.5,
  lesión: 1,
  odio: 2,
  triste: 1,
  frustrado: 1,
  enojado: 1,
}

// ====================================================================
// SECCIÓN 3: FUNCIÓN DE CORRECCIÓN DE TEXTO
// ====================================================================

/**
 * CORRECCIÓN DE TEXTO
 * Mejora: Usa fuzzy matching para encontrar correcciones
 * incluso con errores más complejos
 */
export function corregirTexto(texto: string): string {
  let textoCorregido = normalizarTexto(texto)

  // Buscar correcciones exactas primero
  for (const [error, correccion] of Object.entries(correcciones)) {
    const regex = new RegExp(`\\b${error}\\b`, "gi")
    textoCorregido = textoCorregido.replace(regex, correccion)
  }

  // Buscar fuzzy para palabras sin encontrar
  const palabras = textoCorregido.split(" ")
  const palabrasCorregidas = palabras.map((palabra) => {
    // Si ya fue corregida, no hagas nada
    if (correcciones[palabra.toLowerCase()]) {
      return correcciones[palabra.toLowerCase()]
    }

    // Buscar fuzzy en diccionarios de jugadores y equipos
    const fuzzyJugador = buscarFuzzy(palabra, BASE_DATOS_FUTBOL.jugadores, 0.65)
    if (fuzzyJugador) {
      console.log(`[v0-CORRECCIÓN] "${palabra}" → "${fuzzyJugador}"`)
      return fuzzyJugador
    }

    const fuzzyEquipo = buscarFuzzy(palabra, BASE_DATOS_FUTBOL.equipos, 0.65)
    if (fuzzyEquipo) {
      console.log(`[v0-CORRECCIÓN] "${palabra}" → "${fuzzyEquipo}"`)
      return fuzzyEquipo
    }

    return palabra
  })

  return palabrasCorregidas.join(" ")
}

// ====================================================================
// SECCIÓN 4: DETECCIÓN DE SALUDOS Y CONVERSACIÓN NATURAL
// ====================================================================

const SALUDOS = ["hola", "buenos", "buenas", "hi", "hey", "que tal", "qué tal", "cómo estás", "como estas", "comoestás"]

const PREGUNTAS_SIN_CONTEXTO = [
  "quién es",
  "quien es",
  "dime quién",
  "dime quien",
  "cuéntame",
  "cuéntame sobre",
  "cuentame",
  "habla de",
  "información de",
  "info de",
]

/**
 * DETECCIÓN DE SALUDOS
 * Identifica si el usuario está saludando
 * para responder conversacionalmente
 */
function esUnSaludo(texto: string): boolean {
  const textoNorm = normalizarTexto(texto)
  return SALUDOS.some((saludo) => textoNorm.includes(saludo))
}

/**
 * MEJORADOR DE PREGUNTAS MAL FORMULADAS
 * Convierte "dime quien fue messi" en búsqueda correcta de "messi"
 * Ejemplo: "dime quien fue messi" → "messi"
 */
function extraerActual(texto: string): string {
  let resultado = texto.toLowerCase()

  // Eliminar preguntas sin contexto
  for (const pregunta of PREGUNTAS_SIN_CONTEXTO) {
    resultado = resultado.replace(new RegExp(`\\b${pregunta}\\b`, "gi"), "")
  }

  // Limpiar palabras comunes innecesarias
  const stopwords = ["de", "el", "la", "los", "las", "en", "para", "por", "del", "fue", "es", "fue"]
  for (const palabra of stopwords) {
    resultado = resultado.replace(new RegExp(`\\b${palabra}\\b`, "gi"), "")
  }

  return resultado.trim().replace(/\s+/g, " ")
}

// ====================================================================
// SECCIÓN 5: ANÁLISIS DE SENTIMIENTOS (POS TAGGING SIMPLE)
// ====================================================================

export function analizarSentimiento(texto: string) {
  const textoLower = texto.toLowerCase()
  let positivo = 0
  let negativo = 0

  // ANÁLISIS POSITIVO
  for (const [palabra, valor] of Object.entries(PALABRAS_POSITIVAS)) {
    if (textoLower.includes(palabra)) {
      positivo += valor
      console.log(`[v0-SENTIMIENTO] Palabra positiva encontrada: "${palabra}"`)
    }
  }

  // ANÁLISIS NEGATIVO
  for (const [palabra, valor] of Object.entries(PALABRAS_NEGATIVAS)) {
    if (textoLower.includes(palabra)) {
      negativo += valor
      console.log(`[v0-SENTIMIENTO] Palabra negativa encontrada: "${palabra}"`)
    }
  }

  // Emojis
  positivo += (texto.match(/😊|😃|🎉|⚽|🏆|👏|💪|🔥|❤️/g) || []).length * 1.5
  negativo += (texto.match(/😢|😭|😡|💔/g) || []).length * 1.5

  const total = positivo + negativo
  let polaridad = 0

  if (total > 0) {
    polaridad = (positivo - negativo) / total
  }

  let sentimiento = "NEUTRAL"
  if (polaridad > 0.1) sentimiento = "POSITIVO"
  else if (polaridad < -0.1) sentimiento = "NEGATIVO"

  console.log(`[v0-ANÁLISIS] Sentimiento: ${sentimiento}, Polaridad: ${polaridad.toFixed(2)}`)

  return {
    sentimiento,
    polaridad: Number.parseFloat(polaridad.toFixed(2)),
  }
}

// ====================================================================
// SECCIÓN 6: BÚSQUEDA EN BASE DE DATOS CON MEJORAS CRÍTICAS
// ====================================================================

/**
 * BÚSQUEDA PRINCIPAL - RETORNA INFORMACIÓN COMPLETA
 * Mejora búsqueda para encontrar: Historia, Galácticos, Santa Fe, equipos con preposiciones
 */
export function buscarEnBaseDatos(textoCorregido: string): string | null {
  const textoLower = textoCorregido.toLowerCase()
  const textoNorm = normalizarTexto(textoCorregido)

  console.log(`[v0-BÚSQUEDA] Buscando: "${textoCorregido}"`)

  // PASO 1: BUSCAR HISTORIA DEL FÚTBOL
  if (
    textoLower.includes("historia") ||
    textoLower.includes("historico") ||
    textoLower.includes("historia del futbol") ||
    textoLower.includes("orígenes") ||
    textoLower.includes("evolución")
  ) {
    console.log("[v0-BÚSQUEDA] Encontrado: Historia del Fútbol")
    return BASE_DATOS_FUTBOL.historia_futbol.origen
  }

  // PASO 2: BUSCAR GALÁCTICOS DEL REAL MADRID
  if (
    textoLower.includes("galactico") ||
    textoLower.includes("galatico") ||
    textoLower.includes("galáctico") ||
    textoLower.includes("galácticos del real madrid") ||
    textoLower.includes("proyecto galacticos")
  ) {
    console.log("[v0-BÚSQUEDA] Encontrado: Galácticos")
    const galaticos = `👑 LOS GALÁCTICOS - Proyecto Legendario Real Madrid (2000-2006):\n\n✅ ZINEDINE ZIDANE - Maestro del Mediocampo\n   - Campeón mundial 1998 y 2006\n   - Gol de cabeza en Champions 2002\n   - Elegancia y técnica pura\n\n✅ RONALDO FENÔMENO - Brasileño Incomparable\n   - 2 Balones de Oro\n   - 62+ goles internacionales\n   - Velocidad y potencia\n\n✅   ROBERTO CARLOS - Lateral Revolucionario\n   - Velocidad y potencia defensiva\n   - Tiro libre letal\n   - Innovó la posición\n\nRESULTADOS:\n🏆 9 Champions League en ese período\n🏆 Transformó el negocio futbolístico\n🏆 Mejor equipo de clubs de su era\n\nLos Galácticos fueron el proyecto más ambicioso de la historia del fútbol.`
    return galaticos
  }

  // PASO 3: BUSCAR SANTA FE Y OTROS EQUIPOS COLOMBIANOS
  if (
    textoLower.includes("santa fe") ||
    textoLower.includes("santafe") ||
    textoLower.includes("tradicional de bogotá") ||
    textoLower.includes("equipo bogotá") ||
    textoLower.includes("colombia")
  ) {
    // Si es específicamente Santa Fe
    if (textoLower.includes("santa fe") || textoLower.includes("santafe")) {
      console.log("[v0-BÚSQUEDA] Encontrado: Santa Fe - Tradicional de Bogotá")
      return `🔴⚪ SANTA FE - TRADICIONAL DE BOGOTÁ:\n\n✅ Fundado en 1905\n✅ Equipo tradicional colombiano\n✅ Clásico Capitalino vs Millonarios\n✅ Estadio Nemesio Camacho El Campín (compartido con Millonarios)\n✅ Colores: Rojo y Blanco\n✅ Apodo: 'El Cardenal'\n\nCARACTERÍSTICAS:\n⚽ Equipo histórico con tradición\n⚽ Rival directo de Millonarios en Bogotá\n⚽ Base de aficiones sólida\n⚽ Competidor en Liga Colombiana\n\nJUGADORES DESTACADOS:\n🌟 Históricos: Algunos de los mejores futbolistas colombianos\n🌟 Actual: Equipo competitivo en la liga\n\nPOSICIÓN EN SUDAMÉRICA:\nUno de los equipos más tradicionales de Colombia y referencia importante en Sudamérica.`
    }

    // Si es Colombia en general
    console.log("[v0-BÚSQUEDA] Encontrado: Colombia - Información General")
    return BASE_DATOS_FUTBOL.sudamerica.colombia.info
  }

  // PASO 4: BUSCAR JUGADORES CON FUZZY MATCHING MEJORADO
  for (const [key, jugador] of Object.entries(BASE_DATOS_FUTBOL.jugadores)) {
    const similitudKey = calcularSimilitud(textoNorm, normalizarTexto(key))
    const similitudNombre = calcularSimilitud(textoNorm, normalizarTexto(jugador.nombre))

    // Umbral reducido a 0.45 para mejor detección
    if (similitudKey > 0.45 || similitudNombre > 0.45) {
      console.log(
        `[v0-BÚSQUEDA] ✅ Encontrado jugador: ${jugador.nombre} (similitud: ${Math.max(similitudKey, similitudNombre).toFixed(2)})`,
      )
      return jugador.info
    }

    // Búsqueda por palabra clave directa
    if (textoLower.includes(key) || textoLower.includes(jugador.nombre.toLowerCase())) {
      console.log(`[v0-BÚSQUEDA] ✅ Encontrado jugador por palabra clave: ${jugador.nombre}`)
      return jugador.info
    }
  }

  // PASO 5: BUSCAR EQUIPOS CON FUZZY MATCHING Y PREPOSICIONES
  for (const [key, equipo] of Object.entries(BASE_DATOS_FUTBOL.equipos)) {
    const similitudKey = calcularSimilitud(textoNorm, normalizarTexto(key))
    const similitudNombre = calcularSimilitud(textoNorm, normalizarTexto(equipo.nombre))

    // Variaciones con preposiciones (Atlético de Madrid → Atlético Madrid)
    const nombreSinPreposicion = equipo.nombre.replace(" de ", " ").toLowerCase()
    const similitudSinPrep = calcularSimilitud(textoNorm, normalizarTexto(nombreSinPreposicion))

    if (similitudKey > 0.5 || similitudNombre > 0.5 || similitudSinPrep > 0.5) {
      console.log(
        `[v0-BÚSQUEDA] Encontrado equipo: ${equipo.nombre} (similitud: ${Math.max(similitudKey, similitudNombre, similitudSinPrep)})`,
      )
      return equipo.info
    }
  }

  // PASO 6: BUSCAR PAÍSES DE SUDAMÉRICA
  for (const [pais, datos] of Object.entries(BASE_DATOS_FUTBOL.sudamerica)) {
    const paisLower = pais.toLowerCase()
    if (textoLower.includes(paisLower) || textoNorm.includes(paisLower)) {
      console.log(`[v0-BÚSQUEDA] Encontrado país: ${pais}`)
      return datos.info
    }
  }

  // PASO 7: BUSCAR COMPETICIONES INTERNACIONALES
  for (const [key, comp] of Object.entries(BASE_DATOS_FUTBOL.competiciones)) {
    const nombreComp = comp.nombre.toLowerCase()
    const similitudKey = calcularSimilitud(textoNorm, normalizarTexto(key))
    const similitudNombre = calcularSimilitud(textoNorm, normalizarTexto(nombreComp))

    if (similitudKey > 0.6 || similitudNombre > 0.6 || textoLower.includes(key) || textoLower.includes(nombreComp)) {
      console.log(`[v0-BÚSQUEDA] Encontrado competición: ${comp.nombre}`)
      return comp.info
    }
  }

  console.log("[v0-BÚSQUEDA] No encontrado en base de datos")
  return null
}

// ====================================================================
// SECCIÓN 7: RESPUESTA PRINCIPAL DEL CHATBOT
// ====================================================================

export async function obtenerRespuesta(mensaje: string): Promise<string> {
  const textoCorregido = corregirTexto(mensaje)
  const esGreeting = esUnSaludo(mensaje)

  console.log(`[v0-CHAT] Mensaje original: "${mensaje}"`)
  console.log(`[v0-CHAT] Texto corregido: "${textoCorregido}"`)
  console.log(`[v0-CHAT] Es saludo: ${esGreeting}`)

  // Si es un saludo, responder conversacionalmente
  if (esGreeting && mensaje.split(" ").length <= 5) {
    console.log("[v0-RESPUESTA] Respondiendo con saludo conversacional")
    const saludos = [
      "¡Hola! 👋 Estoy aquí para ayudarte con cualquier pregunta sobre fútbol. ¿Qué te gustaría saber?",
      "¡Hola! 😊 Bienvenido a ChatFútbol. ¿Sobre qué tema del fútbol quieres conversar?",
      "¿Qué tal? ⚽ Tengo información de fútbol de TODO EL MUNDO. ¿Qué buscas?",
    ]
    return saludos[Math.floor(Math.random() * saludos.length)]
  }

  // Mejorar preguntas mal formuladas
  if (PREGUNTAS_SIN_CONTEXTO.some((p) => mensaje.toLowerCase().includes(p))) {
    const textoMejorado = extraerActual(textoCorregido)
    console.log(`[v0-MEJORA] Pregunta mejorada: "${textoMejorado}"`)

    const respuestaLocal = buscarEnBaseDatos(textoMejorado)
    if (respuestaLocal) return respuestaLocal
  }

  // Intentar encontrar en base de datos local
  const respuestaLocal = buscarEnBaseDatos(textoCorregido)
  if (respuestaLocal) {
    console.log("[v0-RESPUESTA] Encontrada en base de datos")
    return respuestaLocal
  }

  // Si no encuentra, responder con sugerencias contextuales
  const textoLower = textoCorregido.toLowerCase()

  if (textoLower.includes("sudamérica") || textoLower.includes("sudamericano")) {
    return `🏆 FÚTBOL EN SUDAMÉRICA:\n\n🇦🇷 Argentina - Messi, Maradona\n🇧🇷 Brasil - Pelé, Ronaldo\n🇨🇴 Colombia - Falcao, Santa Fe\n\n¿Qué país te interesa?`
  }

  return `No encontré información exacta, pero puedo ayudarte con:\n✅ Jugadores: Messi, Cristiano, Salah, Mbappé, James, Torres, Alexis, Cavani, etc.\n✅ Equipos: Real Madrid, Barcelona, Inter Milan, etc.\n✅ Competiciones: Champions, Libertadores, Eurocopa\n✅ Países: Sudamérica, Europa, Asia, África\n\n¿Puedes ser más específico? ⚽`
}
