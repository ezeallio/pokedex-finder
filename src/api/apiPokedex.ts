import { apiClient } from "./apiClient";
import PokemonDto from "./responses/PokemonDto";
import PokemonsByTypeDto from "./responses/PokemonsByTypeDto";
import PokemonTypeDto from "./responses/PokemonTypeDto";

export async function getPokemons(): Promise<PokemonTypeDto[]> {
  return (await apiClient.get('pokemon?limit=3000')).data.results;
}

export async function getPokemon(pokemonName: string): Promise<PokemonDto> {
  return (await apiClient.get(`pokemon/${pokemonName}`)).data;
}

export async function getPokemonTypes(): Promise<PokemonTypeDto[]> {
  return (await apiClient.get('type?limit=30')).data.results;
}

export async function getPokemonsByType(pokemonType: string): Promise<PokemonsByTypeDto> {
  return (await apiClient.get(`type/${pokemonType}`)).data;
}
