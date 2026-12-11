import { useState } from "react"

function Card(
    {name, age}: {name: string, age: number}
) {
    const [count, setCount] = useState(0)    
    
    function counter() {
        setCount(count + 1)
    }

    return (
        <div>
            <p> Compteur: {count}</p>
            <button onClick={counter} >+1</button>
        </div>
    )
}

export default Card 
