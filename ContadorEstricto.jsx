import React, { useState } from 'react';
import './ContadorTexto.css'; 

const limite_amarrillo = 50;
const limite_rojo = 100;

function ContadorEstricto() {
  const [texto, setTexto] = useState('');

  const contarTextoEstricto = (texto) => {
    const resultados = {
      caracteresSinEspacios: 0,
      numPalabras: 0,
      totalCaracteres: texto.length,
    };

    let i = 0;
    while (i < texto.length) {
      const caracter = texto[i];
 
      if (caracter !== ' ') {
        resultados.caracteresSinEspacios++;
      }
      i++;
    }

 
    const palabras = texto.split(' ');
    
 
    palabras.forEach((palabra) => {

        if (palabra !== '') {
            resultados.numPalabras++;
        }
    });

    return resultados;
  };


  const { 
    caracteresSinEspacios, 
    numPalabras, 
    totalCaracteres 
  } = contarTextoEstricto(texto);


  let colorIndicador = "verde";
  
  if (totalCaracteres >= limite_rojo) {
    colorIndicador = "rojo";
  } else if (totalCaracteres >= limite_amarrillo) {
    colorIndicador = "amarillo";
  } 
  
  const manejarCambioTexto = (event) => {
    setTexto(event.target.value);
  };

  return (
    <div className="contador-container">
      <h1>Contador a Tiempo Real</h1>

      <textarea className="text-area-estilizado" onChange={manejarCambioTexto} placeholder="Escribe aquí"/>


      <div className="resultados">
        <p className={`indicador ${colorIndicador}`}>
          <b>Color_Limite Verde(bajo), Amarillo(medio), Rojo(Maximo) </b> {totalCaracteres}
        </p>
        <p>
          <b>Caracteres :{caracteresSinEspacios}</b> 
        </p>
        <p>
          <b>Palabras:{numPalabras}</b>
        </p>
      </div>
    </div>
  );
}

export default ContadorEstricto;