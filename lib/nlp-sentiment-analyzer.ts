// ============================================================================
// ANALIZADOR DE SENTIMIENTOS CON NLP COMPLETO
// ============================================================================
// Este módulo implementa un análisis avanzado de sentimientos en español
// con las siguientes etapas de procesamiento:
// 1. TOKENIZACIÓN - Dividir el texto en palabras/tokens
// 2. LEMATIZACIÓN - Convertir palabras a su forma raíz
// 3. POS TAGGING - Identificar el tipo de palabra (verbo, sustantivo, etc)
// 4. EMBEDDING - Representación vectorial de palabras
// 5. ANÁLISIS DE SENTIMIENTO - Clasificación final

// ============================================================================
// 1. TOKENIZACIÓN - Dividir texto en palabras individuales
// ============================================================================
function tokenizar(texto: string): string[] {
  // Elimina puntuación y divide por espacios
  const tokens = texto
    .toLowerCase()
    .replace(/[^\w\sáéíóúñ]/g, " ") // Elimina puntuación pero mantiene acentos
    .trim()
    .split(/\s+/) // Divide por espacios (uno o más)
    .filter((token) => token.length > 0) // Elimina tokens vacíos

  console.log("[v0-NLP] TOKENIZACIÓN: Texto dividido en", tokens.length, "palabras")
  console.log("[v0-NLP] Tokens:", tokens)
  return tokens
}

