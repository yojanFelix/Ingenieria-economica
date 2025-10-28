import { getDatos } from "../flujos";

export function calcularPRI() {
  const { inversion, flujos } = getDatos();
  
  let acumulado = 0;
  let a = 0;
  let c = 0;

  for (let i = 0; i < flujos.length; i++) {
    acumulado += Number(flujos[i]);
    if (acumulado >= inversion) {
      a = i + 1 ;
      break;
    }
    c += Number(flujos[i]);
  }

  let pri = (a - 1) + ((inversion - c) / Number(flujos[a - 1]));
  
  return pri;
}
  