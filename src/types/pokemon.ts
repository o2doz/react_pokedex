type PokemonName = {
    fr: string,
    en: string,
    jp: string,
}

type PokemonSprites = {
    regular: string,
    shiny: string,
    gmax: string | null,
}

type PokemonType = {
    name: string,
    image: string,
}

type PokemonTalent = {
    name: string,
    tc: boolean,
}

type PokemonStats = {
    hp: number,
    atk: number,
    def: number,
    spe_atk: number,
    spe_def: number,
    vit: number,
}

type PokemonResistance = {
    name: string,
    multiplier: number,
}

type PokemonEvolution = {
    pokedex_id: number,
    name: string,
    condition: string,
}

type PokemonEvolutionChain = {
    pre: PokemonEvolution[] | null,
    next: PokemonEvolution[] | null,
    mega: null,
}

type PokemonSexe = {
    male: number,
    female: number,
}

type Pokemon = {
    pokedex_id: number,
    generation: number,
    category: string,
    name: PokemonName,
    sprites: PokemonSprites,
    types: PokemonType[],
    talents: PokemonTalent[],
    stats: PokemonStats,
    resistances: PokemonResistance[],
    evolution: PokemonEvolutionChain,
    height: string,
    weight: string,
    egg_groups: string[],
    sexe: PokemonSexe,
    catch_rate: number,
    level_100: number,
    formes: null,
}

export type {
    Pokemon,
    PokemonName,
    PokemonSprites,
    PokemonType,
    PokemonTalent,
    PokemonStats,
    PokemonResistance,
    PokemonEvolution,
    PokemonEvolutionChain,
    PokemonSexe,
}
