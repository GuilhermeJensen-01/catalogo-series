import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

function Navbar() {
  return (
    <nav className={styles.nav}>
      <Link to="/">Home</Link>
      <Link to="/adicionar">Adicionar Série</Link>
    </nav>
  );
}

export default Navbar;