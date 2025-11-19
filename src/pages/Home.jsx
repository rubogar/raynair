import React from 'react'
import style from '../styles/Home.module.css';
import MainMenu from "../components/MainMenu";
import SecundaryMenu from '../components/SecundaryMenu';

function Home() {
  return (
<header className={style.home}>
    <MainMenu />
    <SecundaryMenu />

</header>  
)
}

export default Home
