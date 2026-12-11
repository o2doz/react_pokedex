import { useEffect, useState } from "react"
import type { Pokemon } from "./types/pokemon"

function PokemonCard({name} : {name: string}) {
  const [pokemonName, setPokemonName] = useState(name)
  const [pokemon, setPokemon] = useState<Pokemon>()

  useEffect(() => {
    async function fetchPokemon() {
      const response = await fetch('https://tyradex.app/api/v1/pokemon/' + pokemonName)

      const data = await response.json() as Pokemon

      setPokemon(data)
    }
    
    fetchPokemon()
  }, [pokemonName])

  function switchPokemon() {
    setPokemonName("dialga")
  }
  return (
    <div>
      <h3>{pokemon?.name.fr}</h3>
      <img src={pokemon?.sprites.regular} />
      <button onClick={switchPokemon}>Switch to dialga</button>
    </div>
  )
}


export default PokemonCard;
