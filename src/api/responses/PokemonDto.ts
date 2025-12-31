import PokemonTypeDto from "./PokemonTypeDto";

export default interface PokemonDto {
    id: number;
    name: string;
    types: Type[];
    sprites: Sprites;
}

interface Sprites {
    front_default: string;
}

interface Type {
    type: PokemonTypeDto;
}
