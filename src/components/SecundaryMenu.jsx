import React from 'react'
import style from '../styles/SecundaryMenu.module.css'
import CatSearch from './CatSearch';
import BotonDestino from './BotonDestino';

function SecundaryMenu() {
  return (
  <div className={style.secundary_menu}>
    <CatSearch />
    <BotonDestino />

  </div>)
}

export default SecundaryMenu
