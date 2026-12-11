type PokemonName = {
    fr: string,
    en: string,
    jp: string
}

type PokemonType = {
    name: string,
    image: string,
}

type Pokemon = {
    pokedex_id: number,
    generation: number,
    category: string,
    name: PokemonName,
    types: PokemonType[]
}

export type {Pokemon, PokemonName, PokemonType}

