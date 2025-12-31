import PokemonTypeDto from "./PokemonTypeDto";

export default interface PokemonsByTypeDto {
  pokemon: Pokemon[];
}

export interface Pokemon {
  pokemon: PokemonTypeDto;
}
