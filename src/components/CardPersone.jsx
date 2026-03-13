const CardPersone = ({ dataInizio }) => {
  const cardPersona = dataInizio.map((persona, i) => (
    <div className="card" key={`persona-viva-${i}`}>
      <h3>Nome: {persona.nome}</h3>
      <p>Profissione: {persona.professione}</p>
      <p>Età: {persona.eta}</p>
      <p>Sta ancora insieme a noi? {persona.vivo ? 'Sì' : 'No'}</p>
    </div>
  ));
  return cardPersona;
};

export default CardPersone;
