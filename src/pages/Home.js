import SerieCard from '../components/SerieCard';
import styles from './Home.module.css';

function Home(props) {
  return (
    <div className={styles.container}>
      <h1 className={styles.titulo}>Catálogo de Séries</h1>
      <div className={styles.lista}>
        {props.series.map((serie) => (
          <SerieCard
            key={serie.id}
            id={serie.id}
            nome={serie.nome}
            genero={serie.genero}
            temporadas={serie.temporadas}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;