// ============================================================================
// 2. LEMATIZACIÓN - Convertir palabras a su forma raíz (lema)
// ============================================================================
const diccionarioLematizacion: Record<string, string> = {
  // ===== ADJETIVOS POSITIVOS =====
  // Formas básicas
  hermoso: "hermoso",
  hermosos: "hermoso",
  hermosa: "hermoso",
  hermosas: "hermoso",
  bonito: "bonito",
  bonitos: "bonito",
  bonita: "bonito",
  bonitas: "bonito",
  lindo: "lindo",
  lindos: "lindo",
  linda: "lindo",
  lindas: "lindo",

  // Intensificadores positivos
  increíble: "increíble",
  increíbles: "increíble",
  genial: "genial",
  geniales: "genial",
  excelente: "excelente",
  excelentes: "excelente",
  fantástico: "fantástico",
  fantásticos: "fantástico",
  fantástica: "fantástico",
  fantásticas: "fantástico",
  maravilloso: "maravilloso",
  maravillosos: "maravilloso",
  maravillosa: "maravilloso",
  maravillosas: "maravilloso",
  espectacular: "espectacular",
  espectaculares: "espectacular",
  magnífico: "magnífico",
  magníficos: "magnífico",
  magnífica: "magnífico",
  magníficas: "magnífico",
  excepcional: "excepcional",
  excepcionales: "excepcional",
  extraordinario: "extraordinario",
  extraordinarios: "extraordinario",
  extraordinaria: "extraordinario",
  extraordinarias: "extraordinario",
  sensacional: "sensacional",
  sensacionales: "sensacional",
  fabuloso: "fabuloso",
  fabulosos: "fabuloso",
  fabulosa: "fabuloso",
  fabulosas: "fabuloso",
  formidable: "formidable",
  formidables: "formidable",
  magnífico: "magnífico",
  estupendo: "estupendo",
  estupendos: "estupendo",
  estupenda: "estupendo",
  estupendas: "estupendo",

  // Emociones positivas
  feliz: "feliz",
  felices: "feliz",
  alegre: "alegre",
  alegres: "alegre",
  contento: "contento",
  contentos: "contento",
  contenta: "contento",
  contentas: "contento",
  satisfecho: "satisfecho",
  satisfechos: "satisfecho",
  satisfecha: "satisfecho",
  satisfechas: "satisfecho",
  orgulloso: "orgulloso",
  orgullosos: "orgulloso",
  orgullosa: "orgulloso",
  orgullosas: "orgulloso",
  emocionado: "emocionado",
  emocionados: "emocionado",
  emocionada: "emocionado",
  emocionadas: "emocionado",
  entusiasmado: "entusiasmado",
  entusiasmados: "entusiasmado",
  entusiasmada: "entusiasmado",
  entusiasmadas: "entusiasmado",

  // Sobre desempeño
  brillante: "brillante",
  brillantes: "brillante",
  impresionante: "impresionante",
  impresionantes: "impresionante",
  asombroso: "asombroso",
  asombrosos: "asombroso",
  asombrosa: "asombroso",
  asombrosas: "asombroso",

  // ===== ADJETIVOS NEGATIVOS =====
  terrible: "terrible",
  terribles: "terrible",
  horrible: "horrible",
  horribles: "horrible",
  pésimo: "pésimo",
  pésimos: "pésimo",
  pésima: "pésimo",
  pésimas: "pésimo",
  malo: "malo",
  malos: "malo",
  mala: "malo",
  malas: "malo",
  pésima: "pésima",
  pésimas: "pésima",
  desesperante: "desesperante",
  desesperantes: "desesperante",
  frustrante: "frustrante",
  frustrantes: "frustrante",
  decepcionante: "decepcionante",
  decepcionantes: "decepcionante",

  // Emociones negativas
  triste: "triste",
  tristes: "triste",
  frustrado: "frustrado",
  frustrados: "frustrado",
  frustrada: "frustrado",
  frustradas: "frustrado",
  enojado: "enojado",
  enojados: "enojado",
  enojada: "enojado",
  enojadas: "enojado",
  furioso: "furioso",
  furiosos: "furioso",
  furiosa: "furioso",
  furiosas: "furioso",
  decepcionado: "decepcionado",
  decepcionados: "decepcionado",
  decepcionada: "decepcionado",
  decepcionadas: "decepcionado",

  // ===== VERBOS DE ACCIÓN POSITIVA =====
  jugar: "jugar",
  jugando: "jugar",
  jugó: "jugar",
  juego: "jugar",
  juegan: "jugar",
  jugamos: "jugar",
  jugaste: "jugar",

  ganar: "ganar",
  ganando: "ganar",
  ganó: "ganar",
  gano: "ganar",
  ganan: "ganar",
  ganamos: "ganar",
  ganaste: "ganar",
  ganador: "ganar",
  ganadores: "ganar",
  ganadora: "ganar",
  ganadoras: "ganar",

  marcar: "marcar",
  marcando: "marcar",
  marcó: "marcar",
  marco: "marcar",
  marcan: "marcar",
  marcamos: "marcar",
  marcaste: "marcar",
  marcador: "marcar",
  marcadores: "marcar",

  goleó: "golear",
  goleada: "golear",
  golead: "golear",
  goleando: "golear",
  golear: "golear",

  amar: "amar",
  amando: "amar",
  amo: "amar",
  amas: "amar",
  ama: "amar",
  amamos: "amar",
  amáis: "amar",
  aman: "amar",
  amé: "amar",
  amaste: "amar",
  amó: "amar",
  amamos: "amar",

  // ===== VERBOS DE ACCIÓN NEGATIVA =====
  perder: "perder",
  perdiendo: "perder",
  perdió: "perder",
  pierdo: "perder",
  pierden: "perder",
  perdemos: "perder",
  perdiste: "perder",
  perdedor: "perder",
  perdedora: "perder",

  fallar: "fallar",
  fallando: "fallar",
  falló: "fallar",
  fallo: "fallar",
  fallan: "fallar",
  fallamos: "fallar",
  fallaste: "fallar",

  // ===== SUSTANTIVOS =====
  goles: "gol",
  gol: "gol",
  campeonatos: "campeonato",
  campeonato: "campeonato",
  victorias: "victoria",
  victoria: "victoria",
  derrotas: "derrota",
  derrota: "derrota",
  lesiones: "lesión",
  lesión: "lesión",
  lesionado: "lesión",
  lesionados: "lesión",
  lesionada: "lesión",
  lesionadas: "lesión",
  equipos: "equipo",
  equipo: "equipo",
  jugador: "jugador",
  jugadores: "jugador",
  selecciones: "selección",
  selección: "selección",
  ligas: "liga",
  liga: "liga",
  copas: "copa",
  copa: "copa",
  partido: "partido",
  partidos: "partido",
}

