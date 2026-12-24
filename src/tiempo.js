const DIA = 86400000
const dia = (d) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DIA

// Diferencia de calendario: años, meses y días completos, más la hora local.
export function tiempoJuntos([a, m, d], ahora) {
  let meses = (ahora.getFullYear() - a) * 12 + ahora.getMonth() - (m - 1)
  if (ahora.getDate() < d) meses--
  const hito = new Date(a, m - 1 + meses, d)
  return {
    anos: Math.floor(meses / 12),
    meses: meses % 12,
    dias: dia(ahora) - dia(hito),
    horas: ahora.getHours(),
    minutos: ahora.getMinutes(),
    segundos: ahora.getSeconds(),
    total: dia(ahora) - dia(new Date(a, m - 1, d)),
  }
}

export function proximoAniversario([a, m, d], ahora) {
  let y = ahora.getFullYear()
  if (dia(new Date(y, m - 1, d)) < dia(ahora)) y++
  return { ano: y, cumple: y - a, faltan: dia(new Date(y, m - 1, d)) - dia(ahora) }
}

// Lunas llenas desde la primera que vieron juntos (12 de agosto de 2022).
export const lunas = (ahora) => Math.floor((ahora - Date.UTC(2022, 7, 12, 1, 36)) / DIA / 29.530588 + 0.01) + 1

// Navidades juntos, contando la de este diciembre.
export const navidades = ([a], ahora) => ahora.getFullYear() - a + (ahora.getMonth() === 11 ? 1 : 0)
