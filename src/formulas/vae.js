import { calcularVPN} from "./vpn"; 
import { getDatos } from "../flujos";

export function calcularVAE(){
    const {inversion, flujos, tasa} = getDatos();
    const n = flujos.length;

    const vpn = calcularVPN();

    const i = tasa / 100;

    const vae = (vpn * i) / (1 - (1 / Math.pow(1 + i, n)))
    return Number(vae.toFixed(2));
}