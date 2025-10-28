import React, { useState } from "react";
import "../App.css";

import { setDatos } from "../flujos";
import { calcularPRI } from "../formulas/pri";


export default function PRI() {
  const [inversion, setInversion] = useState("");
  const [anos, setAnos] = useState(0);
  const [flujos, setFlujos] = useState([]);
  const [tasa, setTasa] = useState(0);
  const [resultado, setResultado] = useState("")

  const flujosefect = () => {
    const nuevosFlujos = Array.from({ length: anos }, () => 0);
    setFlujos(nuevosFlujos);
  };

  const refreshflujo = (index, valor) => {
    const nuevosFlujos = [...flujos];
    nuevosFlujos[index] = parseFloat(valor) || 0;
    setFlujos(nuevosFlujos);
  };

  const manejarSubmit = (e) => {
    e.preventDefault();

    setDatos(inversion, flujos, tasa);

    const priDecimal = calcularPRI();

if (priDecimal === null) {
  setResultado("La inversión no se recupera con los flujos actuales.");
  return;
}

const años = Math.floor(priDecimal);
const mesesDecimal = (priDecimal % 1) * 12;
const meses = Math.floor(mesesDecimal);
const dias = Math.round((mesesDecimal - meses) * 30);

setResultado(`La inversión se recupera en ${años} años, ${meses} meses y ${dias} días.`);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Calculadora de PRI</h1>
      </header>

      <form onSubmit={manejarSubmit} className="card">
        <label>
          Inversión inicial:
          <input
            type="number"
            className="short-input"
            value={inversion}
            onChange={(e) => setInversion(e.target.value)}
          />
        </label>

        <label>
          Total de años:
          <input
            type="number"
            className="short-input"
            value={anos}
            onChange={(e) => setAnos(e.target.value)}
          />
        </label>

        <button type="button" onClick={flujosefect} className="btn">
          Generar flujos
        </button>

        {flujos.length > 0 && (
          <div className="flujos-container">
            <h3>Flujos de efectivo por periodos</h3>
            {flujos.map((f, i) => (
              <div key={i} className="flujo-item">
                <label>
                  Fe{i + 1}:
                  <input
                    type="number"
                    className="short-input"
                    value={f}
                    onChange={(e) => refreshflujo(i, e.target.value)}
                    placeholder={`Flujo año ${i + 1}`}
                  />
                </label>
              </div>
            ))}
          </div>
        )}

        <button type="submit" className="btn">
          Calcular
        </button>
        {resultado && (
        <p style={{ color: "white", marginTop: "20px", textAlign: "center" }}>
          {resultado}
        </p>
      )}
      </form>
    </div>
  );
}
