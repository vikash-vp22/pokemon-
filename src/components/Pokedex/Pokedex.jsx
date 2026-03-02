import Pokemonlist from "../Pokemonlist/Pokemonlist"
import Search from "../Search/Search"
import './pokedex.css'
function Pokedex() {



  return(
    <div className="pokedex-wrapper">
      <h1 id="pokedex-heading">Pokedex</h1>
      <Search/>
      <Pokemonlist/>
    </div>
  )
}
export default Pokedex