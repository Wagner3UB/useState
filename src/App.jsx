import './App.css';
import data from './json/card-persone.json';
import CardPersone from './components/CardPersone';
import Header from './components/Header';
import Footer from './components/Footer';
import UseStateAndEffect from './components/UseStateAndEffect';

const App = () => {
  return (
    <>
      <Header />
      <UseStateAndEffect />
      <section className="cards-block">
        <h2>Persone</h2>
        <p>Descrizione delle persone</p>
        <div className="cards-wrapper">
          <CardPersone dataInizio={data} />
        </div>
      </section>
      <Footer />
    </>
  );
};

export default App;
