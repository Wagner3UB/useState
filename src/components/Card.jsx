/**
 * Card modello
 * Non viene utilizzato in questo progetto, ma è un esempio di come si potrebbe strutturare un componente per visualizzare informazioni su persone.
 * */

import React from 'react';

const Card = ({ data }) => {
  const cardPersone = data.map((persona, i) => (
    <div className="card" key={`persona-viva-${i}`}>
      <h3>Nome: {persona.nome}</h3>
      <p>Profissione: {persona.professione}</p>
      <p>Età: {persona.eta}</p>
      <p>Sta ancora insieme a noi? {persona.vivo ? 'Sì' : 'No'}</p>
    </div>
  ));

  return <div className="cards-container">{cardPersone}</div>;
};

export default Card;
