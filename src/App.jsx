import './App.css';
import data from './json/card-persone.json';

const cardPersone = data.map((persona, i) => (
  <div className="card" key={`persona-viva-${i}`}>
    <h3>Nome: {persona.nome}</h3>
    <p>Profissione: {persona.professione}</p>
    <p>Età: {persona.eta}</p>
    <p>Sta ancora insieme a noi? {persona.vivo ? 'Sì' : 'No'}</p>
  </div>
));

function App() {
  return (
    <section className="cards-block">
      <h2>Persone</h2>
      <p>Descrizione delle persone</p>
      <div className="cards-wrapper">{cardPersone}</div>
    </section>
  );
}

export default App;
