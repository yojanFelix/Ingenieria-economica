import { calcularVPN } from "./vpn";
import { getDatos } from "../flujos";

export function calcularVAE() {
  const { inversion, flujos, tasa } = getDatos();

  const inv = parseFloat(inversion);
  const i = parseFloat(tasa) / 100;
  const n = flujos.length;

  if (isNaN(inv) || isNaN(i) || !Array.isArray(flujos) || n === 0) {
    console.error("Error: datos inválidos para calcular el VAE");
    return 0;
  }

  const vpn = calcularVPN();

  const denominador = 1 - Math.pow(1 + i, -n);
  if (denominador === 0) {
    console.error("❌ Error: tasa o n inválidos");
    return 0;
  }

  const vae = (vpn * i) / denominador;

  return Number(vae.toFixed(2));
}
