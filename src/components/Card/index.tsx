import './styles.css';
import carImg from '../../assets/carro.png';

export default function Card() {
  return (
    <div className="dct-card">
      <img src={carImg} alt="Carro" />
      <p>Lorem ipsum dolor</p>
    </div>
  );
}
