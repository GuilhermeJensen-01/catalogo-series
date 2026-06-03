import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Adicionar from './pages/Adicionar';
import Detalhes from './pages/Detalhes';
import Navbar from './components/Navbar';

const seriesIniciais = [
  {
    id: 1,
    nome: "Supernatural",
    genero: "Terror/Fantasia",
    temporadas: 15,
    descricao: "Dois irmãos caçam criaturas sobrenaturais pelo mundo."
  },
  {
    id: 2,
    nome: "Grimm",
    genero: "Policial/Fantasia",
    temporadas: 6,
    descricao: "Um detetive descobre que é descendente de caçadores de criaturas míticas.",
  },
  {
    id: 3,
    nome: "Breaking Bad",
    genero: "Drama/Crime",
    temporadas: 5,
    descricao: "Um professor de química se torna um fabricante de drogas após ser diagnosticado com câncer."
  }
];

function App() {
  const [series, setSeries] = useState(seriesIniciais);

  const adicionarSerie = (novaSerie) => {
    setSeries([...series, novaSerie]);
  };

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home series={series} />} />
        <Route path="/adicionar" element={<Adicionar adicionarSerie={adicionarSerie} />} />
        <Route path="/detalhes/:id" element={<Detalhes series={series} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;