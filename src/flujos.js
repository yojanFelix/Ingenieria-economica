
let inversion = 0;
let flujos = [];
let tasa = 0;

export function setDatos(inv, flujosArr, tasaVal) {
  inversion = Number(inv);
  flujos = (flujosArr || []).map(Number);
  tasa = Number(tasaVal);
}

export function getDatos() {
  return { inversion, flujos, tasa };
}
