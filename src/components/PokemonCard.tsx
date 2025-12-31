import { JSX } from "react";
import { POKEMON_TYPES } from "../utils/PokemonTypes";
import { useQuery } from "@tanstack/react-query";
import { getPokemon } from "../api/apiPokedex";
import pokedex from "../assets/pokedex.png";

export default function PokemonCard(props: { pokemonName: string }): JSX.Element {
  const { data, isError, isLoading } = useQuery({
    queryKey: [props.pokemonName],
    queryFn: async () => getPokemon(props.pokemonName),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  return (
    isError ? <div className="flex flex-col items-center h-full justify-center"><span className="text-sm border rounded-full px-6 py-2 w-70 h-9 bg-red-200">Ocurrió un error al cargar los datos. Intenta de nuevo más tarde.</span></div> :
    isLoading ? <div className="flex flex-col items-center h-full justify-center"><span className="text-sm border rounded-full px-4 py-2 w-45 h-9 bg-blue-200">Cargando Pokémon...</span></div> :
      <div className="relative h-90 w-60 flex flex-col items-center">
        <img src={pokedex} className="border rounded-xl absolute" />
        <div className="z-100 flex flex-col items-center">
          <img src={data!.sprites.front_default} className="mt-18 ml-1 h-35" />
          <div className="mt-2">
            {data!.types.map((pokemonType) =>
              <label className="rounded-xl px-2 py-1 font-bold text-sm m-1" style={{ backgroundColor: POKEMON_TYPES.find(x => x.name == pokemonType.type.name)?.color }}>
                {pokemonType.type.name.charAt(0).toUpperCase() + pokemonType.type.name.slice(1)}
              </label>)}
          </div>
          <h2 className="font-bold font-sans mt-5">{data!.name.charAt(0).toUpperCase() + data!.name.slice(1)}</h2>
        </div>
      </div>
  );
}
