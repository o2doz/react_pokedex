function Card(
    {name, age}: {name: string, age: number}
) {

    function greetings() {
        console.log('Bienvenue ' + name)
    }

    return (
        <div>
            <p>salut {name}</p>
            <p>Tu as {age}</p>
            <button onClick={greetings} >bienvenue</button>
        </div>
    )
}

export default Card 