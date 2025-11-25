import { Routes, Route } from "react-router-dom";

import Filmes from "./Filmes.jsx";
import Avatar from "./filmes/avatar.jsx";
import MissaoImpossivel from "./filmes/Missao.jsx";
import F1 from "./filmes/F1.jsx";

function App() {
  return (
    <Routes>
       <Route path="/" element={<Filmes />} />
      <Route path="/filmes" element={<Filmes />} />
      <Route path="/filmes/avatar" element={<Avatar />} />
      <Route path="/filmes/missao" element={<MissaoImpossivel />} />
      <Route path="/filmes/f1" element={<F1 />} />
    </Routes>
  );
}

export default App;