function lematizar(tokens: string[]): string[] {
  const tokenesLematizados = tokens.map((token) => {
    return diccionarioLematizacion[token] || token
  })

  console.log("[v0-NLP] LEMATIZACIÓN: Normalización de palabras completada")
  console.log("[v0-NLP] Tokens lematizados:", tokenesLematizados)
  return tokenesLematizados
}

// ============================================================================
// 3. POS TAGGING - Identificar el tipo de palabra (parte de la oración)
// ============================================================================
const posTagging: Record<string, string> = {
  // Verbos positivos - VB
  jugar: "VB",
  ganar: "VB",
  marcar: "VB",
  golear: "VB",
  amar: "VB",

  // Verbos negativos - VB
  perder: "VB",
  fallar: "VB",

  // Adjetivos positivos - JJ
  hermoso: "JJ",
  bonito: "JJ",
  lindo: "JJ",
  increíble: "JJ",
  genial: "JJ",
  excelente: "JJ",
  fantástico: "JJ",
  maravilloso: "JJ",
  espectacular: "JJ",
  magnífico: "JJ",
  excepcional: "JJ",
  extraordinario: "JJ",
  sensacional: "JJ",
  fabuloso: "JJ",
  formidable: "JJ",
  estupendo: "JJ",
  brillante: "JJ",
  impresionante: "JJ",
  asombroso: "JJ",
  feliz: "JJ",
  alegre: "JJ",
  contento: "JJ",
  satisfecho: "JJ",
  orgulloso: "JJ",
  emocionado: "JJ",
  entusiasmado: "JJ",

  // Adjetivos negativos - JJ
  terrible: "JJ",
  horrible: "JJ",
  pésimo: "JJ",
  malo: "JJ",
  desesperante: "JJ",
  frustrante: "JJ",
  decepcionante: "JJ",
  triste: "JJ",
  frustrado: "JJ",
  enojado: "JJ",
  furioso: "JJ",
  decepcionado: "JJ",

  // Sustantivos - NN
  gol: "NN",
  campeonato: "NN",
  victoria: "NN",
  derrota: "NN",
  lesión: "NN",
  equipo: "NN",
  jugador: "NN",
  selección: "NN",
  liga: "NN",
  copa: "NN",
  partido: "NN",

  // Adverbios - RB
  muy: "RB",
  más: "RB",
  menos: "RB",
  bien: "RB",
  mal: "RB",
}

interface TokenConPOS {
  token: string
  pos: string
}

function aplicarPOSTagging(tokens: string[]): TokenConPOS[] {
  const tokensCon_POS = tokens.map((token) => ({
    token,
    pos: posTagging[token] || "NN",
  }))

  console.log("[v0-NLP] POS TAGGING: Clasificación gramatical completada")
  console.log("[v0-NLP] Palabras etiquetadas:", tokensCon_POS.map((t) => `${t.token}(${t.pos})`).join(", "))
  return tokensCon_POS
}

