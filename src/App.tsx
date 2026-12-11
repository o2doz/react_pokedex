import Card from "./Card"

function App() {
  const app_name = "Pokedex"

  return (
    <div>
      <h1>{app_name}</h1>
      <p>Un pokedex fait avec react</p>
      
      <Card  name="Moha" age={22}/>
      <Card  name="widdy" age={20}/>
    </div>
  )
}

export default App
