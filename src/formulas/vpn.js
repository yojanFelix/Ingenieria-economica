import { getDatos } from "../flujos"; // asumimos que tu flujos.js tiene getDatos()

export function calcularVPN() {
  const { inversion, flujos, tasa } = getDatos();

  if (!flujos || flujos.length === 0 || isNaN(inversion) || isNaN(tasa)) {
    console.error("Datos inválidos para calcular el VPN");
    return null;
  }

  const r = tasa / 100; // convertir porcentaje a decimal
  let vpn = 0;

  for (let i = 0; i < flujos.length; i++) {
    vpn += Number(flujos[i]) / Math.pow(1 + r, i + 1);
  }

  vpn -= inversion;

  return Number(vpn.toFixed(2)); // redondear a 2 decimales
}
