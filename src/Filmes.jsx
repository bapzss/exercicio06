import { Link } from "react-router-dom";

const Filmes = () => {
  return (
    <div>
    <h1>Filmes em Cartaz</h1>
    <ul>
        <li>
            <Link to="/filmes/avatar">Avatar</Link>
            <Link to="/filmes/f1">F1 O Filme</Link>
            <Link to="/filmes/missao">Missão Impossível</Link>

        </li>
    </ul>
    


</div>


    )
  }

export default Filmes;