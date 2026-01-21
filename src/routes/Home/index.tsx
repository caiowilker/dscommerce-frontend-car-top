import "./styles.css";
import Header from "../../components/Header";
import Card from "../../components/Card";
import Message from "../../components/Message";
import Footer from "../../components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section id="dct-catalog-section">
          <div className="dct-title-container">
            <h1>Venha nos Visitar</h1>
          </div>
          <div className="dct-catalog-cards-container">
            <Card />
            <Card />
          </div>
        </section>
        <section id="dct-catalog-section-two">
          <div className="dct-bg-two">
            <div className="dct-title-container">
              <h1>O que estão dizendo</h1>
            </div>
            <div className="dct-card-message">
              <Message />
              <Message />
              <Message />
              <Message />
              <Message />
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div>
          <Footer />
        </div>
      </footer>
    </>
  );
}
