import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Adicionar.module.css';

function Adicionar(props) {
  const [nome, setNome] = useState('');
  const [genero, setGenero] = useState('');
  const [temporadas, setTemporadas] = useState('');
  const [descricao, setDescricao] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const novaSerie = {
      id: Date.now(),
      nome: nome,
      genero: genero,
      temporadas: Number(temporadas),
      descricao: descricao
    };
    props.adicionarSerie(novaSerie);
    navigate('/');
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.titulo}>Adicionar Série</h1>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          className={styles.input}
          type="text"
          placeholder="Nome da série"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
        <input
          className={styles.input}
          type="text"
          placeholder="Gênero"
          value={genero}
          onChange={(e) => setGenero(e.target.value)}
        />
        <input
          className={styles.input}
          type="number"
          placeholder="Temporadas"
          value={temporadas}
          onChange={(e) => setTemporadas(e.target.value)}
        />
        <input
          className={styles.input}
          type="text"
          placeholder="Descrição"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />
        <button className={styles.botao} type="submit">Adicionar</button>
      </form>
    </div>
  );
}

export default Adicionar;