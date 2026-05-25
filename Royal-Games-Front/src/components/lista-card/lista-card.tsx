"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./lista-card.module.css";



const ListaCard = () => {
  return (
    <>
      { }
      <div className="row">
        
        <select className="select" name="preco" id="">
          <option value="todos">Todos</option>
          <option value="menor">Menor Preço</option>
          <option value="maior">Maior Preço</option>
        </select>
        <select className="select" name="categoria" id="">
          <option value="">Categorias</option>
        </select>
        
      </div>

      { }
      <div id={styles.card_jogos} >
        <div className="card">
          <img src="imgs/csgo.png" alt="" />
          <h2>CS2</h2>
          <h3>R$30,00</h3>
          <button className="btn2">Detalhes</button>
        </div>
        <div className="card">
          <img src="imgs/csgo.png" alt="" />
          <h2>CS2</h2>
          <h3>R$30,00</h3>
          <button className="btn2">Detalhes</button>
        </div>
        <div className="card">
          <img src="imgs/csgo.png" alt="" />
          <h2>CS2</h2>
          <h3>R$30,00</h3>
          <button className="btn2">Detalhes</button>
        </div>
      </div>
      <div id={styles.card_jogos} >
        <div className="card">
          <img src="imgs/csgo.png" alt="" />
          <h2>CS2</h2>
          <h3>R$30,00</h3>
          <button className="btn2">Detalhes</button>
        </div>
        <div className="card">
          <img src="imgs/csgo.png" alt="" />
          <h2>CS2</h2>
          <h3>R$30,00</h3>
          <button className="btn2">Detalhes</button>
        </div>
        <div className="card">
          <img src="imgs/csgo.png" alt="" />
          <h2>CS2</h2>
          <h3>R$30,00</h3>
          <button className="btn2">Detalhes</button>
        </div>
      </div>
      <div
        className="row"
      >
        { }
        
      </div>
    </>
  );
};

export default ListaCard;