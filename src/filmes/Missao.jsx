import { Link } from "react-router-dom";

function MissaoImpossivel() {
  return (
    <div>
      <h1>Missão Impossível</h1>

      <Link to="/filmes">
        <button>Voltar</button>
      </Link>
    </div>
  );
}

export default MissaoImpossivel;