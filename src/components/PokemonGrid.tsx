import { JSX } from "react";
import PokemonCard from "./PokemonCard";
import { useQuery } from "@tanstack/react-query";
import { getPokemons, getPokemonsByType } from "../api/apiPokedex";
import PokemonTypeDto from "../api/responses/PokemonTypeDto";

export default function PokemonGrid(props: { filterName: string, filterType: string }): JSX.Element {
  let pokemons: PokemonTypeDto[] = [];

  const { data, isError, isLoading } = useQuery({
    queryKey: ['pokemonsList'],
    queryFn: async () => getPokemons(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  let pokemonTypeQuery = useQuery({
    queryKey: ['pokemonsByType', props.filterType],
    queryFn: async () => getPokemonsByType(props.filterType),
    enabled: props.filterType != "",
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  if (!isLoading && !isError) {
    if (props.filterType != "") {
      pokemons = pokemonTypeQuery.data?.pokemon.map((p) => p.pokemon) ?? [];

      if (props.filterName != "") {
        pokemons = pokemons.filter((pokemon) => pokemon.name.toLowerCase().includes(props.filterName.toLowerCase()))
          .slice(0, 32);
      }
      else {
        pokemons = pokemons.slice(0, 32);
      }
    }
    else if (props.filterName != "") {
      pokemons = data!.filter((pokemon) => pokemon.name.toLowerCase().includes(props.filterName.toLowerCase())).slice(0, 32);
    }
    else {
      pokemons = data!.slice(0, 32);
    }
  }

  return (
    isError ? <div className="text-2lg sm:text-xl border rounded-full w-[91%] md:w-185 py-2 px-15 md:px-0 bg-red-200 mt-5 flex flex-col items-center">Ocurrió un error al cargar los datos. Intenta de nuevo más tarde.</div> :
      isLoading ? <div className="text-2lg sm:text-xl border rounded-full w-[91%] md:w-185 py-2 px-15 md:px-0 bg-blue-200 mt-5 flex flex-col items-center">Cargando listado de Pokémons...</div> :
        <>
          {pokemons.length > 0 ?
            <div className="grid gap-13 grid-cols-1 md:grid-cols-4 md:gap-x-40 sm:grid-cols-2 sm:gap-x-20">
              {pokemons.map((pokemon: PokemonTypeDto) => <PokemonCard pokemonName={pokemon.name} key={pokemon.name} />)}
            </div>
            : <div className="text-2lg sm:text-xl border rounded-full w-[91%] md:w-185 py-2 px-15 md:px-0 bg-blue-200 mt-5 flex flex-col items-center">No se encontraron Pokémons.</div>}
        </>
  );
}
