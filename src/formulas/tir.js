import { getDatos } from "../flujos";

export function calcularTIR() {
const {inversion, flujos, tasa} = getDatos();
const maxIter = 1000; 
  const tolerancia = 1e-7; 
  let tir = 0.1; 


  const calcularVPN = (tasa) => {
    let vpn = -inversion;
    for (let t = 0; t < flujos.length; t++) {
      vpn += flujos[t] / Math.pow(1 + tasa, t + 1);
    }
    return vpn;
  };

  for (let i = 0; i < maxIter; i++) {
    const f = calcularVPN(tir);
    const fPrime = (calcularVPN(tir + 1e-6) - f) / 1e-6; 

    if (Math.abs(fPrime) < 1e-10) break;
    const nuevaTir = tir - f / fPrime;

    if (Math.abs(nuevaTir - tir) < tolerancia) {
      tir = nuevaTir;
      break;
    }
    tir = nuevaTir;
  }

  const tirPorcentaje = Math.floor(tir * 10000) / 100;
  return tirPorcentaje;

}
