import React from 'react'
import style from '../styles/MainMenu.module.css';
import Logo from './Logo';
import Navegador from './Navegador'

function MainMenu() {
  return (
  <div className={style.main_menu}>
    <Logo />
    <Navegador />

  </div>
  )
}

export default MainMenu
