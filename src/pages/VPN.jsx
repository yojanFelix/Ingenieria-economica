import React, { useState } from "react";
import "../App.css";
import { setDatos } from "../flujos";
import { calcularVPN } from "../formulas/vpn";
function VPN() {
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

      const vpn = calcularVPN();
      if (vpn < 0) {
        setResultado("No conviene hacer el proyecto");
        return;
      }
const formato = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
});
const vpnformat = formato.format(vpn)
      setResultado(`El VPN es de: ${vpnformat}, por lo que vale la pena invertir `)
  }
  return(
    <div className="App">
      <header className="App-header">
        <h1> Calculadora de VPN</h1>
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

        <label>
          Tasa de interes: 
          <input 
            type="number"
            className="short-input"
            value={tasa}
            onChange={(e) => setTasa(e.target.value)}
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
export default VPN;
