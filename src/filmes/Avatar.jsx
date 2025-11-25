import { Link } from "react-router-dom";

function Avatar() {
  return (
    <div>
      <h1>Avatar</h1>

      <Link to="/filmes">
        <button>Voltar</button>
      </Link>
    </div>
  );
}

export default Avatar;