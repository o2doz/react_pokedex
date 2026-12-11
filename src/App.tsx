import PokemonCard from "./Pokemon"

function App() {
  const app_name = "Pokedex"

  return (
    <div>
      <h1>{app_name}</h1>
      <p>Un pokedex fait avec react</p>
      <PokemonCard name="pikachu"/>
      <PokemonCard name="tortipouss"/>
      <PokemonCard name="salameche"/>
      <PokemonCard name="tortank"/>
      <PokemonCard name="mewtwo"/>     
    </div>
  )
}

export default App
