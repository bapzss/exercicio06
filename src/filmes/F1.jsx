import { Link } from "react-router-dom";

function F1() {
  return (
    <div>
      <h1>F1 — O Filme</h1>

      <Link to="/filmes">
        <button>Voltar</button>
      </Link>
    </div>
  );
}

export default F1;