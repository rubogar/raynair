import React from 'react'
import style from '../styles/CatSearch.module.css';
import Categorias from './Categorias';
import Filtros from './Filtros';
import Destino from './Destino'

function CatSearch() {
  return (
  <div className={style.cat_search}>
      <Categorias />
      <Filtros />
      <Destino />

  </div>
  )

}

export default CatSearch
