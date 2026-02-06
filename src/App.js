/*import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;*/

import "./App.css";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";


import Home from "./components/Home";
import Sumadora from "./components/Sumadora";
import Traductor from "./components/Traductor";
import Tabla from "./components/Tabla";
import Experiencia from "./components/Experiencia";

function App() {
  return (
    <Router>

      <div className="app-container">

        {/* SIDEBAR */}
        <div className="sidebar">

          <h2>MENU</h2>

          <Link to="/">Inicio</Link>
          <Link to="/sumadora">Sumadora</Link>
          <Link to="/traductor">Traductor</Link>
          <Link to="/tabla">Tabla</Link>
          <Link to="/experiencia">Experiencia</Link>

        </div>

        {/* CONTENIDO */}
        <div className="content">

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sumadora" element={<Sumadora />} />
            <Route path="/traductor" element={<Traductor />} />
            <Route path="/tabla" element={<Tabla />} />
            <Route path="/experiencia" element={<Experiencia />} />
          </Routes>

        </div>

      </div>

    </Router>
  );
}

export default App;
