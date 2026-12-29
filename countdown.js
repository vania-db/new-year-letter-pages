// Mantiene el ciclo anterior hasta el 15 de enero para mostrar el balance anual
export function cycle(now = new Date()) {
  const y = now.getFullYear();
  const year = now.getMonth() === 0 && now.getDate() <= 15 ? y : y + 1;
  const ms = Math.max(0, new Date(year, 0, 1) - now);
  // Nota: Date.UTC evita desfases horarios en el conteo de días transcurridos
  const days = Math.round((Date.UTC(y, now.getMonth(), now.getDate()) - Date.UTC(year - 1, 0, 1)) / 864e5);
  const pad = n => String(Math.floor(n)).padStart(2, '0');
  const time = `${pad(ms / 36e5 % 24)}:${pad(ms / 6e4 % 60)}:${pad(ms / 1e3 % 60)}`;
  return { year, ms, days, d: Math.floor(ms / 864e5), time };
}