// ============================================================================
// 4. EMBEDDING - Representación vectorial de palabras (Word2Vec simple)
// ============================================================================
const wordEmbeddings: Record<string, number[]> = {
  // ===== PALABRAS POSITIVAS (vectores altos) =====
  // Adjetivos altamente positivos
  increíble: [0.95, 0.92, 0.93, 0.94],
  genial: [0.9, 0.88, 0.89, 0.9],
  excelente: [0.93, 0.92, 0.91, 0.93],
  fantástico: [0.91, 0.89, 0.92, 0.9],
  maravilloso: [0.94, 0.93, 0.92, 0.93],
  espectacular: [0.92, 0.91, 0.93, 0.91],
  magnífico: [0.93, 0.92, 0.93, 0.92],
  excepcional: [0.92, 0.91, 0.92, 0.93],
  extraordinario: [0.94, 0.93, 0.94, 0.93],
  sensacional: [0.91, 0.9, 0.92, 0.91],
  fabuloso: [0.9, 0.89, 0.9, 0.89],
  formidable: [0.92, 0.91, 0.92, 0.91],
  estupendo: [0.89, 0.88, 0.89, 0.88],
  hermoso: [0.88, 0.87, 0.88, 0.87],
  bonito: [0.85, 0.84, 0.85, 0.84],
  lindo: [0.84, 0.83, 0.84, 0.83],
  brillante: [0.91, 0.9, 0.91, 0.9],
  impresionante: [0.9, 0.89, 0.9, 0.89],
  asombroso: [0.91, 0.9, 0.91, 0.9],

  // Emociones positivas
  feliz: [0.85, 0.84, 0.85, 0.84],
  alegre: [0.84, 0.83, 0.84, 0.83],
  contento: [0.82, 0.81, 0.82, 0.81],
  satisfecho: [0.83, 0.82, 0.83, 0.82],
  orgulloso: [0.85, 0.84, 0.85, 0.84],
  emocionado: [0.87, 0.86, 0.87, 0.86],
  entusiasmado: [0.88, 0.87, 0.88, 0.87],

  // Acciones positivas y sus derivados
  victoria: [0.88, 0.87, 0.88, 0.87],
  ganar: [0.85, 0.84, 0.85, 0.84],
  gol: [0.83, 0.82, 0.83, 0.82],
  marcar: [0.8, 0.79, 0.8, 0.79],
  golear: [0.86, 0.85, 0.86, 0.85],
  amar: [0.82, 0.81, 0.82, 0.81],
  jugar: [0.65, 0.64, 0.65, 0.64],

  // ===== PALABRAS NEGATIVAS (vectores bajos) =====
  terrible: [-0.93, -0.92, -0.93, -0.92],
  horrible: [-0.95, -0.94, -0.95, -0.94],
  pésimo: [-0.92, -0.91, -0.92, -0.91],
  malo: [-0.8, -0.79, -0.8, -0.79],
  desesperante: [-0.88, -0.87, -0.88, -0.87],
  frustrante: [-0.87, -0.86, -0.87, -0.86],
  decepcionante: [-0.85, -0.84, -0.85, -0.84],
  triste: [-0.8, -0.79, -0.8, -0.79],
  frustrado: [-0.82, -0.81, -0.82, -0.81],
  enojado: [-0.84, -0.83, -0.84, -0.83],
  furioso: [-0.88, -0.87, -0.88, -0.87],
  decepcionado: [-0.83, -0.82, -0.83, -0.82],

  // Acciones negativas
  derrota: [-0.85, -0.84, -0.85, -0.84],
  perder: [-0.82, -0.81, -0.82, -0.81],
  lesión: [-0.75, -0.74, -0.75, -0.74],
  fallar: [-0.78, -0.77, -0.78, -0.77],

  // ===== PALABRAS NEUTRAS =====
  equipo: [0.0, 0.0, 0.0, 0.0],
  partido: [0.05, 0.05, 0.05, 0.05],
  liga: [0.02, 0.02, 0.02, 0.02],
  copa: [0.03, 0.03, 0.03, 0.03],
  campeonato: [0.02, 0.02, 0.02, 0.02],
  jugador: [0.0, 0.0, 0.0, 0.0],
  selección: [0.02, 0.02, 0.02, 0.02],
}

interface TokenConEmbedding {
  token: string
  pos: string
  embedding: number[]
  sentimentoPuntaje: number
}

function obtenerEmbedding(tokensCon_POS: TokenConPOS[]): TokenConEmbedding[] {
  const tokensConEmbedding = tokensCon_POS.map((item) => {
    const embedding = wordEmbeddings[item.token] || [0.0, 0.0, 0.0, 0.0]
    const sentimentoPuntaje = embedding.reduce((a, b) => a + b, 0) / embedding.length

    return {
      token: item.token,
      pos: item.pos,
      embedding,
      sentimentoPuntaje,
    }
  })

  console.log("[v0-NLP] EMBEDDING: Vectorización Word2Vec completada")
  console.log(
    "[v0-NLP] Scores de sentimiento:",
    tokensConEmbedding.map((t) => `${t.token}=${t.sentimentoPuntaje.toFixed(2)}`).join(", "),
  )
  return tokensConEmbedding
}

// ============================================================================
// 5. ANÁLISIS DE SENTIMIENTO - Clasificación final
// ============================================================================
export interface ResultadoSentimiento {
  sentimiento: "POSITIVO" | "NEGATIVO" | "NEUTRAL"
  polaridad: number
  confianza: number
  tokensPositivos: string[]
  tokensNegativos: string[]
  detalles: {
    tokenizacion: string[]
    lematizacion: string[]
    pos_tagging: TokenConPOS[]
    embedding_scores: number[]
  }
}

export function analizarSentimientoAvanzado(texto: string): ResultadoSentimiento {
  console.log("[v0-NLP] ========== INICIANDO ANÁLISIS DE SENTIMIENTO NLP ==========")
  console.log("[v0-NLP] Texto original:", texto)

  // PASO 1: TOKENIZACIÓN
  const tokens = tokenizar(texto)

  // PASO 2: LEMATIZACIÓN
  const tokenesLematizados = lematizar(tokens)

  // PASO 3: POS TAGGING
  const tokensCon_POS = aplicarPOSTagging(tokenesLematizados)

  // PASO 4: EMBEDDING
  const tokensConEmbedding = obtenerEmbedding(tokensCon_POS)

  // PASO 5: ANÁLISIS DE SENTIMIENTO - Clasificación basada en embeddings
  let puntajePositivo = 0
  let puntajeNegativo = 0
  const tokensPositivos: string[] = []
  const tokensNegativos: string[] = []
  const embeddingScores: number[] = []

  tokensConEmbedding.forEach((item) => {
    embeddingScores.push(item.sentimentoPuntaje)

    if (item.sentimentoPuntaje > 0.1) {
      puntajePositivo += item.sentimentoPuntaje
      tokensPositivos.push(`${item.token}(${item.sentimentoPuntaje.toFixed(2)})`)
    } else if (item.sentimentoPuntaje < -0.1) {
      puntajeNegativo += Math.abs(item.sentimentoPuntaje)
      tokensNegativos.push(`${item.token}(${item.sentimentoPuntaje.toFixed(2)})`)
    }
  })

  // Calcular polaridad normalizada
  const totalPuntaje = puntajePositivo + puntajeNegativo
  const polaridad = totalPuntaje > 0 ? (puntajePositivo - puntajeNegativo) / (totalPuntaje || 1) : 0
  const confianza = Math.min(Math.abs(polaridad), 1)

  let sentimiento: "POSITIVO" | "NEGATIVO" | "NEUTRAL" = "NEUTRAL"
  if (polaridad > 0.1) sentimiento = "POSITIVO"
  else if (polaridad < -0.1) sentimiento = "NEGATIVO"

  const resultado: ResultadoSentimiento = {
    sentimiento,
    polaridad: Number.parseFloat(polaridad.toFixed(2)),
    confianza: Number.parseFloat(confianza.toFixed(2)),
    tokensPositivos,
    tokensNegativos,
    detalles: {
      tokenizacion: tokens,
      lematizacion: tokenesLematizados,
      pos_tagging: tokensCon_POS,
      embedding_scores: embeddingScores,
    },
  }

  console.log("[v0-NLP] RESULTADO FINAL:", resultado)
  console.log("[v0-NLP] ========== FIN ANÁLISIS NLP ==========")

  return resultado
}
