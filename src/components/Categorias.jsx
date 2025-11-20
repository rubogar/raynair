import React from 'react'
import style from '../styles/Categorias.module.css'

function Categorias() {
  return (
    <div className={style.categorias}>
      <ul>
        <p>Vuelos</p>
        <p>Alquiler de coches</p>
        <p>Hoteles</p>
        <p>Eventos</p>
      </ul>
    </div>
  );
}

export default Categorias
