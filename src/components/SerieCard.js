import { Link } from 'react-router-dom';
import styles from './SerieCard.module.css';

function SerieCard(props) {
  return (
    <div className={styles.card}>
      <h2 className={styles.nome}>{props.nome}</h2>
      <p>{props.genero}</p>
      <p>{props.temporadas} temporadas</p>
      <Link className={styles.link} to={`/detalhes/${props.id}`}>Ver detalhes</Link>
    </div>
  );
}

export default SerieCard;