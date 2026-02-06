import { useState } from "react";

function Sumadora() {
  const [n1, setN1] = useState("");
  const [n2, setN2] = useState("");
  const [resultado, setResultado] = useState(null);

  const sumar = () => {
    setResultado(Number(n1) + Number(n2));
  };

  return (
    <div>
      <h2>Sumadora</h2>

      <input type="number" onChange={(e) => setN1(e.target.value)} />
      <input type="number" onChange={(e) => setN2(e.target.value)} />

      <button onClick={sumar}>Sumar</button>

      <h3>Resultado: {resultado}</h3>
    </div>
  );
}

export default Sumadora;