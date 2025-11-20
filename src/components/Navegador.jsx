import React from 'react'
import style from '../styles/Navegador.module.css'

function Navegador() {
  return (
    <nav className={style.navegador}>
      <ul>
        <li>Planear</li>
        <li>Mis reservas</li>
        <li>Registrarse</li>
        <li>Iniciar sesión</li>
        <li>Ayuda</li>
        <li>Español</li>
      </ul>
    </nav>
  );
}

export default Navegador
