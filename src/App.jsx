import React from "react";
import PRI from "./pages/PRI";
import VPN from "./pages/VPN";
import VAE from "./pages/VAE";
import TIR from "./pages/TIR";
import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function Home() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Calculadora de Ingeniería Económica</h1>
      </header>

      <form className="card">
        <h2 style={{ textAlign: "center", color: "white" }}>
          Elija lo que quiera calcular
        </h2>
        <h3 style={{ textAlign: "center", color: "white" }}>
          Periodo de recuperación de inversión
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", alignItems: "center" }}>
        <Link to="/pri">
            <button className="btn">PRI</button>
        </Link>
      
        <h3 style={{ textAlign: "center", color: "white" }}>Valor presente neto</h3>
        <Link to="/vpn">
        <button className="btn" >
          VPN
        </button>
        </Link>
        

        <h3 style={{ textAlign: "center", color: "white" }}>Valor anual equivalente</h3>
        <Link to="/vae">
        <button className="btn" >
          VAE
        </button>
        </Link>
        
        <h3 style={{ textAlign: "center", color: "white" }}>Tasa interna de rendimiento</h3>
        <Link to="/tir">
        <button className="btn" >
          TIR
        </button>
        </Link>
        
        </div>
      </form>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pri" element={<PRI />} />
        <Route path="/vpn" element={<VPN />} />
        <Route path="/vae" element={<VAE />} />
        <Route path="/tir" element={<TIR />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
