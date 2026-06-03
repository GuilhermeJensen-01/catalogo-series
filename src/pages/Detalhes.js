import { useParams, Link } from 'react-router-dom';
import styles from './Detalhes.module.css';

function Detalhes(props) {
  const { id } = useParams();
  const serie = props.series.find((s) => s.id === Number(id));

  return (
    <div className={styles.container}>
      <Link className={styles.voltar} to="/">← Voltar</Link>
      <h1 className={styles.nome}>{serie.nome}</h1>
      <p className={styles.info}>Gênero: {serie.genero}</p>
      <p className={styles.info}>Temporadas: {serie.temporadas}</p>
      <p className={styles.info}>{serie.descricao}</p>
    </div>
  );
}

export default Detalhes;