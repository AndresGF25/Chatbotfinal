import { NextResponse } from "next/server"
import { BASE_DATOS_FUTBOL } from "@/lib/football-data"

export async function GET() {
  try {
    const stats = {
      stats: `📊 ESTADÍSTICAS COMPLETAS:

✅ ${Object.keys(BASE_DATOS_FUTBOL.jugadores).length} Jugadores legendarios
✅ ${Object.keys(BASE_DATOS_FUTBOL.equipos).length} Equipos mundiales
✅ ${Object.keys(BASE_DATOS_FUTBOL.competiciones).length} Competiciones
✅ ${Object.keys(BASE_DATOS_FUTBOL.historia).length} Momentos históricos
✅ ${Object.keys(BASE_DATOS_FUTBOL.sudamerica).length} Países Sudamérica
✅ 50+ Equipos de Sudamérica

COBERTURA SUDAMERICANA:
🇦🇷 Argentina - Boca, River, Racing
🇧🇷 Brasil - Flamengo, São Paulo, Corinthians
🇨🇴 Colombia - Atlético Nacional, Millonarios
🇻🇪 Venezuela - Deportivo Táchira, Caracas
🇨🇱 Chile - Colo-Colo, Universidad de Chile
🇵🇪 Perú - Universitario, Alianza Lima
🇺🇾 Uruguay - Peñarol, Nacional
🇵🇦 Paraguay - Cerro Porteño, Olimpia`,
    }

    return NextResponse.json(stats)
  } catch (error) {
    console.error("Error:", error)
    return NextResponse.json({ stats: "Error al cargar estadísticas" })
  }
}
