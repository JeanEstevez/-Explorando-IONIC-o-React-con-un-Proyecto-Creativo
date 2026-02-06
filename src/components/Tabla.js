import { useState } from "react";

function Tabla() {
  const [num, setNum] = useState("");
  const [tabla, setTabla] = useState([]);

  const generar = () => {
    let datos = [];
    for (let i = 1; i <= 13; i++) {
      datos.push(`${num} x ${i} = ${num * i}`);
    }
    setTabla(datos);
  };

  return (
    <div>
      <h2>Tabla</h2>

      <input type="number" onChange={(e) => setNum(e.target.value)} />

      <button onClick={generar}>Generar</button>

      {tabla.map((item, i) => (
        <p key={i}>{item}</p>
      ))}
    </div>
  );
}

export default Tabla;