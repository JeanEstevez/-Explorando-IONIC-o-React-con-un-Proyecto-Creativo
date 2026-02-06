import { useState } from "react";

function Traductor() {

  const [numero, setNumero] = useState("");
  const [texto, setTexto] = useState("");

  const unidades = ["","uno","dos","tres","cuatro","cinco","seis","siete","ocho","nueve"];
  const decenas = ["","diez","veinte","treinta","cuarenta","cincuenta","sesenta","setenta","ochenta","noventa"];
  const especiales = ["once","doce","trece","catorce","quince"];

  const convertir = (num) => {

    if (num === 1000) return "mil";
    if (num === 100) return "cien";

    if (num > 100) {
      let c = Math.floor(num / 100);
      let resto = num % 100;
      return unidades[c] + "cientos " + convertir(resto);
    }

    if (num > 10 && num < 16) {
      return especiales[num - 11];
    }

    if (num >= 10) {
      let d = Math.floor(num / 10);
      let u = num % 10;
      return decenas[d] + (u !== 0 ? " y " + unidades[u] : "");
    }

    return unidades[num];
  };

  const traducir = () => {

    const n = parseInt(numero);

    if (n < 1 || n > 1000) {
      setTexto("Número fuera de rango");
    } else {
      setTexto(convertir(n));
    }

  };

  return (
    <div>
      <h2>Traductor de Números a Letras</h2>

      <input
        type="number"
        placeholder="1 - 1000"
        onChange={(e) => setNumero(e.target.value)}
      />

      <button onClick={traducir}>Traducir</button>

      <h3>{texto}</h3>
    </div>
  );
}

export default Traductor